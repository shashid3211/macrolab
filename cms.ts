import { Router, Request, Response, NextFunction } from 'express';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const router = Router();
const dataRoot = path.resolve(process.env.MACROLAB_DATA_DIR || path.join(process.cwd(), 'storage'));
const contentRoot = path.join(dataRoot, 'content');
const backupRoot = path.join(dataRoot, 'backups');
const seedRoot = path.resolve(process.cwd(), 'public', 'content');
const sessionSecret = process.env.CMS_SESSION_SECRET || '';
const adminEmail = (process.env.CMS_ADMIN_EMAIL || '').trim().toLowerCase();
const passwordHash = process.env.CMS_ADMIN_PASSWORD_HASH || '';
const sessions = new Map<string, number>();
const loginAttempts = new Map<string, { count: number; until: number }>();
const cookieName = 'macrolab_cms_session';
const sessionTtlMs = 8 * 60 * 60 * 1000;

function safeSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 80;
}
function cookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/api/admin', maxAge: sessionTtlMs };
}
function signature(token: string) { return createHmac('sha256', sessionSecret).update(token).digest('hex'); }
function getCookie(req: Request, name: string) {
  const raw = req.headers.cookie || '';
  const item = raw.split(';').map(x => x.trim()).find(x => x.startsWith(name + '='));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : '';
}
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!sessionSecret || !adminEmail || !passwordHash) return res.status(503).json({ error: 'CMS admin credentials are not configured on the server.' });
  const value = getCookie(req, cookieName);
  const split = value.split('.');
  if (split.length !== 2 || !split[0] || !split[1]) return res.status(401).json({ error: 'Please sign in.' });
  const expected = signature(split[0]);
  const a = Buffer.from(split[1]), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return res.status(401).json({ error: 'Session is invalid. Please sign in again.' });
  const expiry = sessions.get(split[0]);
  if (!expiry || expiry < Date.now()) { sessions.delete(split[0]); return res.status(401).json({ error: 'Your session expired. Please sign in again.' }); }
  next();
}
function verifyPassword(password: string) {
  const parts = passwordHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  try {
    const expected = Buffer.from(parts[2], 'hex');
    const actual = scryptSync(password, parts[1], expected.length);
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch { return false; }
}
async function ensureSeeded() {
  await fs.mkdir(contentRoot, { recursive: true });
  await fs.mkdir(backupRoot, { recursive: true });
  async function copyTree(from: string, to: string) {
    await fs.mkdir(to, { recursive: true });
    for (const entry of await fs.readdir(from, { withFileTypes: true })) {
      const source = path.join(from, entry.name), target = path.join(to, entry.name);
      if (entry.isDirectory()) await copyTree(source, target);
      else if (entry.isFile()) {
        try { await fs.access(target); } catch { await fs.copyFile(source, target); }
      }
    }
  }
  await copyTree(seedRoot, contentRoot);
}
function validateDoc(key: string, value: any) {
  if (key === 'site/faqs.json') {
    if (!Array.isArray(value) || value.length > 100) throw new Error('FAQs must be an array of at most 100 entries.');
    for (const row of value) if (!row || typeof row.question !== 'string' || typeof row.answer !== 'string' || row.question.length > 300 || row.answer.length > 4000) throw new Error('Each FAQ needs a question (max 300 chars) and answer (max 4,000 chars).');
    return;
  }
  if (key === 'site/settings.json') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Settings must be a JSON object.');
    if (value.currency && value.currency !== 'INR') throw new Error('Only INR is supported.');
    if (value.benefits && (!Array.isArray(value.benefits) || value.benefits.length > 30)) throw new Error('Benefits must be an array of at most 30 entries.');
    return;
  }
  if (key.startsWith('programs/')) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Program must be a JSON object.');
    if (!safeSlug(String(value.id || '')) || !safeSlug(String(value.slug || ''))) throw new Error('Program id and slug must use lowercase letters, numbers and hyphens.');
    if (typeof value.title !== 'string' || !value.title.trim() || value.title.length > 140) throw new Error('Program title is required (max 140 chars).');
    if (!Array.isArray(value.modules) || value.modules.length > 100) throw new Error('Program modules must be an array of at most 100 entries.');
    for (const module of value.modules) if (!module || typeof module.title !== 'string' || !Array.isArray(module.topics)) throw new Error('Each module needs a title and topics array.');
    return;
  }
  throw new Error('This content document cannot be edited.');
}
async function readJson(file: string) { return JSON.parse(await fs.readFile(file, 'utf8')); }
async function writeAtomic(file: string, value: unknown) {
  const serialized = JSON.stringify(value, null, 2) + '\n';
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backup = path.join(backupRoot, path.relative(contentRoot, file) + '.' + stamp + '.bak');
  await fs.mkdir(path.dirname(backup), { recursive: true });
  try { await fs.copyFile(file, backup); } catch { /* first version has no backup */ }
  const temp = file + '.' + randomBytes(6).toString('hex') + '.tmp';
  await fs.writeFile(temp, serialized, { encoding: 'utf8', mode: 0o640 });
  await fs.rename(temp, file);
}
async function getProgramFiles() {
  const dir = path.join(contentRoot, 'programs');
  await fs.mkdir(dir, { recursive: true });
  return (await fs.readdir(dir)).filter(x => /^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(x)).sort();
}
async function readPublicProgramList() {
  const files = await getProgramFiles();
  const values = await Promise.all(files.map(async name => {
    try { return await readJson(path.join(contentRoot, 'programs', name)); } catch { return null; }
  }));
  return values.filter((p: any) => p && p.status !== 'draft' && p.published !== false);
}

router.use(async (_req, _res, next) => { try { await ensureSeeded(); next(); } catch (error) { next(error); } });
router.use('/admin', (req, res, next) => {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  const origin = req.get('origin');
  const host = req.get('host');
  try {
    if (!origin || !host || new URL(origin).host !== host) return res.status(403).json({ error: 'Cross-origin request blocked.' });
  } catch { return res.status(403).json({ error: 'Invalid request origin.' }); }
  next();
});

router.get('/content/programs', async (_req, res) => {
  try { res.setHeader('Cache-Control', 'no-store'); res.json(await readPublicProgramList()); }
  catch { res.status(500).json({ error: 'Unable to load programs.' }); }
});
router.get('/content/site/:document', async (req, res) => {
  const key = 'site/' + req.params.document + '.json';
  if (!['site/settings.json', 'site/faqs.json'].includes(key)) return res.status(404).json({ error: 'Content not found.' });
  try { res.setHeader('Cache-Control', 'no-store'); res.json(await readJson(path.join(contentRoot, key))); }
  catch { res.status(404).json({ error: 'Content not found.' }); }
});

router.post('/admin/login', (req, res) => {
  if (!sessionSecret || !adminEmail || !passwordHash) return res.status(503).json({ error: 'CMS admin credentials are not configured. Set CMS_ADMIN_EMAIL, CMS_ADMIN_PASSWORD_HASH and CMS_SESSION_SECRET.' });
  const ip = req.ip || 'unknown', now = Date.now(), attempt = loginAttempts.get(ip);
  if (attempt && attempt.until > now && attempt.count >= 8) return res.status(429).json({ error: 'Too many login attempts. Try again in 15 minutes.' });
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (email !== adminEmail || password.length < 1 || password.length > 200 || !verifyPassword(password)) {
    const next = !attempt || attempt.until < now ? { count: 1, until: now + 15 * 60 * 1000 } : { ...attempt, count: attempt.count + 1 };
    loginAttempts.set(ip, next);
    return res.status(401).json({ error: 'Email or password is incorrect.' });
  }
  loginAttempts.delete(ip);
  const token = randomBytes(32).toString('hex');
  sessions.set(token, now + sessionTtlMs);
  res.cookie(cookieName, token + '.' + signature(token), cookieOptions());
  res.json({ success: true, email: adminEmail });
});
router.post('/admin/logout', requireAdmin, (_req, res) => {
  const value = getCookie(_req, cookieName), token = value.split('.')[0];
  sessions.delete(token);
  res.clearCookie(cookieName, { path: '/api/admin', httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
  res.json({ success: true });
});
router.get('/admin/me', requireAdmin, (_req, res) => res.json({ authenticated: true, email: adminEmail }));
router.get('/admin/content', requireAdmin, async (_req, res) => {
  try {
    const [settings, faqs, programs] = await Promise.all([
      readJson(path.join(contentRoot, 'site/settings.json')),
      readJson(path.join(contentRoot, 'site/faqs.json')).catch(() => []),
      (async () => {
        const files = await getProgramFiles();
        return Promise.all(files.map(name => readJson(path.join(contentRoot, 'programs', name)).catch(() => null))).then(rows => rows.filter(Boolean));
      })()
    ]);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ settings, faqs, programs });
  } catch { res.status(500).json({ error: 'Unable to load CMS content.' }); }
});
router.put('/admin/content/:document', requireAdmin, async (req, res) => {
  const key = 'site/' + req.params.document + '.json';
  try {
    validateDoc(key, req.body);
    await writeAtomic(path.join(contentRoot, key), req.body);
    res.json({ success: true });
  } catch (error: any) { res.status(400).json({ error: error.message || 'Unable to save content.' }); }
});
router.put('/admin/programs/:id', requireAdmin, async (req, res) => {
  const id = String(req.params.id || '');
  if (!safeSlug(id)) return res.status(400).json({ error: 'Invalid program id.' });
  try {
    const value = req.body;
    validateDoc('programs/' + id + '.json', value);
    if (value.id !== id) return res.status(400).json({ error: 'Program id cannot be changed.' });
    const file = path.join(contentRoot, 'programs', id + '.json');
    await writeAtomic(file, value);
    res.json({ success: true });
  } catch (error: any) { res.status(400).json({ error: error.message || 'Unable to save program.' }); }
});
router.post('/admin/programs', requireAdmin, async (req, res) => {
  try {
    const value = req.body;
    validateDoc('programs/' + String(value?.id || '') + '.json', value);
    const file = path.join(contentRoot, 'programs', value.id + '.json');
    try { await fs.access(file); return res.status(409).json({ error: 'A program with this id already exists.' }); } catch { /* new file */ }
    await writeAtomic(file, value);
    res.status(201).json({ success: true });
  } catch (error: any) { res.status(400).json({ error: error.message || 'Unable to create program.' }); }
});
router.delete('/admin/programs/:id', requireAdmin, async (req, res) => {
  const id = String(req.params.id || '');
  if (!safeSlug(id)) return res.status(400).json({ error: 'Invalid program id.' });
  try {
    const file = path.join(contentRoot, 'programs', id + '.json');
    const value = await readJson(file);
    value.published = false;
    value.status = 'draft';
    await writeAtomic(file, value);
    res.json({ success: true, message: 'Program unpublished. Its content is retained.' });
  } catch { res.status(404).json({ error: 'Program not found.' }); }
});

export default router;
