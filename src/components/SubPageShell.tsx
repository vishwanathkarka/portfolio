import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

// Same look as the home page, for the deeper pages (/systems, /stack).
export default function SubPageShell({ label, small, title, intro, children }: { label: string; small: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="portfolio-page sub-page">
      <div className="portfolio-grid" aria-hidden="true" />
      <header className="portfolio-header portfolio-container">
        <Link className="email-chip" href="/"><ArrowLeft size={14} aria-hidden="true" /> Back to home</Link>
        <nav className="portfolio-nav" aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/about">About</Link>
          <Link href="/#contact">Contact</Link>
          <Link className="resume-link" href="/resume">Résumé</Link>
        </nav>
      </header>
      <section className="portfolio-section portfolio-container">
        <div className="section-label"><p>{label}</p><small>{small}</small></div>
        <div className="experience-intro">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {children}
      </section>
    </main>
  )
}
