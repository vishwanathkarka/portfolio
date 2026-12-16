import { SITE_URL, education, experience, profile, skills } from '@/data/profile'
import type { ProjectStory } from '@/data/stories'
import type { Project } from '@/types/project'

export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: profile.name,
  url: SITE_URL,
  jobTitle: 'Software Engineer II',
  description: profile.summary,
  image: `${SITE_URL}/vishwanath.png`,
  email: profile.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
  worksFor: { '@type': 'Organization', name: 'TV2Z', url: 'https://tv2z.com/' },
  alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
  knowsAbout: skills.flatMap((s) => s.items),
  sameAs: Object.values(profile.links),
})

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: `${profile.name} | Portfolio`,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#person` },
})

export const resumeJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE_URL}/resume`,
  name: `${profile.name} — Resume`,
  mainEntity: personJsonLd(),
  hasPart: experience.map((role) => ({
    '@type': 'Role',
    roleName: role.title,
    startDate: role.startIso || undefined,
    endDate: role.endIso,
    description: role.bullets.join(' '),
  })),
})

export const projectJsonLd = (project: Project, story?: ProjectStory) => {
  const url = `${SITE_URL}/projects/${project.id}`
  const type = story?.schema?.type ?? 'CreativeWork'
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#project`,
    name: project.title,
    url,
    description: story?.summary ?? project.description,
    author: { '@id': `${SITE_URL}/#person` },
    keywords: project.tags.join(', '),
    ...(story?.schema?.category ? { applicationCategory: story.schema.category } : {}),
    ...(story?.schema?.os ? { operatingSystem: story.schema.os } : {}),
    ...(story?.schema?.url ? { sameAs: story.schema.url } : {}),
  }
}
