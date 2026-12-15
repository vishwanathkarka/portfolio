import type { ProjectStory as Story } from '@/data/stories'

// Server-rendered so the story text is in the initial HTML for crawlers.
export default function ProjectStory({ story, title }: { story: Story; title: string }) {
  return (
    <section
      aria-labelledby="project-story-heading"
      className="mx-auto w-full max-w-4xl px-4 sm:px-12 pb-24"
      style={{ fontFamily: 'var(--font-hk-grotesk)' }}
    >
      <h2 id="project-story-heading" className="text-2xl sm:text-3xl font-semibold text-neutral-100 tracking-tight mb-2">
        The story of {title}
      </h2>
      {story.sections.map((section) => (
        <div key={section.heading} className="py-6 border-t border-neutral-800 first:border-t-0">
          <h3 className="text-lg sm:text-xl font-semibold text-neutral-100 mb-3">{section.heading}</h3>
          <div className="space-y-4 text-neutral-400 leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
