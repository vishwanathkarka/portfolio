import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Privacy Policy — Minspend: Expense & Budget Tracker',
  description:
    'Privacy Policy for Minspend, an expense and budget tracking app for Android that reads bank SMS on your device. Your transactions never leave your phone.',
  alternates: { canonical: '/minspend-privacy-policy' },
}

const EFFECTIVE_DATE = 'October 24, 2026'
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
              In short: your transactions, amounts and messages stay on your device. We never sell or share them. The
              only data that leaves your phone is anonymous usage statistics and crash reports, which help us fix and
              improve the app.
            </p>
          </div>

          <Section title="Data stored on your device">
            <p>
              Everything you track — transactions (amount, date, payee, category, account, payment method, notes),
              budgets, bill reminders and categories — is stored in a local database on your device only. There are no
              user accounts, and we (the developer) operate no servers that receive this data. Uninstalling the app
              deletes it.
            </p>
            <p>
              The app participates in Android&apos;s standard backup system, so this data may be included in your
              device&apos;s encrypted Google backup, under your own Google account and Google&apos;s backup terms.
            </p>
          </Section>

          <Section title="SMS messages">
            <p>
              Minspend&apos;s core feature is recording your spending and income automatically from the transaction
              messages your bank sends. With your permission, the app uses:
            </p>
            <ul className="list-disc pl-5 space-y-3 marker:text-neutral-600">
              <li>
                <Strong>Read SMS</Strong> — to read existing bank messages so past transactions can be recorded when
                you grant access.
              </li>
              <li>
                <Strong>Receive SMS</Strong> — to record a new transaction as soon as your bank&apos;s message arrives.
              </li>
            </ul>
            <p>
              Only messages from banks, card issuers, UPI and wallet apps, and billers are processed. They are read{' '}
              <Strong>on your device</Strong> to extract the amount, payee, account (last four digits), date and, for
              bills, the due date. The text of a matched message is kept with its transaction on your device so you
              can check what it was read from. One-time passwords, promotional and personal messages are ignored.
            </p>
            <p>
              <Strong>SMS content is never uploaded, shared or sent off your device.</Strong> The app never sends or
              deletes messages. You can turn SMS access off at any time in Android settings; the app keeps working
              and you can add transactions by hand.
            </p>
          </Section>

          <Section title="Analytics and crash reports">
            <p>
              The app uses Google <Strong>Firebase Analytics</Strong> and <Strong>Firebase Crashlytics</Strong> to
              understand which features are used and to fix crashes. These services receive:
            </p>
            <ul className="list-disc pl-5 space-y-3 marker:text-neutral-600">
              <li>The names of screens you open and the kinds of actions you take (for example &ldquo;a budget was set&rdquo; or &ldquo;a PDF was exported&rdquo;).</li>
              <li>Whether SMS access is granted and whether a budget is set.</li>
              <li>Crash reports and basic technical details: device model, Android version, app version.</li>
              <li>A random app instance identifier, which resets if you clear the app&apos;s data or reinstall it.</li>
            </ul>
            <p>
              They <Strong>never</Strong> receive your transactions, amounts, payees, categories, account details,
              notes or SMS content. The app does not use the advertising ID and shows no ads. This data is processed
              by Google as our service provider under the{' '}
              <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Firebase privacy terms
              </a>
              .
            </p>
          </Section>

          <Section title="Exports">
            <p>
              When you choose to download a report, the app creates a PDF or CSV file on your device and opens
              Android&apos;s share sheet. Where it goes next is entirely up to you; the app sends it nowhere by itself.
            </p>
          </Section>

          <Section title="Permissions the app uses">
            <ul className="list-disc pl-5 space-y-3 marker:text-neutral-600">
              <li>
                <Strong>SMS (read and receive)</Strong> — to record transactions from your bank&apos;s messages, as
                described above.
              </li>
              <li>
                <Strong>Notifications</Strong> — bill reminders, budget alerts, an optional daily summary, and a note
                when a transaction is recorded.
              </li>
              <li>
                <Strong>Biometric / device lock</Strong> — to show your amounts only after you unlock them. Your
                fingerprint never reaches the app; Android only tells it whether unlocking succeeded.
              </li>
              <li>
                <Strong>Internet</Strong> — only for the anonymous analytics and crash reports described above.
              </li>
              <li>
                <Strong>Run at startup</Strong> — so reminders stay scheduled after your phone restarts.
              </li>
            </ul>
          </Section>

          <Section title="Data sharing and selling">
            <p>
              We do not sell, rent or trade any data. Apart from Google acting as our service provider for analytics
              and crash reporting, no data is shared with anyone. There are no advertising partners.
            </p>
          </Section>

          <Section title="Children's privacy">
            <p>The app is not directed at children under 13 and does not knowingly collect information from them.</p>
          </Section>

          <Section title="Data deletion">
            <p>
              Your transactions live only on your device: clear the app&apos;s storage in Android settings, or uninstall
              the app, to delete them. Doing either also resets the analytics identifier. To ask us to delete analytics
              data linked to your device, email us at the address below.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If the app&apos;s data practices change, this policy will be updated and the effective date revised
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
