'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'

type Turn = { role: 'user' | 'assistant'; content: string }

const SUGGESTIONS = ['Is he available to join?', 'What has he built with AI?', 'What is his tech stack?']

export default function AskAboutMe() {
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [turns, busy, open])

  async function send(question: string) {
    const q = question.trim()
    if (!q || busy) return
    const history = turns.slice(-4)
    setTurns((t) => [...t, { role: 'user', content: q }])
    setText('')
    setBusy(true)
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, history }) })
      const data = (await res.json().catch(() => ({}))) as { answer?: string; message?: string }
      setTurns((t) => [...t, { role: 'assistant', content: data.answer || data.message || 'Something went wrong. Please try again.' }])
    } catch {
      setTurns((t) => [...t, { role: 'assistant', content: 'Could not reach the server. Please try again.' }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed left-4 bottom-4 z-50" style={{ fontFamily: 'var(--font-body), system-ui, sans-serif' }}>
      {open && (
        <section aria-label="Ask about Vishwanath" className="mb-3 w-[min(92vw,360px)] rounded-2xl border border-white/10 bg-[#0d0d0d]/95 text-neutral-200 shadow-2xl backdrop-blur">
          <header className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div><strong className="text-sm text-white">Ask about Vishwanath</strong><p className="text-xs text-neutral-500">Answers come from his public profile only.</p></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 text-neutral-400 hover:text-white"><X size={18} /></button>
          </header>
          <div className="max-h-[48vh] overflow-y-auto px-4 py-3 space-y-3 text-sm" aria-live="polite">
            {!turns.length && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-neutral-300 hover:bg-white/5">{s}</button>)}
              </div>
            )}
            {turns.map((t, i) => (
              <p key={i} className={t.role === 'user' ? 'ml-8 rounded-xl bg-[#60d394]/15 px-3 py-2 text-white' : 'mr-8 rounded-xl bg-white/5 px-3 py-2'}>{t.content}</p>
            ))}
            {busy && <p className="mr-8 rounded-xl bg-white/5 px-3 py-2 text-neutral-500">Thinking…</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text) }} className="flex gap-2 border-t border-white/10 p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Ask a question…" aria-label="Your question" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-[#60d394]" />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send" className="rounded-lg bg-[#60d394] px-3 text-black disabled:opacity-40"><Send size={16} /></button>
          </form>
        </section>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0d0d0d]/90 px-4 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur hover:bg-[#161616]">
        <MessageCircle size={16} aria-hidden="true" /> Ask about me
      </button>
    </div>
  )
}
