import { existsSync, readFileSync } from 'fs'
import { execSync } from 'child_process'

export type LlmMode = 'local' | 'edge'

export interface LlmGenerationSettings {
  temperature?: number
  topP?: number
}

export interface LlmCallOptions {
  model: string
  settings?: LlmGenerationSettings
  mode?: LlmMode
}

const OLLAMA_HOST = process.env.OLLAMA_HOST ?? 'http://localhost:11434'

function wslWindowsHost(): string | null {
  try {
    if (!existsSync('/proc/version')) return null
    const ver = readFileSync('/proc/version', 'utf-8')
    if (!ver.toLowerCase().includes('microsoft')) return null
    const out = execSync('ip route show default 2>/dev/null', { encoding: 'utf-8' })
    const m = out.match(/default via ([\d.]+)/)
    return m ? m[1] : null
  } catch {
    return null
  }
}

export function getLlmMode(): LlmMode {
  return /^edge$/i.test(process.env.KARSAC_LLM_MODE ?? '') ? 'edge' : 'local'
}

export function getEdgeModel(fallback: string): string {
  return process.env.KARSAC_EDGE_MODEL?.trim() || process.env.ANTHROPIC_MODEL?.trim() || fallback
}

function requireEdgeModel(): string {
  const model = process.env.KARSAC_EDGE_MODEL?.trim() || process.env.ANTHROPIC_MODEL?.trim()
  if (!model) throw new Error('Edge LLM mode requires KARSAC_EDGE_MODEL or ANTHROPIC_MODEL.')
  return model
}

function anthropicMessages(messages: Array<{ role: string; content: string }>): {
  system: string
  messages: Array<{ role: 'user' | 'assistant'; content: string }>
} {
  const system = messages
    .filter((message) => message.role === 'system')
    .map((message) => message.content)
    .join('\n\n')
    .trim()
  const mapped = messages
    .filter((message) => message.role !== 'system')
    .map((message) => ({
      role: message.role === 'assistant' ? 'assistant' as const : 'user' as const,
      content: message.content,
    }))
  return {
    system,
    messages: mapped.length ? mapped : [{ role: 'user', content: messages.map((message) => message.content).join('\n\n') }],
  }
}

async function callOllamaModel(
  messages: Array<{ role: string; content: string }>,
  options: LlmCallOptions,
): Promise<string> {
  const ollamaOptions = options.settings?.temperature !== undefined || options.settings?.topP !== undefined
    ? { temperature: options.settings?.temperature ?? 0.4, top_p: options.settings?.topP ?? 0.85 }
    : undefined
  const primaryUrl = `${OLLAMA_HOST}/api/chat`
  const reqInit: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: options.model,
      stream: true,
      messages,
      ...(ollamaOptions ? { options: ollamaOptions } : {}),
    }),
  }

  let response: Response | undefined
  let activeUrl = primaryUrl
  try {
    response = await fetch(primaryUrl, reqInit)
  } catch {
    const winIp = wslWindowsHost()
    if (winIp && OLLAMA_HOST.includes('localhost')) {
      const fallbackUrl = primaryUrl.replace('localhost', winIp)
      process.stderr.write(`  localhost unreachable - retrying via Windows host (${winIp})...\n`)
      try {
        response = await fetch(fallbackUrl, { ...reqInit })
        activeUrl = fallbackUrl
        process.stderr.write(`  Connected. Set OLLAMA_HOST=http://${winIp}:11434 to skip this retry.\n\n`)
      } catch { /* fall through */ }
    }
  }

  if (!response) {
    const winIp = wslWindowsHost()
    throw new Error(`Cannot reach Ollama at ${OLLAMA_HOST}.${winIp ? ` Running in WSL - set OLLAMA_HOST=http://${winIp}:11434` : ''}`)
  }
  if (!response.ok) {
    throw new Error(`Ollama returned HTTP ${response.status} from ${activeUrl}: ${await response.text()}`)
  }

  const reader = response.body!.getReader()
  const decoder = new TextDecoder()
  let chunk = ''
  let fullText = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    chunk += decoder.decode(value, { stream: true })
    const lines = chunk.split('\n')
    chunk = lines.pop() ?? ''
    for (const line of lines) {
      if (!line.trim()) continue
      try {
        const parsed = JSON.parse(line) as { message?: { content?: string } }
        if (parsed.message?.content) fullText += parsed.message.content
      } catch {
        // Ignore partial stream fragments.
      }
    }
  }
  if (chunk.trim()) {
    try {
      const parsed = JSON.parse(chunk) as { message?: { content?: string } }
      if (parsed.message?.content) fullText += parsed.message.content
    } catch {
      // Ignore any final partial fragment that never completed to JSON.
    }
  }
  return fullText
}

async function callAnthropicModel(
  messages: Array<{ role: string; content: string }>,
  options: LlmCallOptions,
): Promise<string> {
  const apiKey = process.env.KARSAC_EDGE_API_KEY?.trim() || process.env.ANTHROPIC_API_KEY?.trim()
  if (!apiKey) throw new Error('Edge LLM mode requires KARSAC_EDGE_API_KEY or ANTHROPIC_API_KEY.')

  const mapped = anthropicMessages(messages)
  const settings: Record<string, number> = {}
  if (options.settings?.temperature !== undefined) {
    settings.temperature = options.settings.temperature
  } else if (options.settings?.topP !== undefined) {
    settings.top_p = options.settings.topP
  }
  const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
      body: JSON.stringify({
      model: requireEdgeModel(),
      max_tokens: Number.parseInt(process.env.KARSAC_EDGE_MAX_TOKENS ?? '8192', 10),
      ...(Object.keys(settings).length ? settings : {}),
      ...(mapped.system ? { system: mapped.system } : {}),
      messages: mapped.messages,
    }),
  })
  if (!response.ok) throw new Error(`Anthropic edge LLM returned HTTP ${response.status}: ${await response.text()}`)

  const payload = await response.json() as { content?: Array<{ type: string; text?: string }> }
  return payload.content?.map((part) => part.type === 'text' ? part.text ?? '' : '').join('').trim() ?? ''
}

export async function callLlmModel(
  messages: Array<{ role: string; content: string }>,
  options: LlmCallOptions,
): Promise<string> {
  const mode = options.mode ?? getLlmMode()
  return mode === 'edge' ? callAnthropicModel(messages, options) : callOllamaModel(messages, options)
}
