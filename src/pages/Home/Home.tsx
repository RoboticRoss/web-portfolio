import React, { useEffect } from 'react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import FloatingSpheres from '../../components/ui/FloatingSpheres'
import ScrollArtifacts from '../../components/ui/ScrollArtifacts'
import Hero from '../../components/sections/Hero'
import About from '../../components/sections/About'
import Projects from '../../components/sections/Projects'
import Contact from '../../components/sections/Contact'

const Home = () => {
  useEffect(() => {
    const sections = [
      { id: 'home', title: 'Home | Ross Goldbaum' },
      { id: 'about', title: 'About Me | Ross Goldbaum' },
      { id: 'projects', title: 'Projects | Ross Goldbaum' },
      { id: 'contact', title: 'Contact | Ross Goldbaum' }
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = sections.find((s) => s.id === entry.target.id)
            if (section) {
              document.title = section.title
            }
          }
        })
      },
      { threshold: 0.5 }
    )

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sillyTitles = [
      'CLICK ME IM A COOL PORTFOLIO',
      'HEY COME BACK!',
      'DONT LEAVE ME HERE',
      'IM SO COOL PLS LOOK',
      'YOURE MISSING OUT',
      'COME BACK TO ME',
      'IM BORED WITHOUT YOU',
      'PLS COME BACK',
      'I HAVE COOL STUFF',
      'DONT GO TO YOUTUBE',
      'IM MORE INTERESTING',
      'COME BACK NOW!'
    ]

    let titleInterval: ReturnType<typeof setInterval>
    let currentIndex = 0

    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Tab is hidden, start cycling silly titles
        titleInterval = setInterval(() => {
          document.title = sillyTitles[currentIndex]
          currentIndex = (currentIndex + 1) % sillyTitles.length
        }, 1000)
      } else {
        // Tab is visible, stop cycling and restore normal title
        if (titleInterval) {
          clearInterval(titleInterval)
        }
        // Restore the current section title
        const currentSection = document.querySelector('section[id]')
        if (currentSection) {
          const sectionId = currentSection.id
          const titles: { [key: string]: string } = {
            'home': 'Home | Ross Goldbaum',
            'about': 'About Me | Ross Goldbaum',
            'projects': 'Projects | Ross Goldbaum',
            'contact': 'Contact | Ross Goldbaum'
          }
          document.title = titles[sectionId] || 'Ross Goldbaum'
        }
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (titleInterval) {
        clearInterval(titleInterval)
      }
    }
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main>
        <FloatingSpheres />
        <ScrollArtifacts />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Home

