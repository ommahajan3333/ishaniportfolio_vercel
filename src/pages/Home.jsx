import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import About from '../components/About.jsx'
import ValueProposition from '../components/ValueProposition.jsx'
import ContactSection from '../components/ContactSection.jsx'
import Footer from '../components/Footer.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Home() {
  const { state } = useLocation()
  useReveal()

  // Arriving from a project page ("Back to work") or from the navbar on another page:
  // jump to the requested section.
  useEffect(() => {
    const id = state?.scrollTo
    if (!id) return undefined
    const t = setTimeout(() => {
      if (id === 'top') window.scrollTo({ top: 0, behavior: 'instant' })
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => clearTimeout(t)
  }, [state])

  return (
    <main>
      <Hero />
      <ProjectsSection />
      <About />
      <ValueProposition />
      <ContactSection />
      <Footer />
    </main>
  )
}
