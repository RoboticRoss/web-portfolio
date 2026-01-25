import React, { useEffect } from 'react'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'
import './Peggle.css'

const Peggle = () => {
  useEffect(() => {
    document.title = 'Peggle | Ross Goldbaum'
  }, [])
  return (
    <div className="peggle-page">
      <Navbar />
      <div className="peggle-container">
        <div className="peggle-header">
          <h1>Peggle Clone</h1>
          <p className="flavor-text">
            Coming soon...
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Peggle




