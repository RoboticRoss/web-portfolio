import React, { useEffect, useRef } from 'react'
import './ScrollReactiveOrbs.css'

interface Orb {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  targetX: number
  targetY: number
  color: string
  opacity: number
  baseOpacity: number
  spring: number
  damping: number
  logo: string
}

const ScrollReactiveOrbs = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrollRef = useRef({ lastScrollY: 0, velocity: 0, acceleration: 0 })
  const orbsRef = useRef<Orb[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    // Use ResizeObserver to handle canvas size changes
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas()
    })
    resizeObserver.observe(canvas)

    // Initialize orbs with tech logos
    const logos = [
      '⚛️', // React
      '🔷', // TypeScript
      '🟢', // Node.js
      '⚡', // Vite
      '🐍', // Python
      '☕', // Java
      '💎', // Ruby
      '🦀', // Rust
      '🐘', // PHP
      '📦', // NPM
      '🎨', // CSS
      '📱', // Mobile
    ]

    const colors = ['#5B8FC5', '#6B9FC5', '#C9A961', '#8B9FA8', '#9FB3C7', '#667EEA']
    
    const orbs: Orb[] = []
    for (let i = 0; i < 3; i++) {
      const bottomBandY = canvas.height - (Math.random() * 100 + 80) // keep near bottom
      const spawnX = Math.random() * canvas.width
      const spawnY = bottomBandY
      orbs.push({
        x: spawnX,
        y: spawnY,
        size: Math.random() * 50 + 90, // bigger orbs
        speedX: 0,
        speedY: 0,
        targetX: spawnX, // start with no displacement to avoid initial sway
        targetY: spawnY,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.3 + 0.5,
        baseOpacity: Math.random() * 0.3 + 0.5,
        spring: 0.008 + Math.random() * 0.008, // even gentler spring
        damping: 0.99 + Math.random() * 0.006, // higher damping
        logo: logos[Math.floor(Math.random() * logos.length)]
      })
    }
    orbsRef.current = orbs

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const deltaY = currentScrollY - scrollRef.current.lastScrollY
      
      // Calculate velocity with smoothing
      scrollRef.current.velocity = deltaY * 0.1 + scrollRef.current.velocity * 0.9
      scrollRef.current.acceleration = Math.abs(scrollRef.current.velocity) * 0.5
      scrollRef.current.lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    let animationFrame: number

    const animate = () => {
      if (!canvas || !ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      orbsRef.current.forEach((orb, index) => {
        // Update target position based on scroll velocity (subtle)
        const scrollInfluence = Math.min(scrollRef.current.acceleration * 0.015, 0.25)
        const randomOffsetX = (Math.random() - 0.5) * scrollInfluence * 6
        const randomOffsetY = (Math.random() - 0.5) * scrollInfluence * 3
        
        orb.targetX += randomOffsetX
        orb.targetY += randomOffsetY

        // Keep targets within bounds (horizontally full width, vertically bottom band only)
        orb.targetX = Math.max(80, Math.min(canvas.width - 80, orb.targetX))
        const minY = Math.max(80, canvas.height - 180)
        const maxY = Math.max(minY + 40, canvas.height - 60)
        orb.targetY = Math.max(minY, Math.min(maxY, orb.targetY))

        // Spring physics
        const forceX = (orb.targetX - orb.x) * orb.spring
        const forceY = (orb.targetY - orb.y) * orb.spring

        orb.speedX += forceX
        orb.speedY += forceY

        // Apply damping
        orb.speedX *= orb.damping
        orb.speedY *= orb.damping

        // Clamp max speed to avoid big initial swings
        const maxSpeed = 1.2
        const speedMag = Math.hypot(orb.speedX, orb.speedY)
        if (speedMag > maxSpeed) {
          const scale = maxSpeed / speedMag
          orb.speedX *= scale
          orb.speedY *= scale
        }

        // Update position
        orb.x += orb.speedX
        orb.y += orb.speedY

        // Keep within bounds with soft collision
        if (orb.x < 0) {
          orb.x = 0
          orb.speedX *= -0.8
        }
        if (orb.x > canvas.width) {
          orb.x = canvas.width
          orb.speedX *= -0.8
        }
        // Constrain motion to bottom band vertically
        const minBandY = Math.max(80, canvas.height - 180)
        const maxBandY = Math.max(minBandY + 40, canvas.height - 60)
        if (orb.y < minBandY) {
          orb.y = minBandY
          orb.speedY *= -0.6
        }
        if (orb.y > maxBandY) {
          orb.y = maxBandY
          orb.speedY *= -0.6
        }

        // Update opacity based on scroll speed
        const scrollOpacity = Math.min(scrollRef.current.acceleration * 0.04, 0.15)
        orb.opacity = orb.baseOpacity + scrollOpacity

        // Draw orb
        ctx.save()
        ctx.globalAlpha = orb.opacity
        
        // Draw background circle
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.size / 2, 0, Math.PI * 2)
        ctx.fillStyle = orb.color
        ctx.fill()
        
        // Draw border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
        ctx.lineWidth = 2
        ctx.stroke()

        // Draw logo
        ctx.fillStyle = 'white'
        ctx.font = `${orb.size * 0.4}px Arial`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(orb.logo, orb.x, orb.y)

        ctx.restore()

        // Draw connections between nearby orbs
        orbsRef.current.slice(index + 1).forEach(otherOrb => {
          const dx = otherOrb.x - orb.x
          const dy = otherOrb.y - orb.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const opacity = (1 - distance / 150) * 0.2 * (1 + scrollRef.current.acceleration * 0.1)
            ctx.strokeStyle = `rgba(74, 111, 165, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(orb.x, orb.y)
            ctx.lineTo(otherOrb.x, otherOrb.y)
            ctx.stroke()
          }
        })
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('scroll', handleScroll)
      resizeObserver.disconnect()
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="scroll-reactive-orbs"
    />
  )
}

export default ScrollReactiveOrbs
