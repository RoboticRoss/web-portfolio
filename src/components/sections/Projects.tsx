import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Projects.css'
import { projectCategories } from '../../data/projects'

// Toggle to show/hide explore links - set to true to enable project detail pages
const SHOW_EXPLORE_LINKS = false

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const circlesContainerRef = useRef<HTMLDivElement>(null)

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
    // Create random circles only on edges
    if (circlesContainerRef.current) {
      const circleCount = 15
      for (let i = 0; i < circleCount; i++) {
        const circle = document.createElement('div')
        circle.className = 'floating-circle'
        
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
        
        circle.style.setProperty('--left', `${left}%`)
        circle.style.setProperty('--top', `${top}%`)
        
        // Random size (smaller for edge decoration)
        const size = Math.random() * 50 + 30
        circle.style.setProperty('--size', `${size}px`)
        
        // Random animation delay
        const delay = Math.random() * 3
        circle.style.setProperty('--delay', `${delay}s`)
        
        // Random duration
        const duration = Math.random() * 3 + 4
        circle.style.setProperty('--duration', `${duration}s`)
        
        circlesContainerRef.current.appendChild(circle)
      }
    }
  }, [])

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="circles-container" ref={circlesContainerRef}></div>
      <div className="container">
        <div className="projects-header">
          <h2 className="projects-subtitle">Some projects of mine!</h2>
        </div>
        <div className="projects-content">
          {projectCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="project-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="projects-list">
                {category.projects.map((project, projectIndex) => {
                  const randomHue = Math.floor(Math.random() * 360)
                  return (
                    <div 
                      key={projectIndex} 
                      className={`project-card-wrapper ${projectIndex % 2 === 0 ? 'left-column' : 'right-column'}`}
                      style={{ 
                        '--accent-color': project.color,
                        '--bg-hue': randomHue
                      } as React.CSSProperties}
                    >
                      <div className="card-images">
                        {project.images.slice(0, 3).map((img, imgIndex) => (
                          <div 
                            key={imgIndex} 
                            className="card-image" 
                            style={{ 
                              backgroundImage: `url(${img})`,
                              '--image-index': imgIndex
                            } as React.CSSProperties}
                          />
                        ))}
                      </div>
                      <div className="project-card">
                        <div className="project-header-content">
                          <h3 className="project-title">{project.title}</h3>
                          <p className="project-description">{project.description}</p>
                        </div>
                        <div className="project-footer">
                          <div className="project-tech">
                            {project.tech.map((tech, techIndex) => (
                              <span key={techIndex} className="tech-tag">{tech}</span>
                            ))}
                          </div>
                          {SHOW_EXPLORE_LINKS && (
                            <Link to={`/project/${project.id}`} className="project-link">
                              Explore →
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              {categoryIndex < projectCategories.length - 1 && (
                <div className="category-divider"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

