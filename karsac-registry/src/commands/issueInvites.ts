/**
 * DM tool: create/refresh one-time invite codes for players, written (hashed) to a users file.
 *   npm run karsac:player-invite -- <users.json> name1 name2 dm:dungeonmaster ...
 * A `dm:` prefix gives that account the DM role (higher daily cap; still sees only the player bundle in the cloud app).
 * Prints each plaintext code ONCE. Share it with that player privately; it is cleared on first login.
 * Re-running for a name that already set a password does nothing unless --reset is given.
 */
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { randomBytes } from 'crypto';
import { hashSecret, newUser } from '../player/api/auth.js';
import type { UsersDoc } from '../player/api/types.js';

const args = process.argv.slice(2);
const reset = args.includes('--reset');
const [file, ...names] = args.filter((a) => a !== '--reset');
if (!file || names.length === 0) { console.error('usage: player-invite <users.json> [--reset] name...'); process.exit(1); }
const doc: UsersDoc = existsSync(file) ? JSON.parse(readFileSync(file, 'utf-8')) : { users: {} };
for (const raw of names) {
  const isDm = raw.startsWith('dm:');
  const name = raw.replace(/^dm:/, '').trim().toLowerCase();
  const u = doc.users[name] ?? newUser();
  if (u.hash && !reset) { console.log(`${name}: already has a password (use --reset to re-invite)`); continue; }
  const code = randomBytes(6).toString('base64url');
  const h = await hashSecret(code);
  doc.users[name] = { ...newUser(), ...(isDm || u.role === 'dm' ? { role: 'dm' as const } : {}), inviteSalt: h.salt, inviteHash: h.hash };
  console.log(`${name}: invite code ${code}`);
}
writeFileSync(file, JSON.stringify(doc, null, 2) + '\n');
