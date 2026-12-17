import type { ModelClient, ModelRequest } from './types.js';

/** Local development: Ollama chat endpoint. */
export class OllamaModel implements ModelClient {
  constructor(private baseUrl: string, private model: string) {}
  async generate(r: ModelRequest): Promise<string> {
    const res = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model: this.model, stream: false, options: { num_predict: r.maxTokens, temperature: 0.2 },
        messages: [{ role: 'system', content: r.system }, { role: 'user', content: r.user }] }),
    });
    if (!res.ok) throw new Error(`ollama ${res.status}`);
    return String(((await res.json()) as any).message?.content ?? '');
  }
}

/**
 * Bedrock Converse. System text goes in the separate `system` field (not a system-role message).
 * The model id is REQUIRED config: Bedrock ids/inference-profile prefixes differ from API model names.
 * The SDK is provided by the Lambda Node runtime; it is imported lazily so local code never needs it.
 */
export class BedrockModel implements ModelClient {
  private client: any; private Cmd: any;
  constructor(private modelId: string, private region: string) {
    if (!modelId) throw new Error('BEDROCK_MODEL_ID is required');
  }
  async generate(r: ModelRequest): Promise<string> {
    if (!this.client) {
      const spec = '@aws-sdk/client-bedrock-runtime';
      const m: any = await import(spec);
      this.client = new m.BedrockRuntimeClient({ region: this.region });
      this.Cmd = m.ConverseCommand;
    }
    const out = await this.client.send(new this.Cmd({
      modelId: this.modelId,
      system: [{ text: r.system }],
      messages: [{ role: 'user', content: [{ text: r.user }] }],
      inferenceConfig: { maxTokens: r.maxTokens },
    }));
    return (out.output?.message?.content ?? []).map((c: any) => c.text ?? '').join('');
  }
}
