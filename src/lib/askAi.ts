// Free Cloudflare Workers AI call. Text in, text out: no tools, no server access.
const MODEL = '@cf/meta/llama-3.1-8b-instruct'
// Overridable only so the limits and fallback can be tested against a fake server.
const BASE = process.env.CF_AI_BASE_URL || 'https://api.cloudflare.com/client/v4'

export interface ChatMessage { role: 'system' | 'user' | 'assistant'; content: string }

export const aiConfigured = () => Boolean(process.env.CF_ACCOUNT_ID && process.env.CF_AI_API_TOKEN)

export async function askWorkersAI(messages: ChatMessage[]): Promise<string | null> {
  const account = process.env.CF_ACCOUNT_ID
  const token = process.env.CF_AI_API_TOKEN
  if (!account || !token) return null
  try {
    const response = await fetch(`${BASE}/accounts/${account}/ai/run/${MODEL}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, max_tokens: 220, temperature: 0.2 }),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) {
      console.error('Workers AI request failed with status', response.status)
      return null
    }
    const data = (await response.json()) as { result?: { response?: unknown } }
    const text = typeof data.result?.response === 'string' ? data.result.response.trim() : ''
    return text ? text.slice(0, 1200) : null
  } catch {
    console.error('Workers AI request failed')
    return null
  }
}
