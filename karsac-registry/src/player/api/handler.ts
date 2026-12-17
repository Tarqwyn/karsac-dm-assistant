import { PLAYER_MISS_REPLY, assemblePlayerPrompt } from '../playerRetrieval.js';
import type { PlayerBundle } from '../playerBundle.js';
import { clearCookie, dummyVerify, hashSecret, sessionCookie, signToken, updateUsers, verifySecret, verifyToken } from './auth.js';
import type { ApiRequest, ApiResponse, Deps } from './types.js';

const JSON_H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (status: number, obj: unknown, setCookie?: string[]): ApiResponse => ({ status, headers: JSON_H, body: JSON.stringify(obj), setCookie });
const SAFE_REPLY = "I can't answer that one. Ask your DM.";

function parse(body: string): Record<string, unknown> | null {
  try { const v = JSON.parse(body); return v && typeof v === 'object' ? v : null; } catch { return null; }
}
const normName = (s: unknown) => (typeof s === 'string' ? s.trim().toLowerCase() : '');
const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);

/**
 * The output check uses only what the Lambda already holds (the player bundle):
 * a reply that names a bundle entity that was NOT retrieved, or carries a DM marker, is blocked.
 */
export function outputViolation(answer: string, bundle: PlayerBundle, allowedIds: Set<string>): string | null {
  if (/dm[\s_-]?only/i.test(answer)) return 'dm-marker';
  for (const e of bundle.entities) if (!allowedIds.has(e.id) && answer.includes(e.id)) return `foreign-id:${e.id}`;
  return null;
}

export async function handleRequest(req: ApiRequest, deps: Deps): Promise<ApiResponse> {
  const t0 = deps.now();
  const { config: cfg } = deps;
  const log = (user: string | null, outcome: string, extra: Record<string, unknown> = {}) =>
    deps.log({ t: new Date(t0).toISOString(), user, route: `${req.method} ${req.path}`, outcome, ms: deps.now() - t0, ...extra });

  if (await deps.killSwitch()) { log(null, 'killed'); return reply(503, { error: 'The assistant is switched off for now.' }); }

  if (req.method === 'POST' && req.path === '/api/login') {
    const b = parse(req.body); const name = normName(b?.name);
    const password = typeof b?.password === 'string' ? b.password : '';
    const invite = typeof b?.invite === 'string' ? b.invite : '';
    const bad = () => reply(401, { error: 'Invalid credentials.' });
    if (!name || !password) return bad();
    const now = deps.now();
    const outcome = await updateUsers(deps.users, async (doc) => {
      const u = doc.users[name];
      if (!u) { await dummyVerify(password); return { result: 'bad' as const, write: false }; }
      if (u.lockedUntil > now) return { result: 'locked' as const, write: false };
      let ok = false;
      if (u.hash && u.salt) ok = await verifySecret(password, u.salt, u.hash);
      else if (u.inviteHash && u.inviteSalt && invite && password.length >= cfg.minPasswordChars && (await verifySecret(invite, u.inviteSalt, u.inviteHash))) {
        const h = await hashSecret(password);
        u.salt = h.salt; u.hash = h.hash; delete u.inviteHash; delete u.inviteSalt; ok = true;
      } else if (!u.hash) await dummyVerify(password);
      if (ok) { u.failed = 0; u.lockedUntil = 0; return { result: 'ok' as const, write: true }; }
      u.failed += 1;
      if (u.failed >= cfg.lockoutAfter) { u.lockedUntil = now + cfg.lockoutMs; u.failed = 0; }
      return { result: 'bad' as const, write: true };
    });
    if (outcome === 'locked') { log(name, 'login-locked'); return reply(429, { error: 'Too many attempts. Try again later.' }); }
    if (outcome !== 'ok') { log(name, 'login-failed'); return bad(); }
    log(name, 'login-ok');
    return reply(200, { name }, [sessionCookie(signToken(name, now + cfg.sessionTtlMs, deps.secret), cfg)]);
  }

  if (req.method === 'POST' && req.path === '/api/logout') return reply(200, { ok: true }, [clearCookie(cfg)]);

  const name = verifyToken(req.cookies[cfg.cookieName], deps.secret, deps.now());
  if (!name) { log(null, 'unauthenticated'); return reply(401, { error: 'Please sign in.' }); }

  if (req.method === 'GET' && req.path === '/api/me') {
    const { doc } = await deps.users.get();
    return reply(200, { name, role: doc.users[name]?.role ?? 'player' });
  }

  if (req.method === 'POST' && req.path === '/api/ask') {
    const b = parse(req.body);
    const q = typeof b?.question === 'string' ? b.question.trim() : '';
    if (!q) return reply(400, { error: 'Ask a question.' });
    if (q.length > cfg.maxQuestionChars) return reply(413, { error: `Keep questions under ${cfg.maxQuestionChars} characters.` });

    const bundle = await deps.loadBundle();
    const scenes = deps.loadScenes ? await deps.loadScenes().catch(() => null) : null;
    const prompt = assemblePlayerPrompt(q, bundle, scenes);
    if (!prompt) { log(name, 'miss', { q }); return reply(200, { answer: PLAYER_MISS_REPLY, sources: [], miss: true }); }

    const today = dayOf(deps.now());
    const allowed = await updateUsers(deps.users, (doc) => {
      const u = doc.users[name];
      if (!u) return { result: false, write: false };
      if (u.usageDay !== today) { u.usageDay = today; u.usageCount = 0; }
      if (u.usageCount >= (u.role === 'dm' ? cfg.dmDailyCap : cfg.dailyCap)) return { result: false, write: false };
      u.usageCount += 1;
      return { result: true, write: true };
    });
    const matched = prompt.matches.map((m) => m.entity.id);
    if (!allowed) { log(name, 'daily-cap', { q, matched }); return reply(429, { error: 'Daily question limit reached. Try again tomorrow.' }); }

    let answer: string;
    try {
      answer = (await deps.model.generate({ system: prompt.messages[0].content, user: prompt.messages[1].content, maxTokens: cfg.maxTokens })).trim();
    } catch (e) { const er = e as { name?: string; message?: string }; log(name, 'model-error', { q, matched, err: `${er?.name ?? 'Error'}: ${String(er?.message ?? '').slice(0, 300)}` }); return reply(502, { error: 'The assistant is unavailable right now.' }); }

    const v = outputViolation(answer, bundle, new Set(matched));
    if (v) { log(name, `blocked:${v}`, { q, matched }); return reply(200, { answer: SAFE_REPLY, sources: [], miss: false }); }
    log(name, 'answered', { q, matched, scenes: prompt.scenes.map((h) => h.scene.id) });
    return reply(200, { answer, sources: [...prompt.matches.map((m) => ({ id: m.entity.id, title: m.entity.title })), ...prompt.scenes.map((h) => ({ id: h.scene.id, title: h.scene.label }))], miss: false });
  }

  return reply(404, { error: 'Not found.' });
}
