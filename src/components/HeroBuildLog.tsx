'use client'

import { useEffect, useRef, useState } from 'react'

// Every line below comes from the experience data on the home page.
const entries = [
  {
    id: 'tv2z',
    tab: 'TV2Z',
    kind: 'OTT streaming',
    problem: 'Viewers had to download whole programme-guide files just to see a few channels.',
    call: 'Built an API that returns only the requested channels and time window.',
    result: 'Less data per viewer, and connection reuse fixed ~200 ms of overhead per request.',
    metric: '200 ms',
    metricLabel: 'request overhead removed by reusing connections',
  },
  {
    id: 'brochill',
    tab: 'BroChill',
    kind: 'Social app, 10M+ downloads',
    problem: 'Google Play Billing was the only way for users to pay.',
    call: 'Built Razorpay billing alongside it and the full subscription flow.',
    result: 'Users now choose how they pay, on an app with 10M+ downloads.',
    metric: '10M+',
    metricLabel: 'downloads on the app whose backend I built',
  },
  {
    id: 'tellow',
    tab: 'Tellow AI',
    kind: 'AI SaaS',
    problem: 'Each new AI model needed custom work before users could try it.',
    call: 'Built reusable backend and frontend components for model integration.',
    result: 'Onboarding a new model takes half the time.',
    metric: '50%',
    metricLabel: 'less time to onboard an AI model',
  },
]

const CYCLE_MS = 6000

export default function HeroBuildLog({ paused: motionOff = false }: { paused?: boolean }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced.current) setAuto(false)
  }, [])

  useEffect(() => {
    if (!auto || paused || motionOff) return
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % entries.length), CYCLE_MS)
    return () => window.clearTimeout(timer)
  }, [active, auto, paused, motionOff])

  const entry = entries[active]
  const running = auto && !paused && !motionOff

  return (
    <div
      className="buildlog"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="buildlog-tabs" role="tablist" aria-label="Things I have shipped">
        {entries.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            id={`buildlog-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls="buildlog-panel"
            tabIndex={index === active ? 0 : -1}
            className={index === active ? 'is-active' : undefined}
            onClick={() => { setActive(index); setAuto(false) }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') { setActive((active + 1) % entries.length); setAuto(false) }
              if (event.key === 'ArrowLeft') { setActive((active + entries.length - 1) % entries.length); setAuto(false) }
            }}
          >
            {item.tab}
            {index === active && (
              <span
                key={`${active}-${running}`}
                className={running ? 'buildlog-progress is-running' : 'buildlog-progress'}
                style={{ animationDuration: `${CYCLE_MS}ms` }}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      <div className="buildlog-body" role="tabpanel" id="buildlog-panel" aria-labelledby={`buildlog-tab-${entry.id}`}>
        <div className="buildlog-slide" key={entry.id}>
          <p className="buildlog-kind">{entry.kind}</p>
          <p className="buildlog-metric">{entry.metric}</p>
          <p className="buildlog-metric-label">{entry.metricLabel}</p>

          <dl>
            <div><dt>Problem</dt><dd>{entry.problem}</dd></div>
            <div><dt>My call</dt><dd>{entry.call}</dd></div>
            <div><dt>Result</dt><dd>{entry.result}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  )
}
