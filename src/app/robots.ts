import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/profile'

// Everything public is crawlable, including search and AI assistants,
// so recruiters can find the site however they search.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/stats'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
