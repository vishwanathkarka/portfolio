import type { Metadata } from 'next'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import EmailOff from '@/components/EmailOff'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'Contact — Vishwanath Reddy Karka | Hire a Full Stack & Backend Engineer in Hyderabad',
  description:
    'Contact Vishwanath Reddy Karka for Full Stack, Backend and applied AI roles in Hyderabad, Bengaluru or remote. Immediate joiner. Email, GitHub, LinkedIn and LeetCode.',
  alternates: { canonical: '/contact' },
}

const linkClass = 'text-emerald-400 underline underline-offset-4 decoration-emerald-400/40 hover:decoration-emerald-400'

export default function ContactPage() {
  return (
    <div className="min-h-screen relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />
        <main className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl px-4 sm:px-12 pt-4 sm:pt-6 pb-24 sm:pb-28">
          <div className="mb-8 sm:mb-10">
            <PageNavigation />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100 tracking-tight mb-3">Contact</h1>
          <p className="text-neutral-400 leading-relaxed mb-6">{profile.availability}</p>
          <ul className="space-y-3 text-neutral-400">
            <li>Email: <EmailOff><a href={`mailto:${profile.email}`} className={linkClass}>{profile.email}</a></EmailOff></li>
            <li>GitHub: <a href={profile.links.github} className={linkClass}>{profile.links.github}</a></li>
            <li>LinkedIn: <a href={profile.links.linkedin} className={linkClass}>{profile.links.linkedin}</a></li>
            <li>LeetCode: <a href={profile.links.leetcode} className={linkClass}>{profile.links.leetcode}</a></li>
            <li>Location: {profile.location}</li>
          </ul>
        </main>
      </div>
    </div>
  )
}
