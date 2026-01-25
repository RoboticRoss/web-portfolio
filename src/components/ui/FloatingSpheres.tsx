import React, { useEffect, useRef } from 'react'
import './FloatingSpheres.css'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  shape: 'triangle' | 'square' | 'pentagon' | 'hexagon' | 'octagon'
  rotation: number
  rotationSpeed: number
  vertices: number
  fadeDirection: number
  fadeSpeed: number
  baseOpacity: number
}

const FloatingSpheres = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const particles: Particle[] = []
    const stars: Particle[] = []
    const colors = ['#5B8FC5', '#6B9FC5', '#C9A961', '#8B9FA8', '#9FB3C7']
    
    const hexToRgb = (hex: string): string => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      if (!result) return '102, 126, 234'
      const r = parseInt(result[1], 16)
      const g = parseInt(result[2], 16)
      const b = parseInt(result[3], 16)
      return `${r}, ${g}, ${b}`
    }
    
           function checkCollision(p1: Particle, p2: Particle): boolean {
             const distance = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2)
             const minDistance = p1.size + p2.size
             return distance < minDistance
           }

           function initializeParticles() {
             if (!canvas || !ctx) return
             
             // Create lots of polygons - no spheres!
             const shapes = ['triangle', 'square', 'hexagon', 'pentagon', 'octagon'] as const
             const maxAttempts = 100
             
             for (let i = 0; i < 80; i++) {
               let placed = false
               let attempts = 0
               
               while (!placed && attempts < maxAttempts) {
                 const shapeType = shapes[Math.floor(Math.random() * shapes.length)]
                 let sides = 3
                 if (shapeType === 'triangle') sides = 3
                 else if (shapeType === 'square') sides = 4
                 else if (shapeType === 'pentagon') sides = 5
                 else if (shapeType === 'hexagon') sides = 6
                 else if (shapeType === 'octagon') sides = 8
                 
                 const baseOpacity = Math.random() * 0.3 + 0.3
                 const newParticle: Particle = {
                   x: Math.random() * canvas.width,
                   y: Math.random() * canvas.height,
                   size: Math.random() * 50 + 20,
                   speedX: (Math.random() - 0.5) * (Math.random() * 2 + 0.5), // Different random speeds
                   speedY: (Math.random() - 0.5) * (Math.random() * 2 + 0.5),
                   opacity: baseOpacity,
                   color: colors[Math.floor(Math.random() * colors.length)],
                   shape: shapeType,
                   rotation: Math.random() * Math.PI * 2,
                   rotationSpeed: (Math.random() - 0.5) * 0.08,
                   vertices: sides,
                   fadeDirection: Math.random() > 0.5 ? 1 : -1,
                   fadeSpeed: 0.00005,
                   baseOpacity: baseOpacity
                 }
                 
                 // Check collision with existing particles
                 let collides = false
                 for (const existingParticle of particles) {
                   if (checkCollision(newParticle, existingParticle)) {
                     collides = true
                     break
                   }
                 }
                 
                 if (!collides) {
                   particles.push(newParticle)
                   placed = true
                 }
                 attempts++
               }
             }
      
      // Create stars
      for (let i = 0; i < 100; i++) {
        const starBaseOpacity = Math.random() * 0.6 + 0.2
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.2,
          speedY: (Math.random() - 0.5) * 0.2,
          opacity: starBaseOpacity,
          color: '#ffffff',
          shape: 'triangle',
          rotation: 0,
          rotationSpeed: 0,
          vertices: 3,
          fadeDirection: Math.random() > 0.5 ? 1 : -1,
          fadeSpeed: 0.00008,
          baseOpacity: starBaseOpacity
        })
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animationFrame: number

    function startAnimation() {
      if (!canvas || !ctx) return
      
      function drawPolygon(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, sides: number, rotation: number, style: string) {
        ctx.beginPath()
        for (let i = 0; i < sides; i++) {
          const angle = (Math.PI * 2 * i) / sides + rotation
          const px = x + Math.cos(angle) * size
          const py = y + Math.sin(angle) * size
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        
        ctx.strokeStyle = style
        ctx.lineWidth = 1
        ctx.stroke()
      }
      
      function loop() {
        if (!canvas || !ctx) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw stars first - as tiny wireframe triangles
        stars.forEach((star) => {
          // Fade out animation
          star.opacity -= star.fadeSpeed
          
          // When fully faded, respawn from edge
          if (star.opacity <= 0) {
            star.opacity = star.baseOpacity
            
            // Spawn from random edge
            const edge = Math.floor(Math.random() * 4)
            if (edge === 0) {
              // Top edge
              star.x = Math.random() * canvas.width
              star.y = 0
            } else if (edge === 1) {
              // Right edge
              star.x = canvas.width
              star.y = Math.random() * canvas.height
            } else if (edge === 2) {
              // Bottom edge
              star.x = Math.random() * canvas.width
              star.y = canvas.height
            } else {
              // Left edge
              star.x = 0
              star.y = Math.random() * canvas.height
            }
          }
          
          // Update position
          star.x += star.speedX
          star.y += star.speedY

          // Wrap around
          if (star.x < 0) star.x = canvas.width
          if (star.x > canvas.width) star.x = 0
          if (star.y < 0) star.y = canvas.height
          if (star.y > canvas.height) star.y = 0

          // Draw tiny wireframe star
          const rgb = '255, 255, 255'
          const colorStyle = `rgba(${rgb}, ${star.opacity})`
          drawPolygon(ctx, star.x, star.y, star.size * 2, 3, star.rotation, colorStyle)
        })

               particles.forEach((particle, index) => {
                 // Fade out and respawn animation
                 particle.opacity -= particle.fadeSpeed
                 
                 // When fully faded, respawn from edge
                 if (particle.opacity <= 0) {
                   particle.opacity = particle.baseOpacity
                   
                   // Spawn from random edge
                   const edge = Math.floor(Math.random() * 4)
                   if (edge === 0) {
                     // Top edge
                     particle.x = Math.random() * canvas.width
                     particle.y = 0
                   } else if (edge === 1) {
                     // Right edge
                     particle.x = canvas.width
                     particle.y = Math.random() * canvas.height
                   } else if (edge === 2) {
                     // Bottom edge
                     particle.x = Math.random() * canvas.width
                     particle.y = canvas.height
                   } else {
                     // Left edge
                     particle.x = 0
                     particle.y = Math.random() * canvas.height
                   }
                   
                   // Reset speed
                   particle.speedX = (Math.random() - 0.5) * (Math.random() * 2 + 0.5)
                   particle.speedY = (Math.random() - 0.5) * (Math.random() * 2 + 0.5)
                 }
                 
                 // Mouse interaction - faster repulsion
                 const dx = mouseRef.current.x - particle.x
                 const dy = mouseRef.current.y - particle.y
                 const distance = Math.sqrt(dx * dx + dy * dy)
                 
                 if (distance < 300) {
                   const force = (300 - distance) / 300
                   particle.speedX += (dx / distance) * force * 0.15  // Faster away from mouse
                   particle.speedY += (dy / distance) * force * 0.15
                 }

                 // Collision detection with other particles
                 particles.forEach((otherParticle, otherIndex) => {
                   if (index !== otherIndex) {
                     const dx = particle.x - otherParticle.x
                     const dy = particle.y - otherParticle.y
                     const distance = Math.sqrt(dx * dx + dy * dy)
                     const minDistance = particle.size + otherParticle.size
                     
                     if (distance < minDistance && distance > 0) {
                       // Separate particles
                       const angle = Math.atan2(dy, dx)
                       const overlap = minDistance - distance
                       const separationX = Math.cos(angle) * overlap * 0.5
                       const separationY = Math.sin(angle) * overlap * 0.5
                       
                       particle.x += separationX
                       particle.y += separationY
                       otherParticle.x -= separationX
                       otherParticle.y -= separationY
                       
                       // Add slight push
                       const pushForce = 0.2
                       particle.speedX += Math.cos(angle) * pushForce
                       particle.speedY += Math.sin(angle) * pushForce
                       otherParticle.speedX -= Math.cos(angle) * pushForce
                       otherParticle.speedY -= Math.sin(angle) * pushForce
                     }
                   }
                 })

                 // Update position
                 particle.x += particle.speedX
                 particle.y += particle.speedY
                 particle.rotation += particle.rotationSpeed

                 // Bounce off walls
                 if (!canvas || !ctx) return
                 if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -0.8
                 if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -0.8

                 // Keep within bounds
                 particle.x = Math.max(0, Math.min(canvas.width, particle.x))
                 particle.y = Math.max(0, Math.min(canvas.height, particle.y))

                 // Friction
                 particle.speedX *= 0.98
                 particle.speedY *= 0.98

                 // Draw wireframe polygon
                 const rgb = hexToRgb(particle.color)
                 const colorStyle = `rgba(${rgb}, ${particle.opacity})`

                 ctx.save()
                 ctx.translate(particle.x, particle.y)
                 ctx.rotate(particle.rotation)

                 // Draw all as wireframe polygons
                 drawPolygon(ctx, 0, 0, particle.size, particle.vertices, 0, colorStyle)

                 ctx.restore()
               })

               // Draw connections - only bright when mouse is nearby
               particles.forEach((p1, i) => {
                 particles.slice(i + 1).forEach((p2) => {
                   const dx = p2.x - p1.x
                   const dy = p2.y - p1.y
                   const distance = Math.sqrt(dx * dx + dy * dy)

                   if (distance < 200) {
                     // Check distance from mouse to midpoint of connection
                     const midX = (p1.x + p2.x) / 2
                     const midY = (p1.y + p2.y) / 2
                     const mouseDx = mouseRef.current.x - midX
                     const mouseDy = mouseRef.current.y - midY
                     const mouseDistance = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy)
                     
                     // Only brighten connections near mouse (within 150px)
                     const mouseProximity = Math.max(0, 1 - mouseDistance / 150)
                     const baseOpacity = 0.1
                     const brightness = 0.5 * mouseProximity
                     const opacity = baseOpacity + brightness * (1 - distance / 200)
                     const lineWidth = 1 + mouseProximity * 1.5
                     
                     ctx.strokeStyle = `rgba(74, 111, 165, ${opacity})`
                     ctx.lineWidth = lineWidth
                     ctx.beginPath()
                     ctx.moveTo(p1.x, p1.y)
                     ctx.lineTo(p2.x, p2.y)
                     ctx.stroke()
                   }
                 })
               })

        animationFrame = requestAnimationFrame(loop)
      }

      animationFrame = requestAnimationFrame(loop)
    }

    initializeParticles()
    startAnimation()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="floating-spheres"
    />
  )
}

export default FloatingSpheres
