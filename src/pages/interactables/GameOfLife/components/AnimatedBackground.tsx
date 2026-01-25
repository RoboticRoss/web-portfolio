import React, { useEffect, useRef } from 'react'
import './AnimatedBackground.css'

export const AnimatedBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const squares: HTMLDivElement[] = []

    // Calculate grid size based on viewport
    const calculateGrid = () => {
      const cellSize = 60
      const cols = Math.ceil(window.innerWidth / cellSize) + 2
      const rows = Math.ceil(window.innerHeight / cellSize) + 2
      return { cols, rows, cellSize }
    }

    const createGrid = () => {
      // Clear existing squares
      squares.forEach(sq => sq.remove())
      squares.length = 0

      const { cols, rows, cellSize } = calculateGrid()
      container.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`
      container.style.gridTemplateRows = `repeat(${rows}, ${cellSize}px)`

      // Create grid of squares
      for (let i = 0; i < cols * rows; i++) {
        const square = document.createElement('div')
        square.className = 'bg-square'
        container.appendChild(square)
        squares.push(square)
      }
    }

    createGrid()

    // Function to randomly light up squares
    const lightUpSquare = () => {
      if (squares.length === 0) return
      const randomIndex = Math.floor(Math.random() * squares.length)
      const square = squares[randomIndex]
      
      // Skip if already lit
      if (parseFloat(square.style.opacity) > 0.1) return
      
      // Random intensity
      const intensity = 0.2 + Math.random() * 0.4
      square.style.opacity = intensity.toString()
      square.style.transform = 'scale(1.05)'
      
      // Fade out after a random duration
      const fadeDuration = 1500 + Math.random() * 2500
      setTimeout(() => {
        square.style.opacity = '0'
        square.style.transform = 'scale(1)'
      }, fadeDuration)
    }

    // Continuously light up random squares
    const interval = setInterval(() => {
      // Light up 3-6 squares at a time
      const count = 3 + Math.floor(Math.random() * 4)
      for (let i = 0; i < count; i++) {
        lightUpSquare()
      }
    }, 400)

    // Handle window resize
    const handleResize = () => {
      createGrid()
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
      squares.forEach(square => square.remove())
    }
  }, [])

  return <div ref={containerRef} className="animated-background" />
}

