import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'crypto';
import type { ApiConfig, UserRec, UsersDoc, UsersStore } from './types.js';

function kdf(secret: string, salt: string): Promise<Buffer> {
  return new Promise((res, rej) => scrypt(secret, Buffer.from(salt, 'hex'), 32, (e, k) => (e ? rej(e) : res(k))));
}
export async function hashSecret(secret: string): Promise<{ salt: string; hash: string }> {
  const salt = randomBytes(16).toString('hex');
  return { salt, hash: (await kdf(secret, salt)).toString('hex') };
}
export async function verifySecret(secret: string, salt: string, hash: string): Promise<boolean> {
  const a = await kdf(secret, salt);
  const b = Buffer.from(hash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}
const DUMMY = { salt: '00'.repeat(16), hash: '11'.repeat(32) };
/** Burn comparable time for unknown users so name existence is not observable. */
export async function dummyVerify(secret: string): Promise<void> { await verifySecret(secret, DUMMY.salt, DUMMY.hash); }

const b64 = (s: string) => Buffer.from(s).toString('base64url');
export function signToken(name: string, exp: number, key: string): string {
  const body = b64(JSON.stringify({ n: name, exp }));
  return `${body}.${createHmac('sha256', key).update(body).digest('base64url')}`;
}
export function verifyToken(token: string | undefined, key: string, now: number): string | null {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const want = createHmac('sha256', key).update(body).digest();
  const got = Buffer.from(sig, 'base64url');
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8'));
    return typeof p.n === 'string' && typeof p.exp === 'number' && p.exp > now ? p.n : null;
  } catch { return null; }
}

export function sessionCookie(token: string, cfg: ApiConfig): string {
  return `${cfg.cookieName}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=${Math.floor(cfg.sessionTtlMs / 1000)}`;
}
export function clearCookie(cfg: ApiConfig): string {
  return `${cfg.cookieName}=; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=0`;
}

/** Read-modify-write with optimistic concurrency; mutate returns false to skip the write. */
export async function updateUsers<T>(store: UsersStore, mutate: (doc: UsersDoc) => Promise<{ result: T; write: boolean }> | { result: T; write: boolean }): Promise<T> {
  for (let i = 0; i < 5; i++) {
    const { doc, etag } = await store.get();
    const copy: UsersDoc = JSON.parse(JSON.stringify(doc));
    const { result, write } = await mutate(copy);
    if (!write) return result;
    if (await store.put(copy, etag)) return result;
  }
  throw new Error('users store contention');
}

export function newUser(): UserRec { return { failed: 0, lockedUntil: 0, usageDay: '', usageCount: 0 }; }
