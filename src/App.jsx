import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Footer from './components/Footer'
import {
  AboutSection,
  ApproachSection,
  CareersSection,
  ProjectsSection,
  ServicesSection,
  StatsSection,
  SustainabilitySection,
  TrustStrip,
} from './components/Sections'
import './App.css'

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <span id="top" />
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ApproachSection />
        <StatsSection />
        <SustainabilitySection />
        <CareersSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
