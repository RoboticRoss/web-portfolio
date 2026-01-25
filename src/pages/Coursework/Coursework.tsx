import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import CourseworkSection from '../../components/sections/Coursework'
import './CourseworkPage.css'

const CourseworkPage = () => {
  useEffect(() => {
    document.title = 'Coursework | Ross Goldbaum'
  }, [])

  return (
    <div className="app">
      <Navbar />
      <div className="coursework-page">
        <Link to="/" className="back-button">
          ← Back to Portfolio
        </Link>
        <CourseworkSection />
      </div>
      <Footer />
    </div>
  )
}

export default CourseworkPage

