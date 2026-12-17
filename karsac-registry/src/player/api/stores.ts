import { existsSync, readFileSync, renameSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import type { UsersDoc, UsersStore } from './types.js';

const tag = (s: string) => createHash('sha1').update(s).digest('hex');

/** Local file users store (dev + tests). Conditional write by content tag. */
export class FileUsersStore implements UsersStore {
  constructor(private path: string) {}
  private read(): string { return existsSync(this.path) ? readFileSync(this.path, 'utf-8') : '{"users":{}}'; }
  async get() { const raw = this.read(); return { doc: JSON.parse(raw) as UsersDoc, etag: tag(raw) }; }
  async put(doc: UsersDoc, etag: string) {
    if (tag(this.read()) !== etag) return false;
    const tmp = `${this.path}.tmp`;
    writeFileSync(tmp, JSON.stringify(doc, null, 2)); renameSync(tmp, this.path);
    return true;
  }
}

export class MemoryUsersStore implements UsersStore {
  private raw: string;
  constructor(doc: UsersDoc = { users: {} }) { this.raw = JSON.stringify(doc); }
  async get() { return { doc: JSON.parse(this.raw) as UsersDoc, etag: tag(this.raw) }; }
  async put(doc: UsersDoc, etag: string) {
    if (tag(this.raw) !== etag) return false;
    this.raw = JSON.stringify(doc); return true;
  }
}

/** S3 users object with If-Match conditional writes. SDK comes from the Lambda runtime. */
export class S3UsersStore implements UsersStore {
  private s3: any; private m: any;
  constructor(private bucket: string, private key: string, private region: string) {}
  private async init() {
    if (this.s3) return;
    const spec = '@aws-sdk/client-s3';
    this.m = await import(spec); this.s3 = new this.m.S3Client({ region: this.region });
  }
  async get() {
    await this.init();
    try {
      const o = await this.s3.send(new this.m.GetObjectCommand({ Bucket: this.bucket, Key: this.key }));
      return { doc: JSON.parse(await o.Body.transformToString()) as UsersDoc, etag: String(o.ETag) };
    } catch (e: any) {
      if (e?.name === 'NoSuchKey') return { doc: { users: {} }, etag: '' };
      throw e;
    }
  }
  async put(doc: UsersDoc, etag: string) {
    await this.init();
    try {
      await this.s3.send(new this.m.PutObjectCommand({ Bucket: this.bucket, Key: this.key, Body: JSON.stringify(doc), ContentType: 'application/json',
        ...(etag ? { IfMatch: etag } : { IfNoneMatch: '*' }) }));
      return true;
    } catch (e: any) {
      if (e?.name === 'PreconditionFailed' || e?.$metadata?.httpStatusCode === 412 || e?.$metadata?.httpStatusCode === 409) return false;
      throw e;
    }
  }
}
