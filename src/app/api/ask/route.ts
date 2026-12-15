import { NextRequest, NextResponse } from 'next/server'
import { profile } from '@/data/profile'
import { SYSTEM_PROMPT, faqAnswer } from '@/lib/aboutMe'
import { askWorkersAI, aiConfigured, type ChatMessage } from '@/lib/askAi'
import { getClientIp } from '@/lib/client'
import { hashValue, rateCheck, today, update } from '@/lib/store'

export const dynamic = 'force-dynamic'

const MAX_QUESTION = 500
const MAX_HISTORY = 4
// Worst case is about 60 Neurons per question on the 8B model: 150 a day stays under the 10,000 free Neurons.
const GLOBAL_AI_PER_DAY = 150
const noStore = { 'Cache-Control': 'no-store' }

const clean = (value: unknown) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '')

export async function POST(request: NextRequest) {
  let body: { question?: unknown; history?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'bad_request', message: 'Invalid request.' }, { status: 400, headers: noStore })
  }

  const question = clean(body.question)
  if (!question) return NextResponse.json({ error: 'empty', message: 'Ask a question about Vishwanath.' }, { status: 400, headers: noStore })
  if (question.length > MAX_QUESTION) {
    return NextResponse.json({ error: 'too_long', message: `Please keep questions under ${MAX_QUESTION} characters.` }, { status: 400, headers: noStore })
  }

  const history: ChatMessage[] = (Array.isArray(body.history) ? body.history : [])
    .slice(-MAX_HISTORY)
    .map((item: { role?: unknown; content?: unknown }) => ({ role: item?.role === 'assistant' ? 'assistant' : 'user', content: clean(item?.content).slice(0, 600) }) as ChatMessage)
    .filter((item: ChatMessage) => item.content)

  const ip = getClientIp(request)
  const useAi = aiConfigured()

  const decision = await update((state) => {
    const key = hashValue(state.salt, ip)
    const limit = rateCheck(state, 'ask', key, [
      { windowMs: 3_600_000, max: 10 },
      { windowMs: 86_400_000, max: 30 },
    ])
    if (!limit.ok) return { limited: true as const, retryAfterSec: limit.retryAfterSec, ai: false }
    const day = today()
    const used = state.chatGlobal[day] ?? 0
    const ai = useAi && used < GLOBAL_AI_PER_DAY
    if (ai) state.chatGlobal[day] = used + 1
    for (const d of Object.keys(state.chatGlobal)) if (d !== day) delete state.chatGlobal[d]
    return { limited: false as const, retryAfterSec: 0, ai }
  })

  if (decision.limited) {
    const minutes = Math.max(1, Math.ceil(decision.retryAfterSec / 60))
    return NextResponse.json(
      { error: 'rate_limited', message: `You have reached the question limit for now. Please try again in about ${minutes} minute${minutes === 1 ? '' : 's'}, or email ${profile.email}.` },
      { status: 429, headers: { ...noStore, 'Retry-After': String(decision.retryAfterSec) } },
    )
  }

  if (decision.ai) {
    const messages: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history,
      { role: 'user', content: `Question about ${profile.shortName}: ${question}` },
    ]
    const answer = await askWorkersAI(messages)
    if (answer) return NextResponse.json({ answer, source: 'ai' }, { headers: noStore })
  }

  return NextResponse.json({ answer: faqAnswer(question), source: 'faq' }, { headers: noStore })
}
