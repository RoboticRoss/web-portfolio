import React, { useEffect, useRef } from 'react'
import './Hero.css'

const Hero = () => {
  const textRef = useRef<HTMLDivElement>(null)
  const typingRef = useRef<HTMLDivElement>(null)
  const splashRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const splashTimeout: ReturnType<typeof setTimeout> = setTimeout(() => {
      if (splashRef.current) {
        splashRef.current.style.display = 'none'
      }
    }, 100)

    return () => {
      if (splashTimeout) clearTimeout(splashTimeout)
    }
  }, [])

  useEffect(() => {
    let currentText = ''
    let isDeleting = false
    let splashTimeout: ReturnType<typeof setTimeout>

    const typeWelcomeBack = () => {
      if (!splashRef.current) return

      if (isDeleting && currentText.length === 0) {
        // Finished deleting greeting, fade out splash
        splashRef.current.style.opacity = '0'
        splashTimeout = setTimeout(() => {
          if (splashRef.current) {
            splashRef.current.style.display = 'none'
          }
        }, 500)
      } else if (isDeleting) {
        // Delete greeting character by character
        currentText = currentText.substring(0, currentText.length - 1)
        if (splashRef.current) {
          splashRef.current.querySelector('.splash-greeting')!.textContent = currentText
        }
        splashTimeout = setTimeout(typeWelcomeBack, 30)
      } else {
        // Type "welcome back!!!"
        const welcomeText = 'welcome back!!!'
        if (currentText.length < welcomeText.length) {
          currentText = welcomeText.substring(0, currentText.length + 1)
          if (splashRef.current) {
            splashRef.current.querySelector('.splash-greeting')!.textContent = currentText
          }
          splashTimeout = setTimeout(typeWelcomeBack, 50)
        } else {
          // Finished typing, pause briefly then start deleting
          splashTimeout = setTimeout(() => {
            isDeleting = true
            typeWelcomeBack()
          }, 1300)
        }
      }
    }

    const handleVisibilityChange = () => {
      if (!document.hidden && splashRef.current) {
        // Tab is visible again, show splash
        splashRef.current.style.display = 'flex'
        splashRef.current.style.opacity = '1'
        currentText = ''
        isDeleting = false
        typeWelcomeBack()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (splashTimeout) clearTimeout(splashTimeout)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (textRef.current) {
      observer.observe(textRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const letters = document.querySelectorAll('.name-char')
    
    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.classList.contains('name-char')) {
        target.classList.add('animated')
      }
    }
    
    const handleAnimationEnd = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.classList.contains('name-char')) {
        target.classList.remove('animated')
      }
    }
    
    letters.forEach((letter) => {
      letter.addEventListener('mouseenter', handleMouseEnter)
      letter.addEventListener('animationend', handleAnimationEnd)
    })

    return () => {
      letters.forEach((letter) => {
        letter.removeEventListener('mouseenter', handleMouseEnter)
        letter.removeEventListener('animationend', handleAnimationEnd)
      })
    }
  }, [])

  // Wave animation on initial load
  useEffect(() => {
    const triggerWaveAnimation = () => {
      const letters = document.querySelectorAll('.name-char')
      
      letters.forEach((letter, index) => {
        setTimeout(() => {
          const element = letter as HTMLElement
          element.classList.add('animated')
          
          // Remove the class after animation completes
          setTimeout(() => {
            element.classList.remove('animated')
          }, 600) // Slightly longer than the CSS animation duration
        }, index * 80) // 80ms delay between each letter
      })
    }

    // Wait for the fadeInUp animation to complete (1s + 0.5s delay = 1.5s)
    const waveTimeout = setTimeout(triggerWaveAnimation, 1500)

    return () => {
      clearTimeout(waveTimeout)
    }
  }, [])

  useEffect(() => {
    const roles = ['a Programmer', 'an Engineer', 'a Game Developer', 'a Video Editor', 'an Artist']
    let currentIndex = 0
    let currentText = ''
    let isDeleting = false
    let typeTimeout: ReturnType<typeof setTimeout>

    const typeText = () => {
      if (!typingRef.current) return

      const currentRole = roles[currentIndex]
      
      if (isDeleting) {
        currentText = currentRole.substring(0, currentText.length - 1)
      } else {
        currentText = currentRole.substring(0, currentText.length + 1)
      }

      typingRef.current.textContent = currentText

      let typeSpeed = isDeleting ? 50 : 100

      if (!isDeleting && currentText === currentRole) {
        typeSpeed = 2000
        isDeleting = true
      } else if (isDeleting && currentText === '') {
        isDeleting = false
        currentIndex = (currentIndex + 1) % roles.length
        typeSpeed = 500
      }

      typeTimeout = setTimeout(typeText, typeSpeed)
    }

    typeText()

    return () => {
      if (typeTimeout) clearTimeout(typeTimeout)
    }
  }, [])


  return (
    <>
      <div className="splash-screen" ref={splashRef}>
        <div className="splash-greeting"></div>
      </div>
      <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>
      
      <div className="hero-content" ref={textRef}>
        <h1 className="hero-name" aria-label="Ross Goldbaum">
        <span className="name-char">R</span>
        <span className="name-char">o</span>
        <span className="name-char">s</span>
        <span className="name-char">s</span>
        <span className="name-char">&nbsp;</span>
        <span className="name-char">G</span>
        <span className="name-char">o</span>
        <span className="name-char">l</span>
        <span className="name-char">d</span>
        <span className="name-char">b</span>
        <span className="name-char">a</span>
        <span className="name-char">u</span>
        <span className="name-char">m</span>
        </h1>
        <div className="hero-roles">
          <span className="role-prefix">I'm </span>
          <span className="role-typing" ref={typingRef}></span>
          <span className="role-cursor">|</span>
        </div>
        <p className="hero-description">
          <span className="desc-text">Junior at </span>
          <span className="desc-accent">Brown University</span>
          <span className="desc-text"> studying </span>
          <span className="desc-accent">Computer Engineering</span>
        </p>
        <div className="hero-buttons">
          <button 
            className="btn-primary"
            onClick={() => {
              const element = document.getElementById('projects')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>View My Work</span>
          </button>
          <button 
            className="btn-secondary"
            onClick={() => {
              const element = document.getElementById('contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>Get In Touch</span>
          </button>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
    </>
  )
}

export default Hero

