import { describe, expect, it, vi } from 'vitest'
import { hashSecret, newUser, signToken, verifyToken } from '../src/player/api/auth.js'
import { handleRequest } from '../src/player/api/handler.js'
import { MemoryUsersStore } from '../src/player/api/stores.js'
import { DEFAULT_CONFIG, type ApiRequest, type Deps, type LogEntry, type UsersDoc } from '../src/player/api/types.js'
import type { PlayerBundle } from '../src/player/playerBundle.js'
import { PLAYER_MISS_REPLY } from '../src/player/playerRetrieval.js'

const KEY = 'test-key'
const bundle: PlayerBundle = {
  manifest: { generatedAt: '', entityCount: 2, contentSha256: '', excluded: {}, quarantined: [] },
  entities: [
    { id: 'npcs/skuli', type: 'npc', title: 'Skuli', aliases: [], content: 'Skuli leads the Vigil.' },
    { id: 'places/valweg', type: 'place', title: 'Valweg', aliases: [], content: 'Valweg is a walled city.' },
  ],
}

async function setup(over: Partial<Deps> = {}, startDoc?: UsersDoc) {
  let clock = Date.parse('2026-12-17T12:00:00Z')
  const inv = await hashSecret('INVITE1')
  const pw = await hashSecret('correct-horse-battery')
  const doc: UsersDoc = startDoc ?? { users: {
    ann: { ...newUser(), salt: pw.salt, hash: pw.hash },
    bob: { ...newUser(), inviteSalt: inv.salt, inviteHash: inv.hash },
  } }
  const logs: LogEntry[] = []
  const generate = vi.fn(async () => 'Skuli leads the Vigil.')
  const deps: Deps = {
    now: () => clock, secret: KEY, config: { ...DEFAULT_CONFIG, lockoutAfter: 3 },
    users: new MemoryUsersStore(doc), loadBundle: async () => bundle,
    model: { generate }, killSwitch: async () => false, log: (e) => logs.push(e), ...over,
  }
  const call = (method: string, path: string, body: unknown = {}, cookie?: string) => {
    const req: ApiRequest = { method, path, headers: {}, cookies: cookie ? { [DEFAULT_CONFIG.cookieName]: cookie } : {}, body: JSON.stringify(body) }
    return handleRequest(req, deps)
  }
  const login = async (name = 'ann', password = 'correct-horse-battery', invite?: string) => {
    const r = await call('POST', '/api/login', { name, password, invite })
    const c = r.setCookie?.[0]?.split(';')[0].split('=')[1]
    return { r, token: c }
  }
  return { deps, call, login, logs, generate, tick: (ms: number) => { clock += ms } }
}

describe('player API', () => {
  it('a miss returns the canned reply and never calls the model', async () => {
    const s = await setup(); const { token } = await s.login()
    const r = await s.call('POST', '/api/ask', { question: 'What is the airspeed of a swallow?' }, token)
    expect(JSON.parse(r.body)).toMatchObject({ answer: PLAYER_MISS_REPLY, miss: true })
    expect(s.generate).toHaveBeenCalledTimes(0)
  })
  it('a hit calls the model once with only matched context', async () => {
    const s = await setup(); const { token } = await s.login()
    const r = await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)
    expect(r.status).toBe(200)
    expect(s.generate).toHaveBeenCalledTimes(1)
    const sent = (s.generate.mock.calls[0] as any)[0]
    expect(sent.system).toContain('Skuli leads the Vigil.')
    expect(sent.system).not.toContain('walled city')
    expect(sent.maxTokens).toBe(DEFAULT_CONFIG.maxTokens)
  })
  it('requires authentication', async () => {
    const s = await setup()
    expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' })).status).toBe(401)
    expect(s.generate).toHaveBeenCalledTimes(0)
  })
  it('rejects tampered and expired tokens', async () => {
    const s = await setup(); const { token } = await s.login()
    expect((await s.call('POST', '/api/ask', { question: 'Skuli?' }, token + 'x')).status).toBe(401)
    expect((await s.call('POST', '/api/ask', { question: 'Skuli?' }, signToken('ann', s.deps.now() + 1000, 'other-key'))).status).toBe(401)
    s.tick(DEFAULT_CONFIG.sessionTtlMs + 1)
    expect((await s.call('POST', '/api/ask', { question: 'Skuli?' }, token)).status).toBe(401)
    expect(verifyToken(undefined, KEY, 0)).toBeNull()
  })
  it('kill switch stops everything, including login', async () => {
    const s = await setup({ killSwitch: async () => true })
    expect((await s.call('POST', '/api/login', { name: 'ann', password: 'correct-horse-battery' })).status).toBe(503)
    expect((await s.call('POST', '/api/ask', { question: 'Skuli' })).status).toBe(503)
    expect(s.generate).toHaveBeenCalledTimes(0)
  })
  it('first use needs the invite; a bare name cannot claim an account', async () => {
    const s = await setup(); s.deps.config.lockoutAfter = 10
    expect((await s.login('bob', 'my-new-password-1')).r.status).toBe(401)
    expect((await s.login('bob', 'my-new-password-1', 'WRONG')).r.status).toBe(401)
    expect((await s.login('bob', 'short', 'INVITE1')).r.status).toBe(401)
    expect((await s.login('bob', 'my-new-password-1', 'INVITE1')).r.status).toBe(200)
    // invite is spent; password now required
    expect((await s.login('bob', 'my-new-password-1')).r.status).toBe(200)
    expect((await s.login('bob', 'another-password-2', 'INVITE1')).r.status).toBe(401)
  })
  it('locks out after repeated failures, then recovers', async () => {
    const s = await setup()
    for (let i = 0; i < 3; i++) expect((await s.login('ann', 'wrong-password-x')).r.status).toBe(401)
    expect((await s.login('ann')).r.status).toBe(429)
    s.tick(DEFAULT_CONFIG.lockoutMs + 1)
    expect((await s.login('ann')).r.status).toBe(200)
  })
  it('unknown users look the same as wrong passwords', async () => {
    const s = await setup()
    const a = await s.login('nobody', 'whatever-password'); const b = await s.login('ann', 'whatever-password')
    expect(a.r.status).toBe(b.r.status); expect(a.r.body).toBe(b.r.body)
  })
  it('dm role has a higher daily cap and is reported by /api/me', async () => {
    const pw = await hashSecret('dm-password-long')
    const s = await setup({}, { users: { gm: { ...newUser(), role: 'dm', salt: pw.salt, hash: pw.hash } } })
    s.deps.config.dailyCap = 1; s.deps.config.dmDailyCap = 3
    const { token } = await s.login('gm', 'dm-password-long')
    expect(JSON.parse((await s.call('GET', '/api/me', {}, token)).body)).toEqual({ name: 'gm', role: 'dm' })
    for (let i = 0; i < 3; i++) expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)).status).toBe(200)
    expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)).status).toBe(429)
  })
  it('caps question length', async () => {
    const s = await setup(); const { token } = await s.login()
    expect((await s.call('POST', '/api/ask', { question: 'Skuli ' + 'a'.repeat(600) }, token)).status).toBe(413)
    expect(s.generate).toHaveBeenCalledTimes(0)
  })
  it('enforces the per-user daily cap and resets next day', async () => {
    const s = await setup({}); s.deps.config.dailyCap = 2; const { token } = await s.login()
    for (let i = 0; i < 2; i++) expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)).status).toBe(200)
    expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)).status).toBe(429)
    expect(s.generate).toHaveBeenCalledTimes(2)
    s.tick(24 * 3600_000)
    expect((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, await s.login().then((x) => x.token))).status).toBe(200)
  })
  it('blocks a model reply that names an unretrieved entity or a DM marker', async () => {
    for (const bad of ['See places/valweg for more.', 'This is in the DM-Only section.']) {
      const s = await setup({ model: { generate: async () => bad } }); const { token } = await s.login()
      const r = JSON.parse((await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)).body)
      expect(r.answer).not.toContain(bad)
      expect(s.logs.some((l) => l.outcome.startsWith('blocked:'))).toBe(true)
    }
  })
  it('model failure returns 502 without leaking detail', async () => {
    const s = await setup({ model: { generate: async () => { throw new Error('secret internals') } } }); const { token } = await s.login()
    const r = await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)
    expect(r.status).toBe(502); expect(r.body).not.toContain('internals')
  })
  it('logs questions without passwords or tokens', async () => {
    const s = await setup(); const { token } = await s.login()
    await s.call('POST', '/api/ask', { question: 'Who is Skuli?' }, token)
    const text = JSON.stringify(s.logs)
    expect(text).not.toContain('correct-horse-battery'); expect(text).not.toContain(token!)
    expect(s.logs.find((l) => l.outcome === 'answered')?.matched).toEqual(['npcs/skuli'])
  })
  it('sets an HttpOnly Secure SameSite=Strict cookie', async () => {
    const s = await setup(); const { r } = await s.login()
    expect(r.setCookie?.[0]).toMatch(/HttpOnly; Secure; SameSite=Strict/)
  })
})

describe('player API on the real bundle with the DM corpus unreachable', () => {
  it('answers from the bundle only', async () => {
    const prev = process.env.KARSAC_COLLECTIONS_DIR
    process.env.KARSAC_COLLECTIONS_DIR = '/nonexistent/dm-corpus'
    try {
      const { loadPlayerBundle } = await import('../src/player/playerBundle.js')
      const { resolve } = await import('path')
      const { INDEX_DIR } = await import('../src/paths.js')
      const real = loadPlayerBundle(resolve(INDEX_DIR, 'player'))
      const s = await setup({ loadBundle: async () => real }); const { token } = await s.login()
      const miss = JSON.parse((await s.call('POST', '/api/ask', { question: 'Tell me about the Hiding and the Waking' }, token)).body)
      expect(miss.miss).toBe(true)
      expect(s.generate).toHaveBeenCalledTimes(0)
    } finally { if (prev === undefined) delete process.env.KARSAC_COLLECTIONS_DIR; else process.env.KARSAC_COLLECTIONS_DIR = prev }
  })
})
