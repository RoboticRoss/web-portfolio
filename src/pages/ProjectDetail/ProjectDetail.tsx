import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import './ProjectDetail.css'
import { getProjectById } from '../../data/projects'

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>()
  const project = getProjectById(id || '')

  if (!project) {
    return (
      <div className="app">
        <Navbar />
        <div className="project-detail">
          <div className="project-header">
            <Link to="/" className="back-button">
              ← Back to Portfolio
            </Link>
          </div>
          <div className="project-error">
            <h1>Project Not Found</h1>
            <p>The project you're looking for doesn't exist.</p>
            <Link to="/" className="back-home-button">
              ← Back to Portfolio
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="app">
      <Navbar />
      <div className="project-detail">
        <div className="project-header">
          <Link to="/" className="back-button">
            ← Back to Portfolio
          </Link>
        </div>

      <div className="project-hero">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-year">{project.year}</span>
          {project.status && (
            <span className="project-status">{project.status}</span>
          )}
        </div>
        <h1 className="project-title-detail">{project.title}</h1>
        {project.role && (
          <p className="project-role">{project.role}</p>
        )}
      </div>

      {project.images && project.images.length > 0 && (
        <div className="project-gallery">
          {project.images.map((img, index) => (
            <div key={index} className="gallery-item">
              <img src={img} alt={`${project.title} screenshot ${index + 1}`} />
            </div>
          ))}
        </div>
      )}

      <div className="project-content-wrapper">
        <div className="project-details">
          {project.longDescription && (
            <div className="project-description-section">
              <h2>About This Project</h2>
              <p className="project-full-description">{project.longDescription}</p>
            </div>
          )}

          {/* Custom sections from project config */}
          {project.sections && project.sections.map((section, index) => (
            <div key={index} className={`project-section project-section-${section.type || 'text'}`}>
              <h2>{section.title}</h2>
              {section.type === 'code' ? (
                <pre><code>{typeof section.content === 'string' ? section.content : ''}</code></pre>
              ) : section.type === 'image' ? (
                <div className="section-image">
                  {typeof section.content === 'string' && <img src={section.content} alt={section.title} />}
                </div>
              ) : section.type === 'video' ? (
                <div className="section-video">
                  {typeof section.content === 'string' && (
                    <video src={section.content} controls />
                  )}
                </div>
              ) : (
                <div className="section-content">
                  {typeof section.content === 'string' ? (
                    <p>{section.content}</p>
                  ) : (
                    section.content
                  )}
                </div>
              )}
            </div>
          ))}

          {project.tech && project.tech.length > 0 && (
            <div className="project-tech-section">
              <h2>Technologies</h2>
              <div className="tech-list">
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          )}

          {project.links && Object.keys(project.links).length > 0 && (
            <div className="project-links-section">
              <h2>Links</h2>
              <div className="project-links">
                {project.links.live && (
                  <a href={project.links.live} className="link-button primary" target="_blank" rel="noopener noreferrer">
                    View Live Site
                  </a>
                )}
                {project.links.github && (
                  <a href={project.links.github} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                )}
                {project.links.demo && (
                  <a href={project.links.demo} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    View Demo
                  </a>
                )}
                {project.links.video && (
                  <a href={project.links.video} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    Watch Video
                  </a>
                )}
                {project.links.paper && (
                  <a href={project.links.paper} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    Read Paper
                  </a>
                )}
                {project.links.documentation && (
                  <a href={project.links.documentation} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    Documentation
                  </a>
                )}
                {project.links.portfolio && (
                  <a href={project.links.portfolio} className="link-button secondary" target="_blank" rel="noopener noreferrer">
                    View Portfolio
                  </a>
                )}
                {/* Render any custom link types */}
                {Object.entries(project.links).map(([key, value]) => {
                  if (['live', 'github', 'demo', 'video', 'paper', 'documentation', 'portfolio'].includes(key) || !value) {
                    return null
                  }
                  return (
                    <a 
                      key={key} 
                      href={value} 
                      className="link-button secondary" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                    </a>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="project-navigation">
        <Link to="/" className="back-home-button">
          ← Back to Portfolio
        </Link>
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default ProjectDetail
