import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import CardDeck from '../ui/CardDeck'
import brownLogo from '../../data/brownlogo.png'
import rawThrillsLogo from '../../data/rawthrillslogo.png'
import './About.css'

const About = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const trianglesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Create random triangles only on edges
    if (trianglesContainerRef.current) {
      const triangleCount = 12
      for (let i = 0; i < triangleCount; i++) {
        const triangle = document.createElement('div')
        triangle.className = 'floating-triangle'
        
        // Spawn only on edges - keep away from center (30-70% area)
        const edgePosition = Math.random()
        let left, top
        
        // Choose which edge to spawn on
        if (Math.random() > 0.5) {
          // Top or bottom edge
          left = Math.random() * 100
          top = edgePosition < 0.33 
            ? Math.random() * 20  // Top edge (0-20%)
            : 80 + Math.random() * 20 // Bottom edge (80-100%)
        } else {
          // Left or right edge
          left = edgePosition < 0.33
            ? Math.random() * 20  // Left edge (0-20%)
            : 80 + Math.random() * 20 // Right edge (80-100%)
          top = Math.random() * 100
        }
        
        triangle.style.setProperty('--left', `${left}%`)
        triangle.style.setProperty('--top', `${top}%`)
        
        // Random size (smaller for edge decoration)
        const size = Math.random() * 40 + 20
        triangle.style.setProperty('--size', `${size}px`)
        
        // Random animation delay
        const delay = Math.random() * 3
        triangle.style.setProperty('--delay', `${delay}s`)
        
        // Random duration
        const duration = Math.random() * 3 + 4
        triangle.style.setProperty('--duration', `${duration}s`)
        
        trianglesContainerRef.current.appendChild(triangle)
      }
    }
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="triangles-container" ref={trianglesContainerRef}></div>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a computer engineering student at Brown University who's passionate about game development 
              and the intersection of art and science. As a Head Teaching Assistant for CS15 (my favorite class!), 
              I get to help students discover the creative side of programming while constantly learning new 
              things myself.
            </p>
            <p>
              When I'm not coding or teaching, you'll find me working on game projects, editing videos, 
              tinkering with robotics, or experimenting with different artistic mediums. I love how each 
              discipline informs the others - my art background influences my UI design, my video work 
              teaches me about user experience, and my engineering skills let me build things that didn't 
              exist before.
            </p>
            <div className="experience-cards">
              <div className="experience-card">
                <div className="experience-logo">
                  <img src={brownLogo} alt="Brown University" />
                </div>
                <div className="experience-content">
                  <h3>Brown University</h3>
                  <p>Computer Engineering Student</p>
                  <p className="experience-description">
                    Pursuing a comprehensive curriculum in computer engineering, 
                    focusing on software systems, robotics, and interdisciplinary applications.
                  </p>
                  <Link to="/coursework" className="experience-link experience-link-button">View Coursework →</Link>
                </div>
              </div>
              
              <div className="experience-card">
                <div className="experience-logo">
                  <img src={rawThrillsLogo} alt="Raw Thrills" />
                </div>
                <div className="experience-content">
                  <h3>Raw Thrills</h3>
                  <p>Game Development Intern</p>
                  <p className="experience-description">
                    Led development of a full-scale 4v4 multiplayer arcade game alongside my fellow coworker Roosevelt Sinker, working directly with Eugene Jarvis (creator of Defender). 
                    Implemented AI players with complex decision graphs, and handled all creative aspects including 
                    vector graphics in Adobe Illustrator, sound design in Audacity, and visual effects.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CardDeck />
        </div>
      </div>
    </section>
  )
}

export default About
