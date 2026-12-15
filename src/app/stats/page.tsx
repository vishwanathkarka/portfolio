import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import crypto from 'crypto'
import { read } from '@/lib/store'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Stats', robots: { index: false, follow: false } }

const sameSecret = (given: string, expected: string) => {
  const a = crypto.createHash('sha256').update(given).digest()
  const b = crypto.createHash('sha256').update(expected).digest()
  return crypto.timingSafeEqual(a, b)
}

const top = (counts: Record<string, number>, limit = 10) =>
  Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit)

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ key?: string | string[] }> }) {
  const secret = process.env.STATS_TOKEN
  const { key } = await searchParams
  // Looks like any missing page unless the secret matches (or is not configured).
  if (!secret || typeof key !== 'string' || !sameSecret(key, secret)) notFound()

  const state = await read()
  const days = Object.keys(state.views).sort().reverse()
  const total = days.reduce((sum, d) => sum + state.views[d].views, 0)
  const last30 = days.slice(0, 30)
  const pages: Record<string, number> = {}
  const refs: Record<string, number> = {}
  for (const d of last30) {
    for (const [p, n] of Object.entries(state.views[d].pages)) pages[p] = (pages[p] ?? 0) + n
    for (const [r, n] of Object.entries(state.views[d].refs)) refs[r] = (refs[r] ?? 0) + n
  }
  const chatToday = Object.values(state.chatGlobal)[0] ?? 0
  const cell = 'px-3 py-2 border-b border-neutral-800'

  return (
    <main className="min-h-screen bg-black text-neutral-200 p-6 sm:p-10 max-w-3xl mx-auto" style={{ fontFamily: 'var(--font-body), system-ui, sans-serif' }}>
      <h1 className="text-2xl font-semibold text-white mb-1">Site stats</h1>
      <p className="text-neutral-500 mb-8">Page views and unique visitors (salted daily hash, bots skipped). Days are UTC.</p>

      <p className="mb-8"><strong className="text-white text-3xl">{total.toLocaleString()}</strong> total views · AI answers used today: {chatToday} of 150</p>

      <h2 className="text-lg text-white mb-2">Last 14 days</h2>
      <table className="w-full text-sm mb-10"><thead><tr className="text-neutral-500 text-left"><th className={cell}>Day</th><th className={cell}>Views</th><th className={cell}>Unique visitors</th></tr></thead>
        <tbody>{days.slice(0, 14).map((d) => <tr key={d}><td className={cell}>{d}</td><td className={cell}>{state.views[d].views}</td><td className={cell}>{state.views[d].uniques.length}</td></tr>)}
          {!days.length && <tr><td className={cell} colSpan={3}>No views yet.</td></tr>}</tbody></table>

      <h2 className="text-lg text-white mb-2">Top pages (30 days)</h2>
      <table className="w-full text-sm mb-10"><tbody>{top(pages).map(([p, n]) => <tr key={p}><td className={cell}>{p}</td><td className={cell}>{n}</td></tr>)}</tbody></table>

      <h2 className="text-lg text-white mb-2">Where visitors came from (30 days)</h2>
      <table className="w-full text-sm"><tbody>{top(refs).map(([r, n]) => <tr key={r}><td className={cell}>{r}</td><td className={cell}>{n}</td></tr>)}</tbody></table>
    </main>
  )
}
