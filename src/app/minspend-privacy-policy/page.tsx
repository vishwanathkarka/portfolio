import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Privacy Policy — Minspend: Expense & Budget Tracker',
  description:
    'Privacy Policy for Minspend, an expense and budget tracking app for Android. Your data stays on your device — nothing is collected, sold, or shared.',
  alternates: { canonical: '/minspend-privacy-policy' },
}

const EFFECTIVE_DATE = 'July 23, 2026'
const CONTACT_EMAIL = 'hello@vishwanathkarka.com'

const linkClass =
  'text-emerald-400 underline underline-offset-4 decoration-emerald-400/40 hover:decoration-emerald-400'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-8 border-t border-neutral-800 first:border-t-0">
      <h2 className="text-xl sm:text-2xl font-semibold text-neutral-100 tracking-tight mb-4">{title}</h2>
      <div className="space-y-4 text-neutral-400 leading-relaxed">{children}</div>
    </section>
  )
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-neutral-100">{children}</strong>
}

export default function MinspendPrivacyPolicyPage() {
  return (
    <div className="min-h-screen relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />

        <main className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl px-4 sm:px-12 pt-4 sm:pt-6 pb-24 sm:pb-28">
          <div className="mb-8 sm:mb-10">
            <PageNavigation />
          </div>

          <header className="mb-8">
            <p className="text-sm uppercase tracking-widest text-emerald-400 mb-3">Minspend · Android</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100 tracking-tight mb-3">Privacy Policy</h1>
            <p className="text-neutral-500">Effective date: {EFFECTIVE_DATE}</p>
          </header>

          <p className="text-neutral-400 leading-relaxed mb-6">
            Minspend (&ldquo;the app&rdquo;) is an expense and budget tracking app for Android. This policy explains
            what data the app handles, where it goes, and the choices you have.
          </p>

          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-5 py-4 mb-4">
            <p className="text-neutral-100 font-medium leading-relaxed">
              In short: your data stays on your device. We do not collect, sell, or share any of it.
            </p>
          </div>

          <Section title="Data we collect">
            <p>
              <Strong>None.</Strong> The app has no user accounts, no analytics, no advertising, and no crash-reporting
              SDKs. We (the developer) operate no servers and receive no data from your device.
            </p>
          </Section>

          <Section title="Data stored on your device">
            <p>
              Expenses you record — amount, date, category, type, notes, payment app, and optional merchant/transaction
              details — are stored in a local database on your device only. Uninstalling the app deletes this data.
            </p>
            <p>
              The app participates in Android&apos;s standard backup system, so your expense data may be included in
              your device&apos;s encrypted Google backup, under your own Google account and Google&apos;s backup terms.
            </p>
          </Section>

          <Section title="Accessibility service (optional)">
            <p>
              The app offers a floating &ldquo;quick add&rdquo; bubble that appears when you open a payment app you
              have chosen to enable. To do this, the app uses an Android accessibility service that:
            </p>
            <ul className="list-disc pl-5 space-y-3 marker:text-neutral-600">
              <li>
                Detects when one of your <Strong>enabled payment apps</Strong> comes to the foreground, so the bubble
                can be shown or hidden. Only the app&apos;s package name is checked for this.
              </li>
              <li>
                Only if you separately turn on the opt-in <Strong>&ldquo;auto-read amount&rdquo;</Strong> setting,
                reads the payment amount shown on screen <Strong>in enabled payment apps only</Strong>, to pre-fill the
                expense entry form. The amount is held in memory, used once to pre-fill the form, and is{' '}
                <Strong>never stored or transmitted anywhere</Strong> unless you save the expense yourself.
              </li>
            </ul>
            <p>
              The accessibility service does not read your screen in any other app, does not log screen content, and
              sends nothing off your device. It is entirely optional — the app works without it.
            </p>
          </Section>

          <Section title="Google Sheets sync (optional)">
            <p>
              You can optionally sync your expenses to <Strong>your own Google Sheet</Strong> by pasting a Google Apps
              Script URL that you create in your own Google account. When enabled, your expense records are sent
              directly from your device to that script URL over HTTPS.
            </p>
            <p>
              This connection is between your device and your own Google account — we are not involved and cannot
              access the spreadsheet or the data. Google&apos;s handling of that data is governed by{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Google&apos;s Privacy Policy
              </a>
              . If you never set up sync, the app makes no network requests with your data.
            </p>
          </Section>

          <Section title="Permissions the app uses">
            <ul className="list-disc pl-5 space-y-3 marker:text-neutral-600">
              <li>
                <Strong>Internet</Strong> — used only for the optional Google Sheets sync described above.
              </li>
              <li>
                <Strong>Display over other apps</Strong> — shows the floating quick-add bubble.
              </li>
              <li>
                <Strong>Notifications / foreground service</Strong> — keeps the bubble service running reliably and
                shows its status.
              </li>
            </ul>
          </Section>

          <Section title="Data sharing and selling">
            <p>
              We do not share, sell, rent, or trade any data with third parties. There are no third-party analytics or
              advertising partners.
            </p>
          </Section>

          <Section title="Children's privacy">
            <p>The app is not directed at children under 13 and collects no personal information from anyone.</p>
          </Section>

          <Section title="Data deletion">
            <p>
              All data lives on your device. To delete it, clear the app&apos;s storage in Android settings or uninstall
              the app. If you used Google Sheets sync, you can delete the synced rows from your own spreadsheet at any
              time.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If the app&apos;s data practices ever change, this policy will be updated and the effective date revised
              before the change ships.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </Section>
        </main>
      </div>
    </div>
  )
}
