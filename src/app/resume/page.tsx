import type { Metadata } from 'next'
import Link from 'next/link'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import JsonLd from '@/components/JsonLd'
import EmailOff from '@/components/EmailOff'
import { education, experience, profile, projectSummaries, skills } from '@/data/profile'
import { resumeJsonLd } from '@/lib/jsonld'

export const metadata: Metadata = {
  title: 'Resume — Vishwanath Reddy Karka | Full Stack & Backend Engineer, Applied AI',
  description:
    'Resume of Vishwanath Reddy Karka: Software Engineer II at TV2Z, ex-BroChill (Telugu Labs). Node.js, TypeScript, Next.js, LLM APIs, MCP and agents. Hyderabad, open to Bengaluru or remote. Immediate joiner.',
  alternates: { canonical: '/resume' },
}

const linkClass = 'text-emerald-400 underline underline-offset-4 decoration-emerald-400/40 hover:decoration-emerald-400'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-7 border-t border-neutral-800">
      <h2 className="text-sm uppercase tracking-widest text-emerald-400 mb-4">{title}</h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="min-h-screen relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <JsonLd data={resumeJsonLd()} />
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />

        <main className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl px-4 sm:px-12 pt-4 sm:pt-6 pb-24 sm:pb-28">
          <div className="mb-8 sm:mb-10">
            <PageNavigation />
          </div>

          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100 tracking-tight mb-2">{profile.name}</h1>
            <p className="text-lg text-neutral-300 mb-3">{profile.headline}</p>
            <p className="text-neutral-400 leading-relaxed mb-4">{profile.summary}</p>
            <p className="text-neutral-400">
              {profile.location} · {profile.availability}
            </p>
            <p className="text-neutral-400 mt-2">
              <EmailOff><a href={`mailto:${profile.email}`} className={linkClass}>{profile.email}</a></EmailOff>
              {' · '}
              <a href={profile.links.github} className={linkClass}>GitHub</a>
              {' · '}
              <a href={profile.links.linkedin} className={linkClass}>LinkedIn</a>
              {' · '}
              <a href={profile.links.leetcode} className={linkClass}>LeetCode</a>
            </p>
            <p className="mt-4">
              <a href={profile.resumePdf} className={linkClass} download>Download the PDF resume</a>
            </p>
          </header>

          <Section title="Experience">
            <div className="space-y-8">
              {experience.map((role) => (
                <article key={`${role.company}-${role.title}`}>
                  <h3 className="text-xl font-semibold text-neutral-100">
                    {role.title}, {role.company}
                  </h3>
                  <p className="text-neutral-500 mb-3">
                    {[role.start && `${role.start} to ${role.end}`, role.location].filter(Boolean).join(' · ')}
                    {role.companyNote ? ` · ${role.companyNote}` : ''}
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-neutral-400 leading-relaxed marker:text-neutral-600">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {role.tech && <p className="text-neutral-500 mt-3">Tech: {role.tech.join(', ')}</p>}
                </article>
              ))}
            </div>
          </Section>

          <Section title="Projects">
            <ul className="space-y-4 text-neutral-400 leading-relaxed">
              {projectSummaries.map((project) => (
                <li key={project.name}>
                  {project.href ? (
                    <Link href={project.href} className={linkClass}>{project.name}</Link>
                  ) : (
                    <span className="text-neutral-100 font-medium">{project.name}</span>
                  )}
                  {': '}
                  {project.line}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Skills">
            <dl className="space-y-3 text-neutral-400">
              {skills.map((group) => (
                <div key={group.group} className="sm:flex sm:gap-4">
                  <dt className="sm:w-56 shrink-0 text-neutral-100 font-medium">{group.group}</dt>
                  <dd>{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Education">
            <ul className="space-y-3 text-neutral-400">
              {education.map((item) => (
                <li key={item.degree}>
                  <span className="text-neutral-100 font-medium">{item.degree}</span>, {item.school} · {item.years}
                </li>
              ))}
            </ul>
          </Section>
        </main>
      </div>
    </div>
  )
}
