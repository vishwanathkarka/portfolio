'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

// Every fact on this file comes from the experience data on the home page and
// PROJECT-EVIDENCE.md. No new metrics.

/* -------------------------------------------------------------------------- */
/* 1. Request waterfall: the programme-guide fix                               */
/* -------------------------------------------------------------------------- */

const steps = [
  {
    title: 'Ship the slice',
    text: 'Instead of downloading whole programme-guide files from S3, the API returns only the requested channels and time window.',
  },
  {
    title: 'Measure the request',
    text: 'One request took about 268 ms: roughly 200 ms of connection overhead and roughly 68 ms of actual app work.',
  },
  {
    title: 'Find the cause',
    text: 'Three quarters of the time was not the app. It was connection overhead between Node.js, nginx and CloudFront.',
  },
  {
    title: 'Reuse connections',
    text: 'I fixed connection reuse across Node.js, nginx and CloudFront, so the app work is what is left.',
  },
]

export function Waterfall() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        setStep(1)
      }
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || step === 0 || step >= steps.length) return
    const timer = window.setTimeout(() => setStep((value) => value + 1), 2200)
    return () => window.clearTimeout(timer)
  }, [step, auto])

  return (
    <div className="waterfall" ref={ref}>
      <ol className="waterfall-steps" aria-label="Steps">
        {steps.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              aria-current={step === index + 1}
              className={step === index + 1 ? 'is-active' : step > index + 1 ? 'is-done' : undefined}
              onClick={() => { setStep(index + 1); setAuto(false) }}
            >
              <span>{index + 1}</span>{item.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="waterfall-chart" data-step={step} aria-hidden="true">
        <div className="wf-row">
          <span className="wf-label">GET /epg</span>
          <div className="wf-track">
            <div className="wf-bar">
              <div className="wf-seg wf-overhead"><b>~200 ms</b><i>connection overhead</i></div>
              <div className="wf-seg wf-app"><b>~68 ms</b><i>app work</i></div>
            </div>
          </div>
        </div>
        <div className="wf-axis"><span>0</span><span>~268 ms</span></div>
      </div>

      <p className="waterfall-text" aria-live="polite">
        {step === 0 ? steps[0].text : steps[step - 1].text}
      </p>
      <button type="button" className="demo-replay" onClick={() => { setStep(1); setAuto(true) }}>Replay</button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Architecture flows                                                       */
/* -------------------------------------------------------------------------- */

type ArchNode = { id: string; label: string; c: number; r: number }
type System = { id: string; label: string; note: string; nodes: ArchNode[]; edges: [string, string][]; notes: string[] }

const systems: System[] = [
  {
    id: 'brochill',
    label: 'BroChill',
    note: 'Tracking and feed',
    nodes: [
      { id: 'app', label: 'Android app', c: 0, r: 0 },
      { id: 'admin', label: 'Admin panel', c: 0, r: 1 },
      { id: 'api', label: 'Node.js API', c: 1, r: 0 },
      { id: 'track', label: 'Event tracking', c: 2, r: 0 },
      { id: 'feed', label: 'Feed algorithm', c: 2, r: 1 },
      { id: 'ch', label: 'ClickHouse', c: 3, r: 0 },
      { id: 'redis', label: 'Redis cache', c: 3, r: 1 },
    ],
    edges: [['app', 'api'], ['admin', 'api'], ['api', 'track'], ['api', 'feed'], ['track', 'ch'], ['ch', 'feed'], ['feed', 'redis']],
    notes: [
      'When a user is logged in, the app tracks what they create, share and are interested in for each piece of content. Those insights are stored in ClickHouse, in distributed tables.',
      'Creators upload content through the admin panel, where they can also view it.',
      'I worked on the feed algorithm. It handles different events and different types of content, and decides what to show when, for example morning and day-wise content.',
      'When several events are running, the data decides which one to push, and anything trending is shown more. Caching keeps server cost down.',
    ],
  },
  {
    id: 'tellow',
    label: 'Tellow AI',
    note: 'Generation workflow',
    nodes: [
      { id: 'app', label: 'Next.js app', c: 0, r: 1 },
      { id: 'api', label: 'Node.js API', c: 1, r: 1 },
      { id: 'credits', label: 'Credits: reserve', c: 2, r: 0 },
      { id: 'kafka', label: 'Kafka queue', c: 2, r: 2 },
      { id: 'img', label: 'AI image generation', c: 3, r: 1 },
      { id: 'ae', label: 'After Effects render', c: 4, r: 1 },
      { id: 'ch', label: 'ClickHouse analytics', c: 4, r: 2 },
    ],
    edges: [['app', 'api'], ['api', 'credits'], ['api', 'kafka'], ['kafka', 'img'], ['credits', 'img'], ['img', 'ae'], ['kafka', 'ch']],
    notes: [
      'The user uploads an image, the platform generates a new AI image, places it into After Effects layouts, renders the video and shows it.',
      'Credits are checked first and held in reserve. When the generation finishes, they are deducted from the reserve.',
      'Kafka is the queue for each action. After the image is generated, the next step is pushed to the queue again.',
      'User analytics and insights are stored in ClickHouse.',
      'New AI models plug into the same workflow, so integrating one is much faster.',
    ],
  },
  {
    id: 'stilldiscount',
    label: 'Still Discount',
    note: 'Offers and auto-posting',
    nodes: [
      { id: 'creator', label: 'Creator offers', c: 0, r: 0 },
      { id: 'learner', label: 'Learner views, enrolls', c: 0, r: 1 },
      { id: 'sched', label: 'Scheduler', c: 0, r: 2 },
      { id: 'verify', label: 'Verify offer', c: 1, r: 0 },
      { id: 'notify', label: 'Notify me when free', c: 1, r: 1 },
      { id: 'img', label: 'Image and short link', c: 1, r: 2 },
      { id: 'partner', label: 'Partner API', c: 2, r: 0 },
      { id: 'social', label: 'Social media posts', c: 2, r: 2 },
      { id: 'mysql', label: 'MySQL', c: 3, r: 0 },
      { id: 'ga', label: 'Google Analytics', c: 3, r: 2 },
    ],
    edges: [['creator', 'verify'], ['verify', 'partner'], ['partner', 'mysql'], ['learner', 'notify'], ['sched', 'img'], ['img', 'social'], ['social', 'ga']],
    notes: [
      'Creators and users share offers or report that one has ended. I verify each one, call the partner API, and insert the result into MySQL.',
      'Logged-in learners have their views and enrolments tracked, and are asked for their preferences. When a coupon has expired, they can tap a button to be notified when the course is free again. There are newsletters too.',
      'After a set time, a scheduler picks up courses, shortens the links, generates an image for the topic and category, adds an attractive title and posts to social media.',
      'Each link carries its source, so clicks show up in Google Analytics.',
    ],
  },
  {
    id: 'tv2z',
    label: 'TV2Z',
    note: 'OTT streaming',
    nodes: [
      { id: 'app', label: 'Viewer app', c: 0, r: 0 },
      { id: 'cf', label: 'CloudFront', c: 1, r: 0 },
      { id: 'nginx', label: 'nginx', c: 2, r: 0 },
      { id: 'node', label: 'Node.js', c: 3, r: 0 },
      { id: 'redis', label: 'Redis', c: 4, r: 0 },
      { id: 'mysql', label: 'MySQL', c: 4, r: 1 },
    ],
    edges: [['app', 'cf'], ['cf', 'nginx'], ['nginx', 'node'], ['node', 'redis'], ['node', 'mysql']],
    notes: [
      'A programme-guide request travels from the viewer app through CloudFront and nginx to Node.js.',
      'Fixing connection reuse across those hops removed most of the time that was not app work.',
    ],
  },
]

const NODE_W = 150
const NODE_H = 42
const GAP_X = 70
const ROW_GAP = 22

const ARCH_PROOF: Record<string, string> = { brochill: '10M+', tellow: '50% faster', stilldiscount: '270K users', tv2z: '10+ CMS modules' }

export function Architecture() {
  const [active, setActive] = useState(systems[0].id)
  const system = systems.find((item) => item.id === active) ?? systems[0]

  const layout = useMemo(() => {
    const cols = Math.max(...system.nodes.map((n) => n.c)) + 1
    const rows = Math.max(...system.nodes.map((n) => n.r)) + 1
    const width = cols * NODE_W + (cols - 1) * GAP_X
    const height = rows * NODE_H + (rows - 1) * ROW_GAP
    const pos = new Map<string, { x: number; y: number }>()
    system.nodes.forEach((n) => pos.set(n.id, { x: n.c * (NODE_W + GAP_X), y: n.r * (NODE_H + ROW_GAP) }))
    const edges = system.edges.map(([from, to]) => {
      const a = pos.get(from)!
      const b = pos.get(to)!
      const x1 = a.x + NODE_W
      const y1 = a.y + NODE_H / 2
      const x2 = b.x
      const y2 = b.y + NODE_H / 2
      const mid = (x1 + x2) / 2
      return { key: `${from}-${to}`, d: `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}` }
    })
    return { width, height, pos, edges }
  }, [system])

  return (
    <div className="arch">
      <div className="arch-tabs" role="tablist" aria-label="Systems">
        {systems.map((item) => (
          <button
            type="button"
            role="tab"
            key={item.id}
            aria-selected={item.id === active}
            className={item.id === active ? 'is-active' : undefined}
            onClick={() => setActive(item.id)}
          >
            {item.label}<small>{item.note}</small>{ARCH_PROOF[item.id] && <b className="tab-proof">{ARCH_PROOF[item.id]}</b>}
          </button>
        ))}
      </div>

      <div className="arch-stage">
        <svg viewBox={`-4 -4 ${layout.width + 8} ${layout.height + 8}`} role="img" aria-label={`Simplified flow for ${system.label}`} key={system.id}>
          {layout.edges.map((edge) => (
            <g key={edge.key}>
              <path d={edge.d} className="arch-line" />
              <path d={edge.d} className="arch-flow" />
            </g>
          ))}
          {system.nodes.map((node) => {
            const at = layout.pos.get(node.id)!
            return (
              <g key={node.id} className="arch-node" transform={`translate(${at.x},${at.y})`} style={{ animationDelay: `${node.c * 90}ms` }}>
                <rect width={NODE_W} height={NODE_H} rx="10" />
                <text x={NODE_W / 2} y={NODE_H / 2 + 4} textAnchor="middle">{node.label}</text>
              </g>
            )
          })}
        </svg>
      </div>

      <ul className="arch-notes" key={`${system.id}-notes`}>
        {system.notes.map((note) => <li key={note}>{note}</li>)}
      </ul>
      <p className="demo-note">Simplified flow, not a deployment diagram.</p>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Stories: problems I solved                                                  */
/* -------------------------------------------------------------------------- */

type Gateway = { id: string; label: string; on: boolean }

function PaymentSwitch() {
  const [gateways, setGateways] = useState<Gateway[]>([
    { id: 'play', label: 'Google Play Billing', on: true },
    { id: 'razorpay', label: 'Razorpay', on: true },
  ])
  const [added, setAdded] = useState(false)
  const enabled = gateways.filter((g) => g.on)

  const summary =
    enabled.length === 0
      ? 'Turn at least one gateway on.'
      : enabled.length === 1
        ? `Every payment now goes through ${enabled[0].label}.`
        : `Users can pay with ${enabled.map((g) => g.label).join(' or ')}.`

  return (
    <div className="pay">
      <div className="pay-flow" aria-hidden="true">
        <span className="pay-node">User pays</span>
        <span className="pay-arrow" />
        <span className="pay-node pay-core">Billing layer<small>one subscription flow</small></span>
        <span className="pay-arrow" />
        <div className="pay-gateways">
          {gateways.map((g) => (
            <span key={g.id} className={g.on ? 'pay-node is-on' : 'pay-node is-off'}>{g.label}</span>
          ))}
        </div>
      </div>

      <div className="pay-controls" role="group" aria-label="Gateways">
        {gateways.map((g) => (
          <button
            type="button"
            key={g.id}
            aria-pressed={g.on}
            disabled={g.on && enabled.length === 1}
            onClick={() => setGateways((prev) => prev.map((x) => (x.id === g.id ? { ...x, on: !x.on } : x)))}
          >
            {g.on ? 'Disable' : 'Enable'} {g.label}
          </button>
        ))}
        <button
          type="button"
          disabled={added}
          onClick={() => { setAdded(true); setGateways((prev) => [...prev, { id: 'next', label: 'A new gateway', on: true }]) }}
        >
          {added ? 'New gateway added' : 'Add a new gateway'}
        </button>
      </div>
      <p className="pay-summary" aria-live="polite">{summary}</p>
    </div>
  )
}

const stories = [
  {
    id: 'guide',
    tab: 'Slow programme guide',
    proof: '~200 ms',
    title: 'Most of the time was not in my code.',
    body: 'A programme-guide request spent about three quarters of its time on connection overhead. Measuring it first showed me where to look.',
  },
  {
    id: 'payments',
    tab: 'Payments',
    proof: '2 ways to pay',
    title: 'Two ways to pay, and a switch for each.',
    body: 'Google Play\'s billing screen was not great for users, so at BroChill I built Razorpay as an alternative next to Google Play Billing. The backend is designed so a gateway can be switched off, which lets us go fully on Razorpay, and a new gateway is easy to add.',
  },
  {
    id: 'models',
    tab: 'New AI models',
    proof: '50% faster',
    title: 'A workflow that makes a new model quick to add.',
    body: 'At Tellow AI I designed the generation workflow so any new AI model can be integrated faster. Reusable backend and frontend components cut model onboarding time by 50%.',
  },
]

export function Stories() {
  const [active, setActive] = useState(stories[0].id)
  const story = stories.find((item) => item.id === active) ?? stories[0]

  return (
    <div className="stories">
      <div className="arch-tabs" role="tablist" aria-label="Problems I solved">
        {stories.map((item) => (
          <button
            type="button"
            role="tab"
            key={item.id}
            aria-selected={item.id === active}
            className={item.id === active ? 'is-active' : undefined}
            onClick={() => setActive(item.id)}
          >
            {item.tab}<b className="tab-proof">{item.proof}</b>
          </button>
        ))}
      </div>

      <div className="story-head" key={story.id}>
        <h3>{story.title}</h3>
        <p>{story.body}</p>
      </div>

      {active === 'guide' && <Waterfall />}
      {active === 'payments' && <PaymentSwitch />}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Stack explorer                                                           */
/* -------------------------------------------------------------------------- */

type Role = { company: string; role: string; period: string; stack: string[]; points: string[] }

export function StackExplorer({ roles }: { roles: Role[] }) {
  const techs = useMemo(() => {
    const counts = new Map<string, number>()
    roles.forEach((role) => role.stack.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)))
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tech]) => tech)
  }, [roles])

  const [tech, setTech] = useState(techs[0])
  const used = roles.filter((role) => role.stack.includes(tech))
  const key = tech.toLowerCase().replace(/\.js$/, '')

  return (
    <div className="stackx">
      <div className="stackx-chips" role="group" aria-label="Technologies">
        {techs.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={item === tech}
            className={item === tech ? 'is-active' : undefined}
            onClick={() => setTech(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="stackx-out" aria-live="polite" key={tech}>
        <h3>{tech} <small>used in {used.length} {used.length === 1 ? 'role' : 'roles'}</small></h3>
        <ul>
          {used.map((role) => {
            const matches = role.points.filter((point) => point.toLowerCase().includes(key))
            return (
              <li key={role.company}>
                <strong>{role.company}</strong>
                <span>{role.role} · {role.period}</span>
                {matches.length > 0 && <ul>{matches.map((point) => <li key={point}>{point}</li>)}</ul>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
