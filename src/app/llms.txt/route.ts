import { SITE_URL, education, experience, profile, projectSummaries, skills } from '@/data/profile'
import { projects } from '@/data/projects'
import { getStory } from '@/data/stories'

export const dynamic = 'force-static'

// llms.txt convention: H1, blockquote summary, then link lists.
export function GET() {
  const roles = experience
    .filter((r) => r.start)
    .map((r) => `- ${r.title}, ${r.company}, ${r.start} to ${r.end}${r.location ? ` (${r.location})` : ''}`)
  const pages = projects.map((p) => {
    const summary = getStory(p.id)?.summary ?? p.description
    const live = p.liveLink ? ` ${p.liveLink.includes('play.google.com') ? 'Google Play' : 'Live'}: ${p.liveLink}` : ''
    return `- [${p.title}](${SITE_URL}/projects/${p.id}): ${summary}${live}`
  })

  const body = [
    `# ${profile.name}`,
    '',
    `> ${profile.headline}. ${profile.summary} ${profile.availability}`,
    '',
    '## Pages',
    `- [Resume](${SITE_URL}/resume): full resume as plain HTML (PDF: ${SITE_URL}${profile.resumePdf})`,
    `- [Projects](${SITE_URL}/projects): selected projects`,
    `- [How it\u2019s wired](${SITE_URL}/systems): simplified flows of four systems he built`,
    `- [Tech stack](${SITE_URL}/stack): where each technology was used`,
    `- [About](${SITE_URL}/about): background, skills and education`,
    `- [Contact](${SITE_URL}/contact): email and profile links`,
    '',
    '## Projects',
    ...pages,
    '',
    '## Experience',
    ...roles,
    '',
    '## Skills',
    ...skills.map((s) => `- ${s.group}: ${s.items.join(', ')}`),
    '',
    '## Education',
    ...education.map((e) => `- ${e.degree}, ${e.school}, ${e.years}`),
    '',
    '## Featured work',
    ...projectSummaries.map((p) => `- ${p.name}: ${p.line}`),
    '',
    '## Contact',
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.links.github}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    `- LeetCode: ${profile.links.leetcode}`,
    '',
  ].join('\n')

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
