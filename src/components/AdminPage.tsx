import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronDown, FileText, LogOut, Plus, Save, Settings, ShieldCheck } from 'lucide-react';

type Program = { id: string; title: string; published?: boolean; status?: string; [key: string]: any };
type Content = { settings: Record<string, any>; faqs: any[]; programs: Program[] };
type Tab = 'programs' | 'faqs' | 'settings';

async function request(url: string, init?: RequestInit) {
  const headers = new Headers(init?.headers);
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(url, { credentials: 'same-origin', ...init, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Request failed.');
  return body;
}
const pretty = (value: unknown) => JSON.stringify(value, null, 2);

export function AdminPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [content, setContent] = useState<Content | null>(null);
  const [tab, setTab] = useState<Tab>('programs');
  const [selected, setSelected] = useState('');
  const [draft, setDraft] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const current = useMemo(() => content?.programs.find(p => p.id === selected), [content, selected]);
  const loadContent = async () => {
    const data = await request('/api/admin/content') as Content;
    setContent(data);
    const first = data.programs[0];
    if (first) { setSelected(first.id); setDraft(pretty(first)); }
    else setDraft('');
  };
  useEffect(() => {
    request('/api/admin/me').then(async () => { setAuthenticated(true); await loadContent(); }).catch(() => {});
  }, []);
  useEffect(() => {
    if (tab === 'settings' && content) setDraft(pretty(content.settings));
    if (tab === 'faqs' && content) setDraft(pretty(content.faqs));
    if (tab === 'programs' && current) setDraft(pretty(current));
  }, [tab, selected, content?.settings, content?.faqs, current?.id]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError('');
    try { await request('/api/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) }); setAuthenticated(true); await loadContent(); }
    catch (err: any) { setError(err.message); }
    finally { setBusy(false); }
  };
  const save = async () => {
    if (!content) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const value = JSON.parse(draft);
      if (tab === 'settings') {
        await request('/api/admin/content/settings', { method: 'PUT', body: JSON.stringify(value) });
        setContent({ ...content, settings: value });
      } else if (tab === 'faqs') {
        await request('/api/admin/content/faqs', { method: 'PUT', body: JSON.stringify(value) });
        setContent({ ...content, faqs: value });
      } else if (current) {
        await request('/api/admin/programs/' + encodeURIComponent(current.id), { method: 'PUT', body: JSON.stringify(value) });
        setContent({ ...content, programs: content.programs.map(p => p.id === current.id ? value : p) });
      }
      setMessage('Saved. Changes are now live on the public website.');
    } catch (err: any) { setError(err instanceof SyntaxError ? 'The JSON is invalid. Correct it before saving.' : err.message); }
    finally { setBusy(false); }
  };
  const createProgram = async (e: React.FormEvent) => {
    e.preventDefault(); if (!content) return;
    const id = newSlug.trim().toLowerCase();
    setBusy(true); setError(''); setMessage('');
    try {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('Use a lowercase URL-safe slug with hyphens.');
      const template = content.programs[0];
      if (!template) throw new Error('Add a starter program JSON before creating a new program.');
      const value = { ...template, id, slug: id, title: newTitle.trim(), published: false, status: 'draft' };
      if (!value.title) throw new Error('Enter a program title.');
      await request('/api/admin/programs', { method: 'POST', body: JSON.stringify(value) });
      await loadContent(); setSelected(id); setTab('programs'); setShowCreate(false); setNewTitle(''); setNewSlug('');
      setMessage('Draft program created. Review its curriculum and set published to true when ready.');
    } catch (err: any) { setError(err.message); }
    finally { setBusy(false); }
  };
  const logout = async () => {
    try { await request('/api/admin/logout', { method: 'POST' }); } finally { setAuthenticated(false); setContent(null); }
  };

  if (!authenticated) return <main className="min-h-screen bg-slate-950 px-5 py-16 text-slate-900">
    <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-2xl">
      <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"><ArrowLeft size={16}/> Public website</a>
      <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-950 text-cyan-300"><ShieldCheck size={24}/></div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight">MacroLab CMS</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to manage website content and engineering programs.</p>
      <form onSubmit={signIn} className="mt-7 space-y-4">
        <label className="block text-sm font-semibold">Administrator email<input type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"/></label>
        <label className="block text-sm font-semibold">Password<input type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"/></label>
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="w-full rounded-xl bg-blue-950 px-4 py-3 font-bold text-white hover:bg-blue-900 disabled:opacity-50">{busy ? 'Signing in…' : 'Sign in to CMS'}</button>
      </form>
    </div>
  </main>;

  return <main className="min-h-screen bg-slate-100 text-slate-900">
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8">
        <div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">MacroLab</p><h1 className="mt-1 text-xl font-bold">Website content manager</h1></div>
        <div className="flex items-center gap-3"><a href="/" className="hidden text-sm font-semibold text-slate-500 hover:text-slate-900 sm:block">View website</a><button onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50"><LogOut size={16}/> Sign out</button></div>
      </div>
    </header>
    <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-7 sm:px-8 lg:grid-cols-[260px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white p-3">
        <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">Manage website</p>
        {([{id:'programs',label:'Programs & curriculum',icon:BookOpen},{id:'faqs',label:'Frequently asked questions',icon:FileText},{id:'settings',label:'Website settings',icon:Settings}] as const).map(item => <button key={item.id} onClick={() => setTab(item.id)} className={'mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold ' + (tab === item.id ? 'bg-blue-950 text-white' : 'text-slate-600 hover:bg-slate-100')}><item.icon size={17}/>{item.label}</button>)}
        <div className="mt-6 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-900"><b>Changes publish immediately.</b><br/>Saved content is written to persistent server storage and appears on the public website without a frontend rebuild.</div>
      </aside>
      <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-lg font-bold">{tab === 'programs' ? 'Programs & curriculum' : tab === 'faqs' ? 'Frequently asked questions' : 'Website settings'}</h2><p className="mt-1 text-sm text-slate-500">Edit structured JSON. The server validates changes and keeps a backup before saving.</p></div>
          {tab === 'programs' && <button onClick={() => setShowCreate(v => !v)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold hover:bg-slate-50"><Plus size={16}/> Add program</button>}
        </div>
        {showCreate && <form onSubmit={createProgram} className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
          <input required placeholder="Program title" value={newTitle} onChange={e => setNewTitle(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm"/>
          <input required placeholder="url-safe-program-id" value={newSlug} onChange={e => setNewSlug(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm"/>
          <button disabled={busy} className="rounded-lg bg-blue-950 px-3 py-2 text-sm font-bold text-white disabled:opacity-50">Create draft program</button>
          <p className="text-xs text-slate-500 sm:col-span-3">A copy of the first program's curriculum is used as a starting template. Edit its modules and topics before publishing.</p>
        </form>}
        {tab === 'programs' && <div className="mt-5 flex flex-wrap gap-2">{content?.programs.map(p => <button key={p.id} onClick={() => { setSelected(p.id); setDraft(pretty(p)); }} className={'rounded-lg px-3 py-2 text-sm font-semibold ' + (selected === p.id ? 'bg-cyan-100 text-blue-950' : 'bg-slate-100 text-slate-600 hover:bg-slate-200')}>{p.title}{p.published === false || p.status === 'draft' ? ' · Draft' : ''}</button>)}</div>}
        <textarea spellCheck={false} value={draft} onChange={e => setDraft(e.target.value)} className="mt-5 min-h-[480px] w-full rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-emerald-100 outline-none focus:border-cyan-500 sm:text-sm" />
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800"><Check size={16}/>{message}</p>}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-slate-500">For programs, set <code>published</code> to true to show it publicly; false keeps it as a draft.</p><button onClick={save} disabled={busy || !draft} className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900 disabled:opacity-50"><Save size={16}/>{busy ? 'Saving…' : 'Save & publish'}</button></div>
      </section>
    </div>
  </main>;
}
