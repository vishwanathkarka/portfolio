import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/profile'
import { projects } from '@/data/projects'

// Date the content last changed; bump when pages are edited.
const LAST_MODIFIED = new Date('2026-12-15')

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, priority: 1, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/resume`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/projects`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/systems`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/stack`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/about`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/contact`, priority: 0.6, changeFrequency: 'monthly' },
  ]
  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    priority: 0.7,
    changeFrequency: 'monthly',
  }))
  return [...staticPages, ...projectPages].map((entry) => ({ ...entry, lastModified: LAST_MODIFIED }))
}
