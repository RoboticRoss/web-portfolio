import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2025 Ross Goldbaum. Built with React, TypeScript, and lots of hours debugging css.</p>
        <div className="footer-links">
          <a href="https://github.com/RoboticRoss" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/ross-goldbaum-8b8643307/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:ross_goldbaum@brown.edu">Email</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

