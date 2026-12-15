import { promises as fs } from 'fs'
import path from 'path'
import crypto from 'crypto'

// Small JSON file store for view analytics and rate limits. No database, no paid service.
// Lives outside the repo so deploys never wipe it. Only hashed values are stored, never raw IPs.
const DIR = process.env.DATA_DIR || path.join(process.cwd(), '..', 'portfolio-data')
const FILE = path.join(DIR, 'state.json')

export interface DayViews {
  views: number
  uniques: string[]
  pages: Record<string, number>
  refs: Record<string, number>
}

export interface State {
  salt: string
  views: Record<string, DayViews>
  chatGlobal: Record<string, number>
  rate: Record<string, number[]>
}

let cache: State | null = null
let queue: Promise<unknown> = Promise.resolve()

const fresh = (): State => ({ salt: process.env.ANALYTICS_SALT || crypto.randomBytes(24).toString('hex'), views: {}, chatGlobal: {}, rate: {} })

async function load(): Promise<State> {
  if (cache) return cache
  await fs.mkdir(DIR, { recursive: true })
  try {
    cache = { ...fresh(), ...(JSON.parse(await fs.readFile(FILE, 'utf8')) as Partial<State>) }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      await fs.rename(FILE, `${FILE}.corrupt-${Date.now()}`).catch(() => undefined)
    }
    cache = fresh()
  }
  return cache
}

async function save(state: State) {
  const tmp = `${FILE}.tmp`
  await fs.writeFile(tmp, JSON.stringify(state), { mode: 0o600 })
  await fs.rename(tmp, FILE)
}

// Serialises every change so concurrent requests cannot overwrite each other.
export function update<T>(fn: (state: State) => T): Promise<T> {
  const run = queue.then(async () => {
    const state = await load()
    const result = fn(state)
    await save(state)
    return result
  })
  queue = run.catch(() => undefined)
  return run
}

export async function read(): Promise<State> {
  await queue
  return load()
}

export const today = () => new Date().toISOString().slice(0, 10)

export const hashValue = (salt: string, ...parts: string[]) =>
  crypto.createHash('sha256').update([salt, ...parts].join('|')).digest('hex').slice(0, 16)

export interface Rule { windowMs: number; max: number }

// Sliding-window limit. Records the hit only when it is allowed.
export function rateCheck(state: State, bucket: string, key: string, rules: Rule[]): { ok: boolean; retryAfterSec: number } {
  const now = Date.now()
  const id = `${bucket}:${key}`
  const longest = Math.max(...rules.map((r) => r.windowMs))
  const hits = (state.rate[id] ?? []).filter((t) => now - t < longest)
  for (const rule of rules) {
    const inWindow = hits.filter((t) => now - t < rule.windowMs)
    if (inWindow.length >= rule.max) {
      state.rate[id] = hits
      return { ok: false, retryAfterSec: Math.ceil((inWindow[0] + rule.windowMs - now) / 1000) }
    }
  }
  state.rate[id] = [...hits, now]
  // Drop idle keys so the file stays small.
  for (const k of Object.keys(state.rate)) {
    const arr = state.rate[k]
    if (!arr.length || now - arr[arr.length - 1] > 86_400_000) delete state.rate[k]
  }
  return { ok: true, retryAfterSec: 0 }
}
