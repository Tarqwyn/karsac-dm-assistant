/**
 * AWS entry point (HTTP API v2 / Lambda Function URL payload). Thin: all logic is in handler.ts.
 * Required env: CORPUS_BUCKET, BUNDLE_KEY, USERS_KEY, SIGNING_KEY_PARAM, KILL_SWITCH_PARAM, BEDROCK_MODEL_ID.
 * Optional: AWS_REGION (set by the runtime). The AWS SDK is provided by the Node Lambda runtime.
 */
import type { PlayerBundle } from '../playerBundle.js';
import type { SceneIndex } from '../playerScenes.js';
import { handleRequest } from './handler.js';
import { BedrockModel } from './model.js';
import { S3UsersStore } from './stores.js';
import { DEFAULT_CONFIG, type Deps } from './types.js';

const env = (k: string): string => { const v = process.env[k]; if (!v) throw new Error(`missing env ${k}`); return v; };
const load = async (spec: string): Promise<any> => import(spec);

let deps: Deps | undefined;
let secretCache: string | undefined;
let killCache: { v: boolean; at: number } | undefined;
let bundleCache: { etag: string; bundle: PlayerBundle; checked: number } | undefined;

let scenesCache: { etag: string; idx: SceneIndex; checked: number } | undefined;

async function ssm(name: string): Promise<string> {
  const m = await load('@aws-sdk/client-ssm');
  const c = new m.SSMClient({});
  const r = await c.send(new m.GetParameterCommand({ Name: name, WithDecryption: true }));
  return String(r.Parameter?.Value ?? '');
}

async function loadBundle(): Promise<PlayerBundle> {
  const now = Date.now();
  if (bundleCache && now - bundleCache.checked < 60_000) return bundleCache.bundle;
  const m = await load('@aws-sdk/client-s3');
  const s3 = new m.S3Client({});
  try {
    const o = await s3.send(new m.GetObjectCommand({ Bucket: env('CORPUS_BUCKET'), Key: env('BUNDLE_KEY'), IfNoneMatch: bundleCache?.etag }));
    const bundle = JSON.parse(await o.Body.transformToString()) as PlayerBundle;
    bundleCache = { etag: String(o.ETag), bundle, checked: now };
    return bundle;
  } catch (e: any) {
    if (bundleCache && (e?.name === 'NotModified' || e?.$metadata?.httpStatusCode === 304)) { bundleCache.checked = now; return bundleCache.bundle; }
    throw e;
  }
}

async function loadScenes(): Promise<SceneIndex | null> {
  const now = Date.now();
  if (scenesCache && now - scenesCache.checked < 60_000) return scenesCache.idx;
  const m = await load('@aws-sdk/client-s3');
  const s3 = new m.S3Client({});
  try {
    const o = await s3.send(new m.GetObjectCommand({ Bucket: env('CORPUS_BUCKET'), Key: process.env.SCENES_KEY ?? 'player/player-scenes.json', IfNoneMatch: scenesCache?.etag }));
    const idx = JSON.parse(await o.Body.transformToString()) as SceneIndex;
    scenesCache = { etag: String(o.ETag), idx, checked: now };
    return idx;
  } catch (e: any) {
    if (scenesCache && (e?.name === 'NotModified' || e?.$metadata?.httpStatusCode === 304)) { scenesCache.checked = now; return scenesCache.idx; }
    if (e?.name === 'NoSuchKey') return null;
    throw e;
  }
}

async function getDeps(): Promise<Deps> {
  if (deps) return deps;
  secretCache ??= await ssm(env('SIGNING_KEY_PARAM'));
  deps = {
    now: () => Date.now(), secret: secretCache, config: DEFAULT_CONFIG,
    users: new S3UsersStore(env('CORPUS_BUCKET'), env('USERS_KEY'), process.env.AWS_REGION ?? 'us-east-1'),
    loadBundle,
    loadScenes,
    model: new BedrockModel(env('BEDROCK_MODEL_ID'), process.env.AWS_REGION ?? 'us-east-1'),
    // Fail closed: if the switch cannot be read, the assistant is off.
    killSwitch: async () => {
      if (killCache && Date.now() - killCache.at < 15_000) return killCache.v;
      let v = true;
      try { v = (await ssm(env('KILL_SWITCH_PARAM'))).trim().toLowerCase() === 'on'; } catch { v = true; }
      killCache = { v, at: Date.now() }; return v;
    },
    log: (e) => console.log(JSON.stringify(e)),
  };
  return deps;
}

export async function handler(event: any) {
  const headers: Record<string, string> = {};
  for (const [k, v] of Object.entries(event.headers ?? {})) headers[k.toLowerCase()] = String(v);
  const cookies: Record<string, string> = {};
  for (const c of (event.cookies ?? []) as string[]) { const i = c.indexOf('='); if (i > 0) cookies[c.slice(0, i).trim()] = c.slice(i + 1).trim(); }
  const body = event.isBase64Encoded ? Buffer.from(event.body ?? '', 'base64').toString('utf-8') : event.body ?? '';
  const res = await handleRequest({ method: event.requestContext?.http?.method ?? 'GET', path: event.rawPath ?? '/', headers, cookies, body }, await getDeps());
  return { statusCode: res.status, headers: res.headers, cookies: res.setCookie, body: res.body };
}
