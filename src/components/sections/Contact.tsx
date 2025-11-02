import React, { useEffect, useRef } from 'react'
import './Contact.css'

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const squaresContainerRef = useRef<HTMLDivElement>(null)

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
    // Create random squares only on edges
    if (squaresContainerRef.current) {
      const squareCount = 15
      for (let i = 0; i < squareCount; i++) {
        const square = document.createElement('div')
        square.className = 'floating-square'
        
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
        
        square.style.setProperty('--left', `${left}%`)
        square.style.setProperty('--top', `${top}%`)
        
        // Random size (smaller for edge decoration)
        const size = Math.random() * 30 + 15
        square.style.setProperty('--size', `${size}px`)
        
        // Random animation delay
        const delay = Math.random() * 4
        square.style.setProperty('--delay', `${delay}s`)
        
        // Random duration
        const duration = Math.random() * 4 + 6
        square.style.setProperty('--duration', `${duration}s`)
        
        squaresContainerRef.current.appendChild(square)
      }
    }
  }, [])

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="squares-container" ref={squaresContainerRef}></div>
          <div className="container">
            <h2 className="section-title">Let's get in contact!</h2>
        
        <div className="contact-content">
          <div className="contact-buttons">
            <a 
              href="mailto:ross_goldbaum@brown.edu" 
              className="contact-button contact-button-email"
            >
              <span className="contact-button-text">
                <span className="contact-button-label">Email</span>
                <span className="contact-button-value">ross_goldbaum@brown.edu</span>
              </span>
            </a>
            
            <a 
              href="https://github.com/RoboticRoss" 
              className="contact-button contact-button-github"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="contact-button-text">
                <span className="contact-button-label">GitHub</span>
                <span className="contact-button-value">@RoboticRoss</span>
              </span>
            </a>
            
            <a 
              href="https://www.linkedin.com/in/ross-goldbaum-8b8643307/" 
              className="contact-button contact-button-linkedin"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="contact-button-text">
                <span className="contact-button-label">LinkedIn</span>
                <span className="contact-button-value">Connect</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

