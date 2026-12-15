import type { Metadata } from 'next'
import Link from 'next/link'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { education, profile, skills } from '@/data/profile'
import { storyParagraphs } from '@/data/story'

export const metadata: Metadata = {
  title: 'About — Vishwanath Reddy Karka | Full Stack, Backend & Applied AI Engineer',
  description:
    'About Vishwanath Reddy Karka: Software Engineer II at TV2Z in Hyderabad, working on Node.js and TypeScript backends and applied AI with LLM APIs, MCP and agents. Immediate joiner.',
  alternates: { canonical: '/about' },
}

const linkClass = 'text-emerald-400 underline underline-offset-4 decoration-emerald-400/40 hover:decoration-emerald-400'

export default function AboutPage() {
  return (
    <div className="min-h-screen relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />
        <main className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl px-4 sm:px-12 pt-4 sm:pt-6 pb-24 sm:pb-28">
          <div className="mb-8 sm:mb-10">
            <PageNavigation />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100 tracking-tight mb-3">About</h1>
          <p className="text-neutral-400 leading-relaxed mb-4">
            I am {profile.name}, a full stack and backend engineer based in Hyderabad. {profile.summary}
          </p>
          <p className="text-neutral-400 leading-relaxed mb-8">
            I am looking for Full Stack, Backend and applied AI roles (LLM, GenAI, agents) in Hyderabad, Bengaluru or
            remote. {profile.availability}
          </p>

          <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4">My story</h2>
          <div className="space-y-4 text-neutral-400 leading-relaxed mb-8">
            {storyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4">Skills</h2>
          <dl className="space-y-3 text-neutral-400 mb-8">
            {skills.map((group) => (
              <div key={group.group} className="sm:flex sm:gap-4">
                <dt className="sm:w-56 shrink-0 text-neutral-100 font-medium">{group.group}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>

          <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4">Education</h2>
          <ul className="space-y-3 text-neutral-400 mb-8">
            {education.map((item) => (
              <li key={item.degree}>
                <span className="text-neutral-100 font-medium">{item.degree}</span>, {item.school} · {item.years}
              </li>
            ))}
          </ul>

          <p className="text-neutral-400">
            See the <Link href="/resume" className={linkClass}>full resume</Link>, the{' '}
            <Link href="/projects" className={linkClass}>projects</Link>, or{' '}
            <Link href="/contact" className={linkClass}>get in touch</Link>.
          </p>
        </main>
      </div>
    </div>
  )
}
