import type { SceneIndex } from '../playerScenes.js';
import type { PlayerBundle } from '../playerBundle.js';

export interface UserRec {
  /** scrypt salt/hash of the player's chosen password (unset until first login). */
  salt?: string;
  hash?: string;
  /** one-time invite code, DM-issued; cleared when the password is set. */
  inviteSalt?: string;
  inviteHash?: string;
  /** 'dm' gets a higher daily cap and is reported by /api/me. Content is still the player bundle only. */
  role?: 'dm';
  failed: number;
  lockedUntil: number;
  usageDay: string;
  usageCount: number;
}
export interface UsersDoc { users: Record<string, UserRec> }

export interface UsersStore {
  get(): Promise<{ doc: UsersDoc; etag: string }>;
  /** Conditional write. Returns false when etag no longer matches (caller retries). */
  put(doc: UsersDoc, etag: string): Promise<boolean>;
}

export interface ModelRequest { system: string; user: string; maxTokens: number }
export interface ModelClient { generate(req: ModelRequest): Promise<string> }

export interface LogEntry {
  t: string; user: string | null; route: string; outcome: string;
  q?: string; matched?: string[]; scenes?: string[]; ms?: number; err?: string;
}

export interface ApiConfig {
  maxQuestionChars: number;
  maxTokens: number;
  dailyCap: number;
  dmDailyCap: number;
  lockoutAfter: number;
  lockoutMs: number;
  sessionTtlMs: number;
  minPasswordChars: number;
  cookieName: string;
}
export const DEFAULT_CONFIG: ApiConfig = {
  maxQuestionChars: 500, maxTokens: 1500, dailyCap: 40, dmDailyCap: 400,
  lockoutAfter: 5, lockoutMs: 15 * 60_000, sessionTtlMs: 12 * 3600_000,
  minPasswordChars: 10, cookieName: 'karsac_session',
};

export interface Deps {
  now(): number;
  secret: string;
  config: ApiConfig;
  users: UsersStore;
  loadBundle(): Promise<PlayerBundle>;
  /** Session write-up scenes (public text). Optional: absent or failing means entity pages only. */
  loadScenes?(): Promise<SceneIndex | null>;
  model: ModelClient;
  killSwitch(): Promise<boolean>;
  log(e: LogEntry): void;
}

export interface ApiRequest { method: string; path: string; headers: Record<string, string>; cookies: Record<string, string>; body: string }
export interface ApiResponse { status: number; headers: Record<string, string>; setCookie?: string[]; body: string }
