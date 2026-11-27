import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'
import { principles, processSteps, projects, services } from '../data/siteData'

function SectionEyebrow({ children }) {
  return (
    <p className="section-eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  )
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function CountUp({ to, suffix = '' }) {
  const node = useRef(null)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0))

  useEffect(() => {
    const element = node.current
    if (!element || prefersReducedMotion()) return undefined

    let frame = 0
    let started = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return
        started = true
        const start = performance.now()
        const duration = 1500

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.round(to * eased))
          if (progress < 1) frame = window.requestAnimationFrame(tick)
        }

        frame = window.requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.45 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [to])

  return (
    <span ref={node}>
      {value}
      {suffix}
    </span>
  )
}

export function TrustStrip() {
  const items = [
    { icon: 'shield', title: 'Safety-led', text: 'Rigorous protocols on every site' },
    { icon: 'truck', title: 'Fleet-ready', text: 'Plant and people aligned to output' },
    { icon: 'clock', title: 'Schedule-focused', text: 'Disciplined delivery, shift by shift' },
    { icon: 'leaf', title: 'Rehabilitation-minded', text: 'Land restored with purpose' },
  ]

  return (
    <section className="trust-strip" aria-label="Our operating commitments">
      <div className="container trust-grid">
        {items.map((item) => (
          <div className="trust-item reveal" key={item.title}>
            <span className="trust-icon">
              <Icon name={item.icon} size={22} />
            </span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-copy reveal">
          <SectionEyebrow>Who we are</SectionEyebrow>
          <h2 className="section-title">
            Operationally stringent.
            <br />
            <em>Environmentally responsible.</em>
            <br />
            Optimally productive.
          </h2>
          <p className="section-lead">
            Boramanara is a mining and construction partner built around practical delivery. We
            combine disciplined operations with genuine care for the people, communities and land
            we work with.
          </p>
          <p className="section-body">
            We pride ourselves on leveraging every stakeholder&apos;s capability for better
            performance across our business and corporate operations — from the first cut to the
            final rehabilitation hand-over.
          </p>
          <ul className="principle-list">
            {principles.map((principle) => (
              <li key={principle}>
                <span className="principle-check">
                  <Icon name="check" size={14} />
                </span>
                {principle}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#approach">
            See how we work
            <Icon name="arrowRight" size={18} />
          </a>
        </div>

        <div className="about-visual reveal" style={{ '--delay': '120ms' }}>
          <div className="about-image-main">
            <img
              src="images/hero-rehabilitation.jpg"
              alt="Heavy machinery working across an open-cast mining site"
              loading="lazy"
            />
          </div>
          <div className="about-image-detail">
            <img
              src="images/hero-hauling.jpg"
              alt="Excavator loading material at a mine site"
              loading="lazy"
            />
          </div>
          <div className="about-float-card">
            <Icon name="leaf" size={22} />
            <p>Rehabilitation is part of the plan, not an afterthought.</p>
          </div>
          <span className="about-vertical-label">Field-driven · Site-tested</span>
        </div>
      </div>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <SectionEyebrow>What we do</SectionEyebrow>
            <h2 className="section-title">
              Capabilities that work <em>together.</em>
            </h2>
          </div>
          <p className="section-lead">
            One accountable team across mining, materials movement, supply and construction —
            aligned to keep your operation productive.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article
              className="service-card reveal"
              key={service.number}
              style={{ '--delay': `${(index % 4) * 70}ms` }}
            >
              <div className="service-card-top">
                <span className="service-icon">
                  <Icon name={service.icon} size={25} />
                </span>
                <span className="service-number">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-arrow" aria-hidden="true">
                <Icon name="arrowUpRight" size={19} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <SectionEyebrow>Selected work</SectionEyebrow>
            <h2 className="section-title">
              Projects with <em>purpose.</em>
            </h2>
          </div>
          <p className="section-lead">
            Real sites, real constraints and measurable outcomes. Here are a few examples of the
            work we are known for.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className="project-card reveal"
              key={project.number}
              style={{ '--delay': `${index * 90}ms` }}
            >
              <div className="project-image">
                <img src={project.image} alt="" loading="lazy" />
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-body">
                <p className="project-location">
                  <Icon name="pin" size={15} />
                  {project.location}
                </p>
                <h3>{project.title}</h3>
                <p className="project-text">{project.text}</p>
                <div className="project-footer">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contact" aria-label={`Enquire about ${project.title}`}>
                    <Icon name="arrowUpRight" size={20} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ApproachSection() {
  return (
    <section id="approach" className="approach-section">
      <div className="approach-image" aria-hidden="true" />
      <div className="container approach-grid">
        <div className="approach-copy reveal">
          <SectionEyebrow>Our approach</SectionEyebrow>
          <h2 className="section-title section-title-light">
            Changing the way people think of <em>mining &amp; construction.</em>
          </h2>
          <p className="section-lead section-lead-light">
            Responsible operations are not a separate department. They are built into how we plan,
            mobilise, execute and hand back every site.
          </p>
          <blockquote className="approach-quote">
            <Icon name="quote" size={30} />
            <p>
              We place significant emphasis on rehabilitation — restoring land to its natural
              state after mining operations conclude.
            </p>
          </blockquote>
        </div>

        <ol className="process-list">
          {processSteps.map((step, index) => (
            <li
              className="process-step reveal"
              key={step.number}
              style={{ '--delay': `${index * 90}ms` }}
            >
              <span className="process-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function StatsSection() {
  const stats = [
    { value: 3, suffix: '', label: 'Core service divisions', note: 'Mining, supply, engineering' },
    { value: 7, suffix: '', label: 'Connected service lines', note: 'From pit face to hand-over' },
    { value: 100, suffix: '%', label: 'Rehabilitation commitment', note: 'Built into every project' },
  ]

  return (
    <section className="stats-section">
      <div className="container stats-grid">
        <div className="stats-intro reveal">
          <SectionEyebrow>By the numbers</SectionEyebrow>
          <h2 className="section-title">
            Focused scope. <em>Full commitment.</em>
          </h2>
          <p>
            A compact, connected operation designed to keep work moving and accountability clear.
          </p>
        </div>
        {stats.map((stat, index) => (
          <div
            className="stat reveal"
            key={stat.label}
            style={{ '--delay': `${index * 90}ms` }}
          >
            <strong>
              <CountUp to={stat.value} suffix={stat.suffix} />
            </strong>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-note">{stat.note}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function SustainabilitySection() {
  return (
    <section id="sustainability" className="sustainability-section">
      <div className="sustainability-bg" aria-hidden="true" />
      <div className="container sustainability-content reveal">
        <SectionEyebrow>Sustainability &amp; ESG</SectionEyebrow>
        <h2 className="section-title section-title-light">
          We don&apos;t just extract. <em>We restore.</em>
        </h2>
        <p className="section-lead section-lead-light">
          Transparent governance, local community engagement and disciplined environmental practice
          guide how we operate — long after the last load leaves site.
        </p>
        <div className="sustainability-points">
          <div>
            <Icon name="shield" size={21} />
            <p>Transparent, accountable governance</p>
          </div>
          <div>
            <Icon name="leaf" size={21} />
            <p>Environmental responsibility in practice</p>
          </div>
          <div>
            <Icon name="spark" size={21} />
            <p>Value for the communities we serve</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CareersSection() {
  return (
    <section className="careers-section">
      <div className="container careers-inner reveal">
        <div>
          <SectionEyebrow>Careers</SectionEyebrow>
          <h2 className="section-title">
            Build something that <em>outlasts the shift.</em>
          </h2>
          <p className="section-body">
            Join a team that takes pride in capable equipment, careful planning and work that leaves
            a positive mark on the land.
          </p>
        </div>
        <a
          className="button button-dark"
          href="mailto:office@boramanara.co.za?subject=Careers%20enquiry"
        >
          Talk to us about careers
          <Icon name="arrowUpRight" size={18} />
        </a>
      </div>
    </section>
  )
}
