import type { Metadata } from 'next'
import SubPageShell from '@/components/SubPageShell'
import { Architecture } from '@/components/DevDemos'

export const metadata: Metadata = {
  title: 'How it’s wired — Systems built by Vishwanath Reddy Karka',
  description: 'Simplified flows for four systems Vishwanath built: BroChill tracking and feed, Tellow AI generation workflow, Still Discount offers and auto-posting, and TV2Z OTT streaming.',
  alternates: { canonical: '/systems' },
}

export default function SystemsPage() {
  return (
    <SubPageShell label="How it’s wired" small="Four systems" title="The systems behind the products." intro="Pick a product to see how data moves through it and what I decided along the way.">
      <Architecture />
    </SubPageShell>
  )
}
