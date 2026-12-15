'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Sends one page view per route change. No cookies, no IP stored (see /api/views).
export default function ViewTracker() {
  const pathname = usePathname()
  useEffect(() => {
    if (pathname.startsWith('/stats')) return
    const payload = JSON.stringify({ path: pathname, referrer: document.referrer })
    try {
      navigator.sendBeacon('/api/views', new Blob([payload], { type: 'application/json' }))
    } catch {
      /* analytics must never break the page */
    }
  }, [pathname])
  return null
}
