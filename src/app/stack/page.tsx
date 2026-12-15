import type { Metadata } from 'next'
import SubPageShell from '@/components/SubPageShell'
import { StackExplorer } from '@/components/DevDemos'
import { experiences } from '@/data/roles'

export const metadata: Metadata = {
  title: 'Tech stack — Where Vishwanath Reddy Karka has used each technology',
  description: 'Node.js, TypeScript, Next.js, Redis, Kafka, ClickHouse, MySQL and more: every technology linked to the role and the work it was used for.',
  alternates: { canonical: '/stack' },
}

export default function StackPage() {
  return (
    <SubPageShell label="Where I’ve used it" small="Pick a technology" title="Have I used it? Here is where." intro="Every technology links back to the role and the work it was used for.">
      <StackExplorer roles={experiences} />
    </SubPageShell>
  )
}
