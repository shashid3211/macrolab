import React, { useEffect, useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, BrainCircuit, Check, ChevronDown,
  Cloud, Code2, Database, Download, GraduationCap, Menu, MessageCircle,
  ShieldCheck, Sparkles, Terminal, X, Zap
} from 'lucide-react';

type Module = { title: string; topics: string[] };
type Program = {
  id: string; title: string; tagline: string; description: string; duration: string;
  trainingDuration: string; projectDuration: string; modules: Module[];
  tools: string[]; outcomes: string[];
};
type Settings = {
  headline: string; subheadline: string; duration: string; training: string; project: string;
  contactPhone: string; contactEmail: string;
  benefits: { title: string; description: string }[];
  audience: string[];
};
type ChatMessage = { role: 'user' | 'assistant'; content: string };

const defaultBenefits = [
  { title: '15-Day Money-Back Guarantee', description: 'Try the learning experience with a 15-day money-back guarantee. Refund requests are handled under MacroLab’s applicable refund terms.' },
  { title: 'Hackathon Prizes Up to ₹75,000', description: 'Build practical solutions and compete for prizes up to ₹75,000. A minimum of 80% attendance is required to be eligible.' },
  { title: 'Individual Mock Interviews', description: 'Get one-on-one mock interview practice after every module, with feedback to help you improve.' },
  { title: 'Resume, Profile & Job Assistance', description: 'Get support with resume preparation, professional profile improvement and job-search readiness. This is assistance, not a job or placement guarantee.' }
];


const media = {
  hero: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1500&q=88',
  devops: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=85',
  data: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
  ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85',
  build: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1500&q=85'
};
const programMeta = [
  { icon: Cloud, number: '01', image: media.devops, eyebrow: 'CLOUD AUTOMATION', accent: 'from-sky-500 to-blue-700' },
  { icon: Database, number: '02', image: media.data, eyebrow: 'DATA PLATFORMS', accent: 'from-violet-500 to-indigo-700' },
  { icon: BrainCircuit, number: '03', image: media.ai, eyebrow: 'INTELLIGENT SYSTEMS', accent: 'from-cyan-500 to-teal-700' }
];
const emailConfig = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  adminTemplate: import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID || import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  autoReplyTemplate: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  to: import.meta.env.VITE_EMAILJS_TO_EMAIL || 'contact@macrolab.net.in'
};
async function sendNotice(params: Record<string, string>) {
  if (!emailConfig.service || !emailConfig.adminTemplate || !emailConfig.key) {
    throw new Error('Enquiry email is not configured yet. Please contact MacroLab by phone or email.');
  }
  const shared = {
    to_name: 'MacroLab Admissions', to_email: emailConfig.to, ...params,
    site_url: window.location.origin, reply_to: params.from_email
  };
  await emailjs.send(emailConfig.service, emailConfig.adminTemplate, shared, {
    publicKey: emailConfig.key.trim()
  });
  if (emailConfig.autoReplyTemplate && params.from_email) {
    try {
      await emailjs.send(emailConfig.service, emailConfig.autoReplyTemplate, {
        ...shared, visitor_name: params.from_name, visitor_email: params.from_email,
        visitor_reply_to: params.from_email
      }, {
        publicKey: emailConfig.key.trim()
      });
    } catch (error) {
      // The admin notification is the primary delivery; an auto-reply failure must not lose the enquiry.
      console.warn('MacroLab visitor auto-reply could not be sent.', error);
    }
  }
}
function ImageFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return <div className={'relative overflow-hidden ' + className}>
    {!failed ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" /> :
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-blue-950 to-cyan-900"><Sparkles className="h-12 w-12 text-cyan-200/70" /></div>}
  </div>;
}
function safe(value: string) {
  return value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));
}

export function MacroLabExperience() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [selected, setSelected] = useState('');
  const [expanded, setExpanded] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [contact, setContact] = useState({ name: '', email: '', phone: '', program: '', message: '' });
  const [contactBusy, setContactBusy] = useState(false);
  const [contactStatus, setContactStatus] = useState('');
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadProgram, setDownloadProgram] = useState('');
  const [downloadName, setDownloadName] = useState('');
  const [downloadEmail, setDownloadEmail] = useState('');
  const [downloadPhone, setDownloadPhone] = useState('');
  const [downloadBusy, setDownloadBusy] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [advisorRegistered, setAdvisorRegistered] = useState(false);
  const [advisorName, setAdvisorName] = useState('');
  const [advisorEmail, setAdvisorEmail] = useState('');
  const [advisorPhone, setAdvisorPhone] = useState('');
  const [advisorConsent, setAdvisorConsent] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatQuestion, setChatQuestion] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/content/site/settings', { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('Settings unavailable'); return r.json(); }),
      fetch('/api/content/programs', { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('Program content unavailable'); return r.json(); }),
      fetch('/api/content/site/faqs', { cache: 'no-store' }).then(r => { if (!r.ok) return []; return r.json(); }).catch(() => [])
    ]).then(([s, items, faqItems]) => {
      if (!active) return;
      setSettings(s);
      setPrograms(items);
      setFaqs(faqItems || []);
      setSelected(items[0]?.id || '');
    }).catch(() => {
      if (active) setContactStatus('Program information could not be loaded. Please refresh the page.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.title = 'MacroLab | Advanced AI & Cloud Engineering Programs';
    document.querySelector('meta[name="description"]')?.setAttribute('content',
      'Build practical engineering skills through MacroLab’s six-month AI, Cloud DevOps, Data Engineering and Agentic AI programs.');
  }, []);

  const current = useMemo(() => programs.find(p => p.id === selected) || programs[0], [programs, selected]);
  const visibleBenefits = settings?.benefits?.length ? settings.benefits : defaultBenefits;
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenu(false);
  };
  const openDownload = (id?: string) => {
    setDownloadProgram(id || current?.id || programs[0]?.id || '');
    setDownloadError('');
    setDownloadOpen(true);
  };
  const selectProgram = (id: string) => {
    setSelected(id);
    setExpanded([]);
    document.getElementById('curriculum-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault(); setContactBusy(true); setContactStatus('');
    try {
      await sendNotice({
        from_name: contact.name, from_email: contact.email, phone_number: contact.phone,
        category: 'Advanced Programs Enquiry',
        message: 'Program: ' + (contact.program || 'General enquiry') + '\n' + contact.message,
        form_source: 'MacroLab redesigned website contact form'
      });
      setContactStatus('Thank you. Your enquiry has been sent to MacroLab.');
      setContact({ name: '', email: '', phone: '', program: '', message: '' });
    } catch (err: any) {
      setContactStatus(err?.text || err?.message || 'Unable to send right now. Please contact MacroLab by phone.');
    } finally { setContactBusy(false); }
  };
  const submitDownload = async (e: React.FormEvent) => {
    e.preventDefault(); setDownloadBusy(true); setDownloadError('');
    const popup = window.open('about:blank', '_blank');
    try {
      const p = programs.find(x => x.id === downloadProgram);
      if (!p) throw new Error('Please select a valid program.');
      if (!popup) throw new Error('Please allow pop-ups for this website to open the curriculum.');
      await sendNotice({
        from_name: downloadName, from_email: downloadEmail, phone_number: downloadPhone,
        category: 'Curriculum Download Request',
        message: 'Program: ' + p.title + '\nVisitor requested the complete curriculum.',
        form_source: 'Curriculum download'
      });
      const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + safe(p.title) +
        ' | MacroLab Curriculum</title><style>body{font-family:Arial,sans-serif;color:#172033;line-height:1.55;margin:38px auto;max-width:850px;padding:0 26px}h1{color:#102b64;font-size:30px}h2{margin-top:28px;color:#1764a4;border-bottom:1px solid #dbe4f0;padding-bottom:8px}li{margin:7px 0}.meta{background:#eff6ff;padding:16px;border-radius:10px}.brand{letter-spacing:3px;color:#087dbd;font-weight:bold;font-size:12px}@media print{body{margin:16mm auto}}</style></head><body><div class="brand">MACROLAB · ADVANCED PROGRAMS</div><h1>' +
        safe(p.title) + '</h1><p>' + safe(p.tagline) + '</p><div class="meta"><b>Duration:</b> ' + safe(p.duration) +
        '<br><b>Learning structure:</b> ' + safe(p.trainingDuration) + ' + ' + safe(p.projectDuration) +
        '<br><b>Modules:</b> ' + p.modules.length + '</div><h2>Program overview</h2><p>' + safe(p.description) +
        '</p>' + p.modules.map((m, i) => '<h2>Module ' + (i + 1) + ': ' + safe(m.title) + '</h2><ul>' +
          m.topics.map(t => '<li>' + safe(t) + '</li>').join('') + '</ul>').join('') +
        '<h2>Tools & technologies</h2><p>' + p.tools.map(safe).join(' · ') + '</p><h2>Learning outcomes</h2><ul>' +
        p.outcomes.map(t => '<li>' + safe(t) + '</li>').join('') +
        '</ul><p style="margin-top:40px;color:#64748b;font-size:12px">Prepared by MacroLab · macrolab.net.in</p></body></html>';
      popup.document.open(); popup.document.write(html); popup.document.close();
      setDownloadOpen(false); setDownloadName(''); setDownloadEmail(''); setDownloadPhone('');
      window.setTimeout(() => { popup.focus(); popup.print(); }, 600);
    } catch (err: any) {
      popup?.close();
      setDownloadError(err?.text || err?.message || 'Unable to prepare the curriculum. Please try again.');
    } finally { setDownloadBusy(false); }
  };
  const registerAdvisor = async (e: React.FormEvent) => {
    e.preventDefault(); setChatError('');
    try {
      await sendNotice({
        from_name: advisorName, from_email: advisorEmail, phone_number: advisorPhone,
        category: 'Curriculum Advisor Registration',
        message: 'Visitor registered to speak with the MacroLab curriculum advisor.',
        form_source: 'Floating curriculum advisor'
      });
      setAdvisorRegistered(true);
      setChatMessages([{ role: 'assistant', content: 'Welcome ' + advisorName + '! I can help you understand the three MacroLab programs, their modules, tools and learning outcomes. Which pathway interests you?' }]);
    } catch (err: any) { setChatError(err?.text || err?.message || 'Unable to register. Please try again.'); }
  };
  const askAdvisor = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = chatQuestion.trim();
    if (!q || chatBusy) return;
    const next: ChatMessage[] = [...chatMessages, { role: 'user', content: q }];
    setChatMessages(next); setChatQuestion(''); setChatBusy(true); setChatError('');
    try {
      const context = 'MacroLab Advanced Programs only. Visitor: ' + advisorName + ', ' + advisorPhone + ', ' + advisorEmail +
        '. Program details: ' + programs.map(p => p.title + ': ' + p.description + ' ' +
          p.modules.map(m => m.title + ': ' + m.topics.join('; ')).join(' | ')).join('\n') +
        '. Duration: six months, five months intensive training and one month end-to-end project. Do not volunteer fee amounts; direct fee questions to MacroLab. Benefits: 15-day money-back guarantee, hackathon prize up to ₹75,000 subject to minimum 80% attendance, individual mock interviews after every module, resume/profile/job assistance. Never guarantee a job.';
      const response = await fetch('/api/advisor', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, context, messages: next })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Advisor is temporarily unavailable.');
      setChatMessages(v => [...v, { role: 'assistant', content: data.advice || 'Please try again.' }]);
    } catch (err: any) { setChatError(err.message || 'Advisor unavailable.'); }
    finally { setChatBusy(false); }
  };

  return <div className="min-h-screen overflow-x-hidden bg-[#f7f8fb] text-[#101a2e]">
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <button onClick={() => go('top')} aria-label="MacroLab home" className="flex items-center">
          <img src="/assets/aistudio/MacroLab_Logo-removebg-preview_e267a8b4.png" alt="MacroLab" className="h-12 w-auto max-w-[190px] object-contain sm:h-[54px]" />
        </button>
        <nav className="hidden items-center gap-8 text-[13px] font-semibold text-slate-600 lg:flex">
          <button onClick={() => go('programs')} className="transition hover:text-blue-700">Programs</button>
          <button onClick={() => go('journey')} className="transition hover:text-blue-700">Learning journey</button>
          <button onClick={() => go('approach')} className="transition hover:text-blue-700">Why MacroLab</button>
          <button onClick={() => go('benefits')} className="transition hover:text-blue-700">Benefits</button>
          <button onClick={() => go('faq')} className="transition hover:text-blue-700">FAQ</button>
          <button onClick={() => go('contact')} className="transition hover:text-blue-700">Contact</button>
        </nav>
        <div className="hidden lg:block"><button onClick={() => go('contact')} className="inline-flex items-center gap-2 rounded-full bg-[#132c59] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-800">Talk to our team <ArrowUpRight size={16}/></button></div>
        <button onClick={() => setMobileMenu(v => !v)} aria-label="Toggle navigation" className="rounded-xl border border-slate-200 p-2.5 text-slate-800 lg:hidden">{mobileMenu ? <X/> : <Menu/>}</button>
      </div>
      {mobileMenu && <nav className="grid gap-1 border-t border-slate-100 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-700 shadow-xl lg:hidden">
        {['Programs', 'Learning journey', 'Why MacroLab', 'Benefits', 'FAQ', 'Contact'].map((item, i) => <button key={item} onClick={() => go(['programs','journey','approach','benefits','faq','contact'][i])} className="rounded-xl px-3 py-3 text-left hover:bg-slate-50">{item}</button>)}
        <button onClick={() => { setMobileMenu(false); setAdvisorOpen(true); }} className="mt-2 rounded-xl bg-[#132c59] px-4 py-3 text-left font-bold text-white">Ask the curriculum advisor</button>
      </nav>}
    </header>

    <main id="top">
      <section className="relative isolate overflow-hidden bg-[#08162f] text-white">
        <div className="absolute inset-0 -z-20"><ImageFrame src={media.hero} alt="Technology team collaborating around a workstation" className="h-full w-full opacity-25"/></div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(5,16,37,.98)_0%,rgba(8,26,57,.93)_48%,rgba(9,32,67,.67)_100%)]"/>
        <div className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-cyan-200/10 shadow-[0_0_0_70px_rgba(34,211,238,.025),0_0_0_140px_rgba(34,211,238,.02)]"/>
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-24">
          <div className="max-w-[690px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-white/[.07] px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-cyan-100"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]"/> MacroLab Advanced Programs</div>
            <h1 className="mt-7 text-[42px] font-semibold leading-[1.08] tracking-[-.045em] sm:text-5xl md:text-6xl xl:text-[68px]">Turn your curiosity into <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-300 bg-clip-text text-transparent">engineering capability.</span></h1>
            <p className="mt-6 max-w-[590px] text-base leading-8 text-slate-300 sm:text-lg">{settings?.subheadline || 'Hands-on advanced programs for the next generation of AI and cloud engineers.'} Learn by building, experiment with industry tools, and finish with a dedicated end-to-end project.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => go('programs')} className="inline-flex items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-extrabold text-[#07172e] shadow-xl shadow-cyan-950/30 transition hover:-translate-y-1 hover:bg-cyan-200">Explore the programs <ArrowRight size={17}/></button>
              <button onClick={() => openDownload()} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[.07] px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15"><Download size={16}/> Get curriculum</button>
            </div>
            <div className="mt-12 grid max-w-[570px] grid-cols-3 border-t border-white/15 pt-6">
              {[['06','MONTHS'],['03','SPECIALIST PATHWAYS'],['01','CAPSTONE MONTH']].map(([n,l]) => <div key={l} className="pr-3"><b className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{n}</b><p className="mt-1 text-[9px] font-bold tracking-[.16em] text-slate-400 sm:text-[10px]">{l}</p></div>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-5 rounded-[34px] bg-cyan-300/10 blur-3xl"/>
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#10264a]/80 p-3 shadow-2xl shadow-black/30 backdrop-blur">
              <ImageFrame src={media.build} alt="Engineers collaborating on software development" className="h-[220px] rounded-[20px] sm:h-[270px]"/>
              <div className="absolute left-7 top-7 rounded-full border border-white/20 bg-slate-950/45 px-3 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-white backdrop-blur">Learn · Build · Ship</div>
              <div className="grid gap-2 p-2 pt-4">
                {programs.length ? programs.map((p, i) => {
                  const Icon = programMeta[i]?.icon || Code2;
                  return <button key={p.id} onClick={() => selectProgram(p.id)} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.055] p-3.5 text-left transition hover:border-cyan-200/40 hover:bg-white/10 sm:p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-200/10 text-cyan-200"><Icon size={22}/></span>
                    <span className="min-w-0 flex-1"><b className="block text-sm font-bold text-white sm:text-[15px]">{p.title}</b><small className="mt-1 block text-[11px] text-slate-400">{programMeta[i]?.eyebrow || 'ENGINEERING PATHWAY'}</small></span>
                    <ArrowUpRight size={17} className="text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200"/>
                  </button>;
                }) : <div className="rounded-2xl bg-white/5 p-5 text-sm text-slate-300">Three specialist engineering pathways</div>}
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/15 bg-[#122c53] px-5 py-4 shadow-xl sm:block"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300/15 text-emerald-200"><Check size={18}/></span><span><b className="block text-sm">Project-led learning</b><small className="text-xs text-slate-400">Build beyond the classroom</small></span></div></div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-white/[.035]"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-[11px] font-semibold text-slate-300 sm:px-8 sm:text-xs">{['Hands-on engineering','Industry-standard tools','Guided projects','Career preparation'].map(x => <span key={x} className="flex items-center gap-2"><Check size={14} className="text-cyan-300"/>{x}</span>)}</div></div>
      </section>

      <section id="programs" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl"><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-700">Choose your pathway</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#101a2e] sm:text-4xl md:text-5xl">Three disciplines. One engineering mindset.</h2></div>
            <p className="max-w-md text-sm leading-7 text-slate-500">Focused six-month programs designed around practical foundations, specialist technologies and an end-to-end project.</p>
          </div>
          {loading ? <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-10 text-slate-500">Loading program pathways…</div> :
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {programs.map((p, i) => {
                const meta = programMeta[i] || programMeta[0];
                const Icon = meta.icon;
                return <article key={p.id} className="group overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_12px_45px_rgba(16,35,70,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(16,35,70,.12)]">
                  <div className="relative h-[190px] overflow-hidden">
                    <ImageFrame src={meta.image} alt={p.title + ' learning environment'} className="h-full w-full transition duration-700 group-hover:scale-105"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08162f]/85 via-transparent to-[#08162f]/10"/>
                    <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[9px] font-bold tracking-[.17em] text-white backdrop-blur">{meta.eyebrow}</div>
                    <span className="absolute bottom-4 right-5 text-4xl font-semibold text-white/75">{meta.number}</span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#173c70]"><Icon size={22}/></div>
                    <h3 className="mt-5 text-[21px] font-semibold leading-snug tracking-[-.025em] text-[#101a2e]">{p.title}</h3>
                    <p className="mt-3 min-h-[68px] text-sm leading-6 text-slate-500">{p.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-2">{p.tools.slice(0, 4).map(t => <span key={t} className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-600">{t}</span>)}</div>
                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5"><span className="text-xs font-semibold text-slate-500">6-month program</span><button onClick={() => selectProgram(p.id)} className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-800 transition hover:gap-3">Explore pathway <ArrowRight size={16}/></button></div>
                  </div>
                </article>;
              })}
            </div>}
        </div>
      </section>

      {current && <section id="curriculum-detail" className="scroll-mt-20 bg-[#0b1933] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-cyan-300">Choose a program</p>
            <div role="tablist" aria-label="Choose a curriculum" className="mt-4 grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-white/[.035] p-2 sm:grid-cols-3">
              {programs.map((p, i) => {
                const active = p.id === current.id;
                const Icon = programMeta[i]?.icon || Code2;
                return <button key={p.id} type="button" role="tab" aria-selected={active} onClick={() => selectProgram(p.id)} className={'flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-bold transition sm:px-4 sm:text-sm ' + (active ? 'bg-cyan-300 text-[#08162f] shadow-lg shadow-cyan-950/20' : 'text-slate-300 hover:bg-white/[.08] hover:text-white')}>
                  <Icon size={18} className="shrink-0"/>
                  <span className="min-w-0 leading-snug">{p.title}</span>
                  {active && <Check size={16} className="ml-auto shrink-0"/>}
                </button>;
              })}
            </div>
          </div>
          <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-cyan-300">Inside the curriculum</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-4xl">{current.title}</h2>
            <p className="mt-5 text-sm leading-7 text-slate-300">{current.description}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Duration</span><b className="mt-2 block text-lg">6 Months</b></div>
              <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Modules</span><b className="mt-2 block text-lg">{current.modules.length} Modules</b></div>
            </div>
            <div className="mt-6 rounded-2xl border border-cyan-200/20 bg-cyan-200/[.07] p-5"><div className="flex items-center gap-3 text-cyan-200"><Terminal size={19}/><b className="text-sm">Technology stack</b></div><div className="mt-4 flex flex-wrap gap-2">{current.tools.map(t => <span key={t} className="rounded-lg border border-white/10 bg-white/[.07] px-3 py-2 text-[11px] text-slate-200">{t}</span>)}</div></div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button onClick={() => openDownload(current.id)} className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-cyan-300 px-3 py-2.5 text-xs font-bold text-[#08162f] transition hover:bg-cyan-200 sm:text-sm"><Download size={15}/> Download</button>
              <button onClick={() => { setContact(v => ({ ...v, program: current.title })); go('contact'); }} className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-white/10 sm:text-sm">Enquire <ArrowUpRight size={15}/></button>
            </div>
          </div>
          <div>
            <div className="mb-5 flex items-center justify-between gap-4"><div><p className="text-sm font-bold">Learning modules</p><p className="mt-1 text-xs text-slate-400">Open each module to explore the topics covered.</p></div><span className="rounded-full bg-white/10 px-3 py-2 text-[10px] font-bold text-cyan-100">{current.modules.length} MODULES</span></div>
            <div className="space-y-3">{current.modules.map((m, i) => {
              const open = expanded.includes(i);
              return <div key={m.title} className={'overflow-hidden rounded-2xl border transition ' + (open ? 'border-cyan-200/35 bg-white/[.07]' : 'border-white/10 bg-white/[.035]')}>
                <button onClick={() => setExpanded(v => open ? v.filter(x => x !== i) : [...v, i])} aria-expanded={open} className="flex min-h-[72px] w-full items-center gap-4 px-4 py-4 text-left sm:px-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-200/10 text-xs font-extrabold text-cyan-200">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1"><b className="block text-sm font-bold text-white sm:text-[15px]">{m.title}</b><small className="mt-1 block text-[10px] text-slate-400">{m.topics.length} learning topics</small></span>
                  <ChevronDown size={18} className={'shrink-0 text-slate-400 transition ' + (open ? 'rotate-180 text-cyan-200' : '')}/>
                </button>
                {open && <div className="border-t border-white/10 px-5 pb-5 pt-4"><ul className="grid gap-3 sm:grid-cols-2">{m.topics.map(topic => <li key={topic} className="flex gap-2.5 text-xs leading-6 text-slate-300"><Check size={14} className="mt-1 shrink-0 text-cyan-300"/><span>{topic}</span></li>)}</ul></div>}
              </div>;
            })}</div>
            <div className="mt-8 rounded-2xl border border-emerald-200/15 bg-emerald-200/[.06] p-5 sm:p-6"><div className="flex items-center gap-3"><Zap className="text-emerald-200"/><b className="text-sm">What you will work towards</b></div><ul className="mt-4 grid gap-3 sm:grid-cols-2">{current.outcomes.map(x => <li key={x} className="flex gap-2 text-xs leading-6 text-slate-300"><Check size={14} className="mt-1 shrink-0 text-emerald-200"/>{x}</li>)}</ul></div>
          </div>
          </div>
        </div>
      </section>}

      <section id="journey" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-700">A clear six-month structure</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-5xl">Learn the foundations. Then build end to end.</h2><p className="mt-5 text-sm leading-7 text-slate-500">A focused learning journey that moves from intensive technical training into a dedicated project month.</p></div>
          <div className="relative mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9"><div className="flex items-center justify-between"><span className="rounded-full bg-blue-50 px-3 py-2 text-[10px] font-extrabold tracking-wider text-blue-800">MONTHS 01—05</span><GraduationCap size={27} className="text-blue-700"/></div><h3 className="mt-8 text-2xl font-semibold tracking-tight">Intensive training</h3><p className="mt-3 text-sm leading-7 text-slate-500">Build technical foundations, develop specialist skills, work with industry tools and practice through guided exercises.</p><div className="mt-7 flex gap-2">{Array.from({ length: 5 }, (_, i) => <span key={i} className="h-2 flex-1 rounded-full bg-gradient-to-r from-blue-700 to-cyan-400"/>)}</div><p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Concepts · Labs · Practice</p></div>
            <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9"><div className="flex items-center justify-between"><span className="rounded-full bg-cyan-50 px-3 py-2 text-[10px] font-extrabold tracking-wider text-cyan-800">MONTH 06</span><Code2 size={27} className="text-cyan-700"/></div><h3 className="mt-8 text-2xl font-semibold tracking-tight">End-to-end project</h3><p className="mt-3 text-sm leading-7 text-slate-500">Apply the learning in a dedicated project: plan the solution, implement the core components, test and prepare a complete demonstration.</p><div className="mt-7 h-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-500"/><p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Design · Build · Validate · Present</p></div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eaf1f8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-800">Build with purpose</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Learning should lead to things you can demonstrate.</h2><p className="mt-5 text-sm leading-7 text-slate-600">MacroLab programs emphasize practical engineering, applied tools and a dedicated end-to-end project. The goal is to help learners explain and demonstrate what they have built.</p><button onClick={() => openDownload()} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#132c59] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800">Explore the curriculum <ArrowRight size={16}/></button></div>
          <ImageFrame src={media.build} alt="Software engineering team working together on a project" className="h-[280px] rounded-[28px] shadow-xl shadow-slate-900/10 sm:h-[360px]"/>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl"><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-700">The MacroLab experience</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-5xl">Support that extends beyond the syllabus.</h2></div>
          <div id="benefits" className="scroll-mt-24 mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{visibleBenefits.map((b, i) => {
            const icons = [ShieldCheck, Zap, MessageCircle, GraduationCap];
            const Icon = icons[i] || Check;
            return <article key={b.title} className="rounded-[23px] border border-slate-200 bg-white p-6 shadow-[0_8px_32px_rgba(15,35,70,.04)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-800"><Icon size={23}/></span><h3 className="mt-5 text-base font-bold leading-snug">{b.title}</h3><p className="mt-3 text-xs leading-6 text-slate-500">{b.description}</p></article>;
          })}</div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{(settings?.audience || []).map(x => <div key={x} className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs font-bold text-slate-600"><Check size={15} className="shrink-0 text-emerald-700"/>{x}</div>)}</div>
          <p className="mt-5 text-[11px] leading-5 text-slate-500">Hackathon prize eligibility is subject to a minimum 80% attendance requirement. Career assistance does not constitute a job or placement guarantee.</p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-700">Frequently asked questions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#101a2e] sm:text-4xl">A few things you may want to know.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">Find answers about MacroLab's advanced engineering programs, learning structure and learner support.</p>
          </div>
          <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((faq, index) => <details key={faq.question} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-bold text-[#14213a] marker:content-none sm:text-base">
                <span>{faq.question}</span>
                <ChevronDown size={18} className="shrink-0 text-slate-500 transition group-open:rotate-180"/>
              </summary>
              <p className="max-w-3xl pt-4 pr-8 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>)}
          </div>
          <p className="mt-6 text-xs text-slate-500">Need more information? <button onClick={() => go('contact')} className="font-bold text-blue-800 underline underline-offset-4">Contact the MacroLab team.</button></p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-[#0b1933] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-cyan-300">Start a conversation</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Your next step starts with a question.</h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-300">Tell us which engineering pathway you are exploring. The MacroLab team can help you understand the program structure and curriculum.</p>
            <div className="mt-9 space-y-5"><a href={'tel:' + (settings?.contactPhone || '8431795838')} className="flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-cyan-200"><MessageCircle size={19}/></span><span><small className="block text-xs text-slate-400">Call MacroLab</small><b className="mt-1 block text-sm">{settings?.contactPhone || '8431795838'}</b></span></a><a href={'mailto:' + (settings?.contactEmail || 'contact@macrolab.net.in')} className="flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-cyan-200"><ArrowUpRight size={19}/></span><span><small className="block text-xs text-slate-400">Email</small><b className="mt-1 block text-sm">{settings?.contactEmail || 'contact@macrolab.net.in'}</b></span></a></div>
          </div>
          <form onSubmit={submitContact} className="rounded-[26px] bg-white p-6 text-[#101a2e] shadow-2xl sm:p-9">
            <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-blue-700">Program enquiry</p><h3 className="mt-3 text-2xl font-semibold tracking-tight">Let's connect.</h3><p className="mt-2 text-sm text-slate-500">Share a few details and our team will respond to your enquiry.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-700">Full name<input required value={contact.name} onChange={e => setContact(v => ({ ...v, name: e.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal outline-none transition focus:border-blue-500 focus:bg-white" placeholder="Your name"/></label>
              <label className="text-xs font-bold text-slate-700">Email address<input required type="email" value={contact.email} onChange={e => setContact(v => ({ ...v, email: e.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal outline-none transition focus:border-blue-500 focus:bg-white" placeholder="you@example.com"/></label>
              <label className="text-xs font-bold text-slate-700">Mobile number<input required type="tel" pattern="[+]?[0-9 ()-]{10,16}" value={contact.phone} onChange={e => setContact(v => ({ ...v, phone: e.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal outline-none transition focus:border-blue-500 focus:bg-white" placeholder="Your mobile number"/></label>
              <label className="text-xs font-bold text-slate-700">Program of interest<select value={contact.program} onChange={e => setContact(v => ({ ...v, program: e.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal outline-none focus:border-blue-500"><option value="">Choose a program</option>{programs.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}</select></label>
              <label className="text-xs font-bold text-slate-700 sm:col-span-2">What would you like to know?<textarea required rows={4} value={contact.message} onChange={e => setContact(v => ({ ...v, message: e.target.value }))} className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal outline-none transition focus:border-blue-500 focus:bg-white" placeholder="Tell us what you are looking for…"/></label>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"><button disabled={contactBusy} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#132c59] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-blue-800 disabled:opacity-50">{contactBusy ? 'Sending…' : 'Send enquiry'} <ArrowRight size={16}/></button>{contactStatus && <p role="status" className="text-xs leading-5 text-slate-500">{contactStatus}</p>}</div>
          </form>
        </div>
      </section>
    </main>

    <footer className="bg-[#071226] py-9 text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4"><img src="/assets/aistudio/MacroLab_Logo-removebg-preview_e267a8b4.png" alt="MacroLab" className="h-11 w-auto rounded bg-white p-1.5"/><div><p className="text-sm font-bold">Advanced Programs</p><p className="mt-1 text-[10px] text-slate-400">AI · Cloud · Data · DevOps</p></div></div>
        <div className="text-xs leading-6 text-slate-400 md:text-right">Belagavi, Karnataka, India<br/>© {new Date().getFullYear()} MacroLab. All rights reserved.</div>
      </div>
    </footer>

    <button onClick={() => setAdvisorOpen(v => !v)} aria-label={advisorOpen ? 'Close curriculum advisor' : 'Open curriculum advisor'} className="fixed bottom-4 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-100/70 bg-cyan-300 px-3 py-2.5 text-xs font-bold text-[#07172e] shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-cyan-200 sm:bottom-5 sm:right-5 sm:px-3.5"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#07172e]/10"><Bot size={16}/></span><span className="hidden sm:inline">Curriculum advisor</span>{advisorOpen ? <X size={15}/> : <Sparkles size={15}/>}</button>
    {advisorOpen && <div className="fixed bottom-24 right-4 z-50 flex max-h-[min(690px,calc(100dvh-130px))] w-[calc(100vw-32px)] max-w-[390px] flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white text-[#101a2e] shadow-2xl">
      <div className="flex items-center justify-between bg-[#10264a] p-4 text-white"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-200/15 text-cyan-200"><Bot size={22}/></span><span><b className="block text-sm">MacroLab Advisor</b><small className="text-[10px] text-slate-300">Advanced programs assistant</small></span></div><button onClick={() => setAdvisorOpen(false)} aria-label="Close advisor"><X size={19}/></button></div>
      {!advisorRegistered ? <form onSubmit={registerAdvisor} className="grid gap-3 overflow-y-auto p-5"><h3 className="text-lg font-bold">Let's get started</h3><p className="text-xs leading-5 text-slate-500">Share your details before chatting with our curriculum advisor.</p>
        <label className="text-xs font-bold">Full name<input required value={advisorName} onChange={e => setAdvisorName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold">Email<input required type="email" value={advisorEmail} onChange={e => setAdvisorEmail(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold">Mobile<input required type="tel" pattern="[+]?[0-9 ()-]{10,16}" value={advisorPhone} onChange={e => setAdvisorPhone(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal"/></label>
        <label className="flex items-start gap-2 text-[11px] leading-5 text-slate-500"><input required type="checkbox" checked={advisorConsent} onChange={e => setAdvisorConsent(e.target.checked)} className="mt-1"/>I agree MacroLab may use these details to respond to my enquiry.</label>
        {chatError && <p role="alert" className="text-xs text-rose-600">{chatError}</p>}<button disabled={!advisorConsent} className="rounded-xl bg-[#132c59] px-4 py-3 text-sm font-bold text-white disabled:opacity-50">Start conversation <ArrowRight size={15} className="ml-1 inline"/></button>
      </form> : <><div className="min-h-[220px] space-y-3 overflow-y-auto p-4">{chatMessages.map((m, i) => <div key={i} className={'max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-xs leading-6 ' + (m.role === 'user' ? 'ml-auto bg-blue-700 text-white' : 'bg-slate-100 text-slate-700')}>{m.content}</div>)}{chatBusy && <p className="text-xs text-slate-400">Advisor is thinking…</p>}{chatError && <p role="alert" className="text-xs text-rose-600">{chatError}</p>}</div><form onSubmit={askAdvisor} className="flex gap-2 border-t border-slate-100 p-3"><input value={chatQuestion} onChange={e => setChatQuestion(e.target.value)} placeholder="Ask about programs or curriculum…" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-3 text-xs outline-none focus:border-blue-500"/><button disabled={chatBusy || !chatQuestion.trim()} aria-label="Send question" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#132c59] text-white disabled:opacity-50"><ArrowUpRight size={18}/></button></form></>}
    </div>}

    {downloadOpen && <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"><div className="relative my-auto w-full max-w-[480px] rounded-[26px] bg-white p-6 text-[#101a2e] shadow-2xl sm:p-8">
      <button type="button" onClick={() => setDownloadOpen(false)} aria-label="Close download form" className="absolute right-5 top-5 rounded-full p-2 text-slate-500 hover:bg-slate-100"><X size={19}/></button>
      <span className="rounded-full bg-blue-50 px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-blue-800">Curriculum access</span><h3 className="mt-5 text-2xl font-semibold tracking-tight">Get the complete curriculum.</h3><p className="mt-2 pr-4 text-xs leading-6 text-slate-500">Enter your details to prepare the selected program syllabus. You can save the print-ready document as a PDF.</p>
      <form onSubmit={submitDownload} className="mt-6 grid gap-4">
        <label className="text-xs font-bold">Select program<select required value={downloadProgram} onChange={e => setDownloadProgram(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal">{programs.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}</select></label>
        <label className="text-xs font-bold">Full name<input required value={downloadName} onChange={e => setDownloadName(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal" placeholder="Your name"/></label>
        <label className="text-xs font-bold">Email address<input required type="email" value={downloadEmail} onChange={e => setDownloadEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal" placeholder="you@example.com"/></label>
        <label className="text-xs font-bold">Mobile number<input required type="tel" pattern="[+]?[0-9 ()-]{10,16}" value={downloadPhone} onChange={e => setDownloadPhone(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal" placeholder="Your mobile number"/></label>
        {downloadError && <p role="alert" className="text-xs leading-5 text-rose-600">{downloadError}</p>}
        <button disabled={downloadBusy} className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#132c59] px-6 py-4 text-sm font-extrabold text-white disabled:opacity-50">{downloadBusy ? 'Preparing curriculum…' : 'Continue to curriculum'} <Download size={16}/></button>
        <p className="text-center text-[10px] leading-5 text-slate-400">After submitting, choose “Save as PDF” in your browser's print dialog.</p>
      </form>
    </div></div>}
  </div>;
}
