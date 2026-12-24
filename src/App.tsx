import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Secret from './pages/Secret/Secret'
import Home from './pages/Home/Home'
import ProjectDetail from './pages/ProjectDetail/ProjectDetail'
import CourseworkPage from './pages/Coursework/Coursework'
import IdleGame from './pages/interactables/CookieClicker/CookieClicker'
import OpenWorld from './pages/interactables/OpenWorld/OpenWorld'
import GameOfLife from './pages/interactables/GameOfLife/GameOfLife'
import Peggle from './pages/interactables/Peggle/Peggle'
import './style.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/secret" element={<Secret />} />
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/coursework" element={<CourseworkPage />} />
        <Route path="/classes" element={<CourseworkPage />} />
        <Route path="/interactables/idle-game" element={<IdleGame />} />
        <Route path="/interactables/open-world" element={<OpenWorld />} />
        <Route path="/interactables/game-of-life" element={<GameOfLife />} />
        <Route path="/interactables/peggle" element={<Peggle />} />
      </Routes>
    </Router>
  )
}

export default App