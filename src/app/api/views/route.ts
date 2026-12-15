import { NextRequest, NextResponse } from 'next/server'
import { BOT_PATTERN, getClientIp } from '@/lib/client'
import { hashValue, rateCheck, read, today, update } from '@/lib/store'

export const dynamic = 'force-dynamic'
const noStore = { 'Cache-Control': 'no-store' }

// Count a page view. Skips bots, stores only a salted daily hash of the visitor, never the IP.
export async function POST(request: NextRequest) {
  const ua = request.headers.get('user-agent') ?? ''
  if (!ua || BOT_PATTERN.test(ua)) return NextResponse.json({ counted: false }, { headers: noStore })

  const body = (await request.json().catch(() => ({}))) as { path?: unknown; referrer?: unknown }
  const path = typeof body.path === 'string' ? body.path.split(/[?#]/)[0].slice(0, 120) : ''
  if (!path.startsWith('/') || path.startsWith('/api') || path.startsWith('/stats')) {
    return NextResponse.json({ counted: false }, { headers: noStore })
  }

  let ref = 'direct'
  if (typeof body.referrer === 'string' && body.referrer) {
    try {
      const host = new URL(body.referrer).hostname.replace(/^www\./, '')
      if (host.endsWith('vishwanathkarka.com') || host === request.nextUrl.hostname.replace(/^www\./, '')) ref = 'internal'
      else if (host) ref = host.slice(0, 60)
    } catch {
      /* ignore bad referrer */
    }
  }

  const ip = getClientIp(request)
  const counted = await update((state) => {
    // At most 60 counted views an hour per visitor, so the numbers cannot be inflated by a script.
    if (!rateCheck(state, 'view', hashValue(state.salt, ip), [{ windowMs: 3_600_000, max: 60 }]).ok) return false
    const day = today()
    const entry = (state.views[day] ??= { views: 0, uniques: [], pages: {}, refs: {} })
    const visitor = hashValue(state.salt, day, ip, ua)
    entry.views += 1
    if (!entry.uniques.includes(visitor)) entry.uniques.push(visitor)
    entry.pages[path] = (entry.pages[path] ?? 0) + 1
    entry.refs[ref] = (entry.refs[ref] ?? 0) + 1
    return true
  })
  return NextResponse.json({ counted }, { headers: noStore })
}

// Public: only the all-time total. Detailed stats live on the private /stats page.
export async function GET() {
  const state = await read()
  const days = Object.values(state.views)
  return NextResponse.json({ totalViews: days.reduce((sum, d) => sum + d.views, 0) }, { headers: noStore })
}
