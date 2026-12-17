/**
 * Local run of the player API against the on-disk player bundle, a file users store and Ollama.
 *   npm run karsac:player-api -- [port]
 * Env: OLLAMA_URL (default http://172.25.192.1:11434), OLLAMA_MODEL, PLAYER_USERS_FILE, PLAYER_SIGNING_KEY.
 * Cookies are served with Secure; use a browser on localhost (treated as secure) or curl -k.
 */
import { createServer } from 'http';
import { resolve } from 'path';
import { INDEX_DIR } from '../paths.js';
import { loadPlayerBundle } from '../player/playerBundle.js';
import { handleRequest } from '../player/api/handler.js';
import { OllamaModel } from '../player/api/model.js';
import { FileUsersStore } from '../player/api/stores.js';
import { DEFAULT_CONFIG, type Deps } from '../player/api/types.js';

const port = Number(process.argv[2] ?? 3220);
const bundleDir = resolve(INDEX_DIR, 'player');
const deps: Deps = {
  now: () => Date.now(),
  secret: process.env.PLAYER_SIGNING_KEY ?? 'dev-only-signing-key-change-me',
  config: DEFAULT_CONFIG,
  users: new FileUsersStore(resolve(process.env.PLAYER_USERS_FILE ?? resolve(INDEX_DIR, 'player/users.local.json'))),
  loadBundle: async () => loadPlayerBundle(bundleDir),
  model: new OllamaModel(process.env.OLLAMA_URL ?? 'http://172.25.192.1:11434', process.env.OLLAMA_MODEL ?? 'llama3.1:8b'),
  killSwitch: async () => false,
  log: (e) => console.log(JSON.stringify(e)),
};

createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  const cookies: Record<string, string> = {};
  for (const part of String(req.headers.cookie ?? '').split(';')) { const i = part.indexOf('='); if (i > 0) cookies[part.slice(0, i).trim()] = part.slice(i + 1).trim(); }
  const r = await handleRequest({ method: req.method ?? 'GET', path: (req.url ?? '/').split('?')[0], headers: req.headers as any, cookies, body: Buffer.concat(chunks).toString('utf-8') }, deps);
  const h: Record<string, string | string[]> = { ...r.headers };
  if (r.setCookie?.length) h['set-cookie'] = r.setCookie;
  res.writeHead(r.status, h); res.end(r.body);
}).listen(port, '127.0.0.1', () => console.log(`player API on http://127.0.0.1:${port} (bundle ${bundleDir})`));
