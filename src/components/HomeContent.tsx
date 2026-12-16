'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { projects } from '@/data/projects'
import HeroBuildLog from '@/components/HeroBuildLog'
import EmailOff from '@/components/EmailOff'
import { Stories } from '@/components/DevDemos'
import { experiences } from '@/data/roles'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Eye,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react'

const featuredProjects = projects.slice(0, 3).map(project => ({
  ...project,
  live: project.liveLink,
  source: project.githubLink,
}))

export default function HomeContent() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [motionOff, setMotionOff] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [peekId, setPeekId] = useState<string | null>(null)
  const [current, setCurrent] = useState('')
  const [openRole, setOpenRole] = useState(experiences[0].company)
  const email = 'hello@vishwanathkarka.com'
  const emailSubject = 'Project enquiry'
  const emailBody = 'Hi Vishwanath,\n\nI would like to discuss a project or opportunity with you.\n\n'
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  // Header stays full at the top, then turns compact and blurred once the page scrolls.
  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 24)
      if (window.scrollY < 300) setCurrent('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlights the header link for the section being read.
  useEffect(() => {
    const owner: Record<string, string> = { work: 'work', debug: 'work', experience: 'experience', deeper: 'experience', about: 'about', contact: 'contact' }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting && window.scrollY >= 300) setCurrent(owner[entry.target.id]) }),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    Object.keys(owner).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  // Gentle scroll reveal for content below the fold. Skipped for reduced motion and Pause animations.
  useEffect(() => {
    if (motionOff || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const selector = '.portfolio-section .section-label, .portfolio-section .experience-intro, .projects-heading, .featured-project, .role, .stories, .about-layout, .deeper-grid, .contact-section > *'
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target) } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (el.classList.contains('reveal') || el.getBoundingClientRect().top <= window.innerHeight) return
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [motionOff])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = mailtoHref
    }
  }

  return (
    <main className={motionOff ? 'portfolio-page motion-off' : 'portfolio-page'} id="top">
      <div className="portfolio-grid" aria-hidden="true" />

      <header className={stuck ? 'portfolio-header portfolio-container is-stuck' : 'portfolio-header portfolio-container'}>
        <EmailOff>
          <a className="email-chip" href={mailtoHref}>
            <span className="email-chip-mark" />
            {email}
          </a>
        </EmailOff>

        <nav id="portfolio-navigation" className={menuOpen ? 'portfolio-nav is-open' : 'portfolio-nav'} aria-label="Main navigation">
          {[['work', 'Work'], ['experience', 'Experience'], ['about', 'About'], ['contact', 'Contact']].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={current === id ? 'is-current' : undefined} aria-current={current === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <button className="motion-toggle" type="button" aria-pressed={motionOff} onClick={() => setMotionOff(!motionOff)}>
            {motionOff ? 'Play animations' : 'Pause animations'}
          </button>
          <a className="resume-link" href="/Vishwanath-Reddy-Karka-Resume.pdf" target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          className="portfolio-menu"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="portfolio-hero portfolio-container">
        <div className="hero-copy">
          <div className="hero-status"><span /> Available for new opportunities</div>

          <h1 className="hero-title">
            I turn complex problems into <em>simple products,</em> built on clear thinking.
          </h1>

          <p className="hero-context">
            I work across founders, users and data, and pick up whatever the product needs next.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#work">View my work <ArrowDown size={16} /></a>
            <a className="secondary-action" href="#contact">Contact me <Mail size={16} aria-hidden="true" /></a>
            <a className="secondary-action" href="/Vishwanath-Reddy-Karka-Resume.pdf" target="_blank" rel="noreferrer">View résumé <FileText size={16} aria-hidden="true" /></a>
          </div>
          <p className="hero-target">Backend and applied AI engineer, open to roles in Hyderabad, Bengaluru or remote. Immediate joiner.</p>
        </div>

        <HeroBuildLog paused={motionOff} />

        <ul className="proof-strip" aria-label="Highlights">
          <li><strong>10M+</strong><span>downloads on the app whose backend I built</span></li>
          <li><strong>50%</strong><span>less time to onboard an AI model</span></li>
          <li><strong>10+</strong><span>admin CMS modules redesigned</span></li>
        </ul>
      </section>

      <section className="portfolio-section portfolio-container" id="work">
        <div className="section-label">
          <p>Selected work</p>
          <small>Featured projects</small>
        </div>

        <div className="projects-heading">
          <div>
            <h2>Products built to be useful, not just beautiful.</h2>
            <p>From the first interface to the final deployment, I turn real problems into clear, dependable digital products.</p>
          </div>
          <Link href="/projects">View more projects <ArrowRight size={15} /></Link>
        </div>

        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <article className={peekId === project.id ? 'featured-project is-peeking' : 'featured-project'} key={project.id}>
              <div className="featured-project-media">
                {project.live ? (
                  <a className="featured-project-image" href={project.live} target="_blank" rel="noreferrer">
                    <Image src={project.image!} alt={`${project.title} preview`} fill sizes="(max-width: 760px) 100vw, 62vw" />
                    <span className="featured-project-launch"><ArrowUpRight size={19} /></span>
                  </a>
                ) : (
                  <div className="featured-project-image">
                    <Image src={project.image!} alt={`${project.title} preview`} fill sizes="(max-width: 760px) 100vw, 62vw" />
                    {'status' in project && <span className="featured-project-status">{project.status}</span>}
                  </div>
                )}
                <div className="project-peek" aria-hidden={peekId === project.id ? undefined : true}>
                  <strong>{project.impact}</strong>
                  <ul>{project.caseStudy?.contribution.slice(0, 2).map((item) => <li key={item}>{item}</li>)}</ul>
                  <Link href={`/projects/${project.id}`} tabIndex={peekId === project.id ? 0 : -1}>Read the story <ArrowRight size={14} aria-hidden="true" /></Link>
                </div>
                <button
                  type="button"
                  className="peek-toggle"
                  aria-expanded={peekId === project.id}
                  aria-label={`Quick look at ${project.title}`}
                  onClick={() => setPeekId(peekId === project.id ? null : project.id)}
                >
                  <Eye size={14} aria-hidden="true" /> {peekId === project.id ? 'Close' : 'Quick look'}
                </button>
              </div>
              <div className="featured-project-copy">
                <small>0{index + 1} / {project.category}</small>
                <h3><Link href={`/projects/${project.id}`}>{project.title}</Link></h3>
                <p>{project.description}</p>
                <ul className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <p className="project-impact"><span aria-hidden="true" />{project.impact}</p>
                <div>
                  <Link href={`/projects/${project.id}`}>Project details <ArrowRight size={14} /></Link>
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">{project.liveLinkLabel || 'Live project'} <ArrowUpRight size={14} /></a>}
                  {project.source && <a href={project.source} target="_blank" rel="noreferrer">Source <Github size={14} /></a>}
                  {!project.live && !project.source && <span className="project-coming-soon">Coming soon</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section portfolio-container" id="debug">
        <div className="section-label">
          <p>Problems I solved</p>
          <small>Three stories</small>
        </div>
        <div className="experience-intro">
          <h2>The hard part was rarely the code itself.</h2>
          <p>Slow requests, billing and new AI models. Pick a story to see what I built and why.</p>
        </div>
        <Stories />
      </section>

      <section className="portfolio-section portfolio-container" id="experience">
        <div className="section-label">
          <p>Where I&apos;ve shipped</p>
          <small>2024 — Present</small>
        </div>

        <div className="experience-intro">
          <h2>Three teams, one habit: ship the thing people actually use.</h2>
          <p>OTT streaming, a social app with 10M+ downloads, AI SaaS and EV operations. Each role below leads with what I owned and the result.</p>
        </div>

        <div className="role-list">
          {experiences.map((experience, index) => {
            const open = openRole === experience.company
            const panel = `role-panel-${index}`
            return (
              <article className={open ? 'role is-open' : 'role'} key={experience.company}>
                <button type="button" className="role-head" aria-expanded={open} aria-controls={panel} onClick={() => setOpenRole(open ? '' : experience.company)}>
                  <span className="role-head-meta">
                    <time>{experience.period}</time>
                    <strong>{experience.company}</strong>
                    <small>{experience.role}</small>
                  </span>
                  <span className="role-head-title">{experience.owned}</span>
                  <span className="role-head-proof"><b>{experience.metric}</b><i>{experience.metricLabel}</i></span>
                  <ChevronDown className="role-chevron" size={18} aria-hidden="true" />
                </button>

                {/* Stays in the page HTML when collapsed, so search engines still read it. */}
                <div className="role-body" id={panel} hidden={!open}>
                  <div className="role-main">
                    <p>{experience.summary}</p>
                    <ul className="role-shipped" aria-label="What I shipped">
                      {experience.shipped.map((item) => <li key={item}>{item}</li>)}
                    </ul>

                    <ul className="role-top">{experience.points.slice(0, 3).map((point) => <li key={point}>{point}</li>)}</ul>

                    <details>
                      <summary>{experience.points.length > 3 ? `Show ${experience.points.length - 3} more` : 'Tech stack'} <ChevronDown size={15} aria-hidden="true" /></summary>
                      <div className="role-more">
                        <ul>{experience.points.slice(3).map((point) => <li key={point}>{point}</li>)}</ul>
                        <p className="experience-stack"><strong>Tech stack</strong> {experience.stack.join(', ')}</p>
                      </div>
                    </details>

                    <p className="role-links">
                      <a href={experience.website} target="_blank" rel="noreferrer">Visit {experience.company} <ArrowUpRight size={14} aria-hidden="true" /></a>
                      {experience.projectId && <Link href={`/projects/${experience.projectId}`}>Read the project case study <ArrowRight size={14} aria-hidden="true" /></Link>}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="portfolio-section portfolio-container" id="deeper">
        <div className="section-label">
          <p>Go deeper</p>
          <small>More detail on separate pages</small>
        </div>
        <ul className="deeper-grid">
          {[
            ['/systems', 'How it\u2019s wired', 'Four systems, step by step'],
            ['/stack', 'Where I\u2019ve used each tool', 'Every technology linked to the work'],
            ['/about', 'My story and skills', 'From diploma to product engineer'],
            ['/resume', 'Résumé', 'The full résumé as a page'],
          ].map(([href, title, note]) => (
            <li key={href}><Link href={href}><strong>{title}</strong><span>{note}</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>

      <section className="portfolio-section portfolio-container about-section" id="about">
        <div className="section-label">
          <p>About & capabilities</p>
          <small>Developer · Builder</small>
        </div>

        <div className="about-layout">
          <div className="about-copy">
            <h2>I care about the whole product, not just the code.</h2>
            <p>
              My journey started with WordPress in 2019 and grew into full-stack product development. Today I work across the complete product journey—from understanding the problem and planning the experience to designing, building, launching and improving the final product. I combine full-stack engineering with practical product thinking, UI/UX fundamentals and growth awareness.
            </p>
            <ol className="process" aria-label="How I take a product from idea to launch">
              {['Understand the problem', 'Plan the experience', 'Design it', 'Build it', 'Launch', 'Improve'].map((step) => <li key={step}>{step}</li>)}
            </ol>
            <Link href="/about">Read my story and skills <ArrowRight size={15} /></Link>
            <a href="/Vishwanath-Reddy-Karka-Resume.pdf" target="_blank" rel="noreferrer">Read my résumé <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="contact-section portfolio-container" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <p className="contact-kicker">Hiring for a product or engineering role?</p>
        <h2>Let&apos;s build something useful.</h2>
        <EmailOff><a className="contact-email" href={mailtoHref}>{email}</a></EmailOff>

        <div className="contact-links">
          <button type="button" onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy email'}</button>
          <EmailOff><a href={mailtoHref}><Mail size={15} /> Email</a></EmailOff>
          <a href="https://github.com/vishwanathkarka" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
          <a href="https://www.linkedin.com/in/vishwanathreddykarka/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
        </div>

        <footer>
          <span>Designed and built by Vishwanath Reddy</span>
          <span>Hyderabad, India</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </section>
    </main>
  )
}
