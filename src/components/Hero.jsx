import { useCallback, useEffect, useState } from 'react'
import Icon from './Icons'
import { heroSlides } from '../data/siteData'

const SLIDE_DURATION = 7000

export default function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = heroSlides[active]

  const goTo = useCallback((index) => {
    setActive((index + heroSlides.length) % heroSlides.length)
  }, [])

  const step = useCallback(
    (direction) => {
      setActive((current) => (current + direction + heroSlides.length) % heroSlides.length)
    },
    [],
  )

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % heroSlides.length)
    }, SLIDE_DURATION)
    return () => window.clearTimeout(timer)
  }, [active, paused])

  return (
    <section
      id="home"
      className="hero"
      aria-label="Featured mining and construction capabilities"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((item, index) => (
          <div
            key={item.id}
            className={`hero-slide${index === active ? ' is-active' : ''}`}
          >
            <img src={item.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div
        id="hero-slide-panel"
        className="hero-inner container"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="hero-copy" key={slide.id}>
          <p className="hero-eyebrow">
            <span aria-hidden="true" />
            {slide.category}
          </p>
          <h1>
            {slide.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero-description">{slide.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">
              Explore our services
              <Icon name="arrowRight" size={18} />
            </a>
            <a className="button button-ghost" href="#projects">
              View projects
              <Icon name="arrowUpRight" size={17} />
            </a>
          </div>
        </div>

        <aside className="hero-project-card" key={`project-${slide.id}`}>
          <div className="hero-project-top">
            <span className="hero-project-number">{slide.number}</span>
            <span>Featured work</span>
          </div>
          <p>{slide.project}</p>
          <div className="hero-project-metric">
            <strong>{slide.metric}</strong>
            <span>{slide.metricLabel}</span>
          </div>
        </aside>
      </div>

      <div className="hero-controls container">
        <div className="hero-tabs" role="tablist" aria-label="Featured slides">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls="hero-slide-panel"
              className={`hero-tab${index === active ? ' is-active' : ''}`}
              onClick={() => goTo(index)}
            >
              <span>{item.number}</span>
              <span className="hero-tab-label">{item.category.split(' & ')[0]}</span>
            </button>
          ))}
        </div>
        <div className="hero-arrows">
          <button type="button" aria-label="Previous slide" onClick={() => step(-1)}>
            <Icon name="chevronLeft" size={20} />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => step(1)}>
            <Icon name="chevronRight" size={20} />
          </button>
        </div>
      </div>

      <div className="hero-progress" aria-hidden="true">
        <span key={slide.id} style={{ animationDuration: `${SLIDE_DURATION}ms` }} />
      </div>

      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
