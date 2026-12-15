// Project stories. Every sentence must be traceable to a file or to facts
// Vishwanath supplied (see PROJECT-EVIDENCE.md). Sections with no supported
// content are left out on purpose: see docs/seo-content-gaps.md.

export interface StorySection {
  heading: string
  paragraphs: string[]
}

export interface ProjectStory {
  id: string
  /** Short factual summary used for JSON-LD and llms.txt. */
  summary: string
  sections: StorySection[]
  schema?: {
    type: 'SoftwareApplication' | 'WebApplication'
    category: string
    os?: string
    url?: string
  }
}

export const stories: ProjectStory[] = [
  {
    id: 'minspend',
    summary:
      'MinSpend is a native Android expense tracker that reads bank SMS alerts on the device and turns them into categorised transactions, budgets, reports and bill reminders. Live on Google Play.',
    schema: {
      type: 'SoftwareApplication',
      category: 'FinanceApplication',
      os: 'Android',
      url: 'https://play.google.com/store/apps/details?id=com.minspend.expensetracker&hl=en_IN',
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'MinSpend is a native Android app written in Kotlin with Jetpack Compose. It uses Room for local storage, Hilt for dependency injection and WorkManager for background work.',
          'With the user\'s permission it reads bank, card, UPI and biller SMS on the device, extracts the amount, payee, account and date, and records the transaction. It also has category budgets, bill reminders, PDF and CSV reports, backup and a home-screen widget.',
          'Transactions stay on the phone. There are no user accounts and no server receiving them. The only data that leaves the device is anonymous usage statistics and crash reports (Firebase), and the app does not use the advertising ID. The privacy policy at /minspend-privacy-policy describes this in full.',
        ],
      },
      {
        heading: 'The problem it tackles',
        paragraphs: [
          'Typing in every expense is easy to give up on. Importing from SMS fixes that but brings its own problems: every bank words its messages differently, the same alert can arrive more than once, and two genuinely separate payments can have the same amount at nearly the same time.',
        ],
      },
      {
        heading: 'What happened',
        paragraphs: [
          'A privacy policy page for the Play Store listing was added on 24 July 2026. On 24 October 2026 the policy was rewritten to match the 1.0 app: SMS reading, Firebase analytics and crash reports, no advertising ID, with the retired bubble and Sheets sync removed.',
          'The app was published on Google Play, confirmed on 28 October 2026. No download, user or parser-accuracy figures are published here because none have been measured and supplied.',
        ],
      },
    ],
  },
  {
    id: 'still-discount',
    summary:
      'StillDiscount is a course-discovery platform that connects learners with free Udemy coupons: a Next.js frontend, a TypeScript/Express API and a separate node-cron scheduler. GA4 reports 270K active users from December 2021 to March 2026.',
    schema: {
      type: 'WebApplication',
      category: 'EducationalApplication',
      url: 'https://stilldiscount.com/',
    },
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'StillDiscount helps learners find free Udemy course coupons. It is three parts: a Next.js and TypeScript frontend for search, filtering and account flows; an Express API with validated requests, authentication, operation-specific rate limits and MySQL-backed course data; and a separate scheduler service built on node-cron.',
          'The scheduler imports offers, generates posters and publishes content, including to Telegram, with job execution logs and health checks. Redis provides a cache service, and ClickHouse is part of the shared infrastructure.',
        ],
      },
      {
        heading: 'The problem it tackles',
        paragraphs: [
          'Course coupons expire quickly. Keeping a catalogue that people can actually search, and getting fresh offers in front of them, takes more than a hand-edited list.',
        ],
      },
      {
        heading: 'What happened',
        paragraphs: [
          'The product is live at stilldiscount.com. Google Analytics 4 reports 270K active users and 268K new users between 1 December 2021 and 31 March 2026, of which 146K new users came from organic social. These are rounded report values and measure traffic, not enrolments or unique people.',
        ],
      },
    ],
  },
]

export const getStory = (id: string): ProjectStory | undefined => stories.find((story) => story.id === id)
