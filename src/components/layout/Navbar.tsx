import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  // Fun stuff dropdown state - commented out during development
  // const [dropdownOpen, setDropdownOpen] = useState(false)
  // const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  // const [hoveredItemIndex, setHoveredItemIndex] = useState<number | null>(null)
  // const [hasAnimated, setHasAnimated] = useState(false)
  // const isAnimatingRef = useRef(false)
  // const dropdownRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const isIdleGamePage = location.pathname === '/interactables/idle-game'
  const isGameOfLifePage = location.pathname === '/interactables/game-of-life'

  // Fun stuff dropdown data - commented out during development
  // const interactables = [
  //   {
  //     path: '/interactables/idle-game',
  //     name: 'Idle Game',
  //     flavorText: 'Click cookies and watch your empire grow!'
  //   },
  //   {
  //     path: '/interactables/open-world',
  //     name: 'Open World',
  //     flavorText: 'Explore a 3D world with camera controls'
  //   },
  //   {
  //     path: '/interactables/game-of-life',
  //     name: 'Game of Life',
  //     flavorText: 'Watch cells evolve with customizable rules'
  //   },
  //   {
  //     path: '/interactables/peggle',
  //     name: 'Peggle',
  //     flavorText: 'Coming soon - A physics-based puzzle game'
  //   }
  // ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fun stuff dropdown click outside handler - commented out during development
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
  //       setDropdownOpen(false)
  //     }
  //   }
  //   document.addEventListener('mousedown', handleClickOutside)
  //   return () => document.removeEventListener('mousedown', handleClickOutside)
  // }, [])

  const scrollToSection = (section: string) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(section)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    } else {
      const element = document.getElementById(section)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setMobileMenuOpen(false)
  }

  // Fun stuff dropdown click handler - commented out during development
  // const handleInteractableClick = (path: string) => {
  //   navigate(path)
  //   setDropdownOpen(false)
  //   setMobileMenuOpen(false)
  //   window.scrollTo({ top: 0, behavior: 'instant' })
  // }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isIdleGamePage ? 'terminal-theme' : ''} ${isGameOfLifePage ? 'pixel-theme' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => navigate('/')}>
          <span className="logo-text">Ross Goldbaum</span>
        </div>
        
        <button
          className="mobile-menu-btn"
          aria-label="Navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="navigation-links"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}></span>
        </button>

        <div id="navigation-links" className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <button onClick={() => scrollToSection('home')}>Home</button>
          <button onClick={() => scrollToSection('about')}>About</button>
          <button onClick={() => scrollToSection('projects')}>Projects</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
          
          {/* Fun stuff dropdown - hidden during development */}
          {/* <div className="dropdown-container" ref={dropdownRef}>
            <div 
              className="fun-stuff-wrapper"
              onMouseEnter={() => {
                if (!isAnimatingRef.current && !hasAnimated) {
                  isAnimatingRef.current = true
                  setHasAnimated(true)
                  setTimeout(() => {
                    isAnimatingRef.current = false
                  }, 400)
                }
              }}
              onMouseLeave={() => {
                setHasAnimated(false)
                isAnimatingRef.current = false
              }}
            >
              <button 
                className={`dropdown-trigger fun-stuff ${hasAnimated ? 'animated' : ''}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Fun stuff
                <span className={`dropdown-arrow ${dropdownOpen ? 'open' : ''}`}>▼</span>
              </button>
            </div>
            {dropdownOpen && (
              <>
                <div className="dropdown-menu">
                  {interactables.map((item, index) => (
                    <button
                      key={item.path}
                      onClick={() => handleInteractableClick(item.path)}
                      onMouseEnter={() => {
                        setHoveredItem(item.path)
                        setHoveredItemIndex(index)
                      }}
                      onMouseLeave={() => {
                        setHoveredItem(null)
                        setHoveredItemIndex(null)
                      }}
                      className="dropdown-item"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
                {hoveredItem && hoveredItemIndex !== null && (
                  <div 
                    className="flavor-tooltip"
                    style={{ top: `${hoveredItemIndex * 48 + 12}px` }}
                  >
                    {interactables.find(item => item.path === hoveredItem)?.flavorText}
                  </div>
                )}
              </>
            )}
          </div> */}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

