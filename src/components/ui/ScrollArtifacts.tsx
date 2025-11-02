import React, { useEffect, useRef } from 'react'
import './ScrollArtifacts.css'

const ScrollArtifacts = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const lastScrollRef = useRef(0)
  const scrollVelocityRef = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      scrollVelocityRef.current = currentScrollY - lastScrollRef.current
      lastScrollRef.current = currentScrollY

      // Normalize scroll velocity (0 to 1)
      const normalizedVelocity = Math.min(Math.abs(scrollVelocityRef.current) / 15, 1)

      // Update artifacts opacity based on scroll speed
      if (containerRef.current) {
        containerRef.current.style.setProperty('--scroll-intensity', normalizedVelocity.toString())
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    // Create triangular artifacts dynamically
    const leftArtifacts = containerRef.current?.querySelector('.left-artifacts')
    const rightArtifacts = containerRef.current?.querySelector('.right-artifacts')

    // Create more artifacts at different positions
    const artifactCount = 15
    
    for (let i = 0; i < artifactCount; i++) {
      // Left side artifacts
      const leftArtifact = document.createElement('div')
      leftArtifact.className = 'triangle-artifact'
      const verticalPos = (i / artifactCount) * 100
      const delay = (i * 0.1)
      leftArtifact.style.setProperty('--delay', `${delay}s`)
      leftArtifact.style.setProperty('--position', `${verticalPos}%`)
      leftArtifacts?.appendChild(leftArtifact)

      // Right side artifacts
      const rightArtifact = document.createElement('div')
      rightArtifact.className = 'triangle-artifact'
      rightArtifact.style.setProperty('--delay', `${delay}s`)
      rightArtifact.style.setProperty('--position', `${verticalPos}%`)
      rightArtifacts?.appendChild(rightArtifact)
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div ref={containerRef} className="scroll-artifacts">
      <div className="left-artifacts"></div>
      <div className="right-artifacts"></div>
    </div>
  )
}

export default ScrollArtifacts

