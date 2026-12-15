// Single source of truth for resume, llms.txt, JSON-LD and the /resume page.
// Facts supplied by Vishwanath. Never state total years of experience.

export const SITE_URL = 'https://vishwanathkarka.com'

export const profile = {
  name: 'Vishwanath Reddy Karka',
  shortName: 'Vishwanath Reddy',
  headline: 'Full Stack / Backend Engineer · Applied AI (LLM, GenAI, agents)',
  location: 'Hyderabad, India',
  availability: 'Immediate joiner. Open to Hyderabad, Bengaluru or remote roles.',
  email: 'hello@vishwanathkarka.com',
  summary:
    'Full-stack and backend engineer building Node.js and TypeScript services, and applied AI features with LLM APIs, MCP and agents. Currently Software Engineer II at TV2Z (OTT).',
  links: {
    github: 'https://github.com/vishwanathkarka',
    linkedin: 'https://www.linkedin.com/in/vishwanathreddykarka',
    leetcode: 'https://leetcode.com/vishwanath-karka',
  },
  resumePdf: '/Vishwanath-Reddy-Karka-Resume.pdf',
} as const

export interface Role {
  title: string
  company: string
  companyNote?: string
  start: string // human-readable
  end: string
  startIso: string
  endIso?: string
  location: string
  bullets: string[]
  tech?: string[]
}

export const experience: Role[] = [
  {
    title: 'Software Engineer II',
    company: 'TV2Z',
    companyNote: 'OTT streaming platform',
    start: 'Jan 2026',
    end: 'Present',
    startIso: '2026-01',
    location: 'Hyderabad, India',
    bullets: [
      'Build the Node.js / TypeScript backend for the OTT platform.',
      'Built the programme-guide (EPG) API.',
      'Work on the admin CMS.',
      'Onboard new AI models into the platform.',
      'Built an MCP-based AI assistant.',
    ],
    tech: ['Node.js', 'TypeScript', 'MCP'],
  },
  {
    title: 'Full Stack Developer',
    company: 'BroChill (Telugu Labs)',
    companyNote: 'Consumer app with 10M+ downloads, and its AI SaaS products Tellow.AI and EngageON',
    start: 'May 2024',
    end: 'Dec 2025',
    startIso: '2024-05',
    endIso: '2025-12',
    location: 'Hyderabad, India',
    bullets: [
      'Worked on the BroChill app (10M+ downloads) and on two AI SaaS products, Tellow.AI and EngageON.',
      'Integrated two payment gateways, Razorpay and Google Play Billing, and set up the feed algorithm.',
      'Built event-driven backend workflows, AI image and video generation, character-training pipelines, dashboards and payments (Razorpay).',
      'Built reusable full-stack components that cut AI model onboarding time by 50%.',
    ],
    tech: ['Next.js', 'Node.js', 'Redis', 'MySQL', 'ClickHouse', 'Kafka', 'Cloudflare R2', 'Razorpay'],
  },
  {
    title: 'Full Stack Intern',
    company: 'EVeez',
    start: 'Dec 2023',
    end: 'Apr 2024',
    startIso: '2023-12',
    endIso: '2024-04',
    location: 'Remote',
    bullets: [
      'Built the EV Recovery Tracker: live status and battery insights, chassis-number validation, S3 image uploads, and vehicle health and recovery dashboards.',
      'Integrated third-party telemetry / GPS APIs and supported authentication and deployment.',
    ],
    tech: ['Next.js', 'Node.js', 'SQL', 'MongoDB', 'AWS S3', 'Tailwind CSS'],
  },
  {
    title: 'Freelance Developer',
    company: 'HMWSSB',
    companyNote: 'Hyderabad Metropolitan Water Supply and Sewerage Board',
    start: '',
    end: '',
    startIso: '',
    location: 'Hyderabad, India',
    bullets: ['Built GIS and data web applications.'],
  },
]

export interface ProjectSummary {
  name: string
  href: string
  line: string
}

export const projectSummaries: ProjectSummary[] = [
  {
    name: 'StillDiscount',
    href: '/projects/still-discount',
    line: 'Course-discovery platform with 270K+ users (GA4, Dec 2021 to Mar 2026). Next.js, TypeScript, Express, MySQL, Redis, node-cron.',
  },
  {
    name: 'MinSpend',
    href: '/projects/minspend',
    line: 'Android expense tracker on Google Play that turns bank SMS alerts into categorised transactions. Kotlin, Jetpack Compose, Room.',
  },
  {
    name: 'Abnormal Event Detection',
    href: '/projects/abnormal-event-detection',
    line: 'Pathway surveillance detection using YOLOv8 and Flask.',
  },
  {
    name: 'ZeroCode hackathon',
    href: '',
    line: 'AI DevOps pipeline built for the hackathon.',
  },
]

export const skills: Array<{ group: string; items: string[] }> = [
  { group: 'Languages and backend', items: ['Node.js', 'TypeScript', 'Express', 'Python', 'Flask', 'Laravel'] },
  { group: 'Frontend', items: ['Next.js', 'React', 'Vue'] },
  {
    group: 'Databases and messaging',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'ClickHouse', 'Kafka'],
  },
  {
    group: 'Cloud and DevOps',
    items: ['Docker', 'PM2', 'AWS (S3, Lambda, RDS)', 'Cloudflare R2', 'CI/CD'],
  },
  {
    group: 'APIs and systems',
    items: ['REST', 'JWT', 'Razorpay', 'Stripe', 'Caching', 'System design'],
  },
  {
    group: 'Applied AI',
    items: ['LLM APIs (Claude, OpenAI)', 'MCP', 'Agents', 'n8n'],
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
    school: 'MLR Institute of Technology',
    years: '2021 to 2024',
  },
  {
    degree: 'Diploma, Computer Science',
    school: 'Jothismathi Institutions of Technology and Science',
    years: '2018 to 2021',
  },
] as const
