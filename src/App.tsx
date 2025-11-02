import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import CourseworkPage from './pages/Coursework'
import './style.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/coursework" element={<CourseworkPage />} />
        <Route path="/classes" element={<CourseworkPage />} />
      </Routes>
    </Router>
  )
}

export default App