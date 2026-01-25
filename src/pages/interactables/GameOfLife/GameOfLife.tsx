import React, { useEffect, useState, useCallback } from 'react'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'
import { GameCanvas } from './components/GameCanvas'
import { MainControls, SliderControls } from './components/GameControls'
import { RulesPanel } from './components/RulesPanel'
import { ColorPanel } from './components/ColorPanel'
import { AnimatedBackground } from './components/AnimatedBackground'
import { type Cell, type ColorRGB } from './types'
import { createEmptyGrid, calculateNextGeneration, toggleRule } from './utils/gameLogic'
import './GameOfLife.css'

const GameOfLife = () => {
  useEffect(() => {
    document.title = 'Game of Life | Ross Goldbaum'
  }, [])

  const [isPlaying, setIsPlaying] = useState(false)
  const [grid, setGrid] = useState<Cell[][]>([])
  const [cellSize, setCellSize] = useState(10)
  const [gridWidth, setGridWidth] = useState(100)
  const [gridHeight, setGridHeight] = useState(100)
  const [drawMode, setDrawMode] = useState<'alive' | 'dead'>('alive')
  
  // Rules
  const [surviveRules, setSurviveRules] = useState<number[]>([2, 3])
  const [birthRules, setBirthRules] = useState<number[]>([3])
  
  // Colors
  const [aliveColor, setAliveColor] = useState<ColorRGB>({ r: 255, g: 255, b: 255 })
  const [deadColor, setDeadColor] = useState<ColorRGB>({ r: 0, g: 0, b: 0 })
  const [gridColor, setGridColor] = useState<ColorRGB>({ r: 128, g: 128, b: 128 })
  const [showGrid, setShowGrid] = useState(true)
  
  const [generation, setGeneration] = useState(0)
  const [speed, setSpeed] = useState(100)

  // Initialize grid when dimensions change
  useEffect(() => {
    setGrid(createEmptyGrid(gridWidth, gridHeight))
    setGeneration(0)
    setIsPlaying(false)
  }, [gridWidth, gridHeight])

  // Calculate next generation
  const nextGeneration = useCallback(() => {
    setGrid(prevGrid => {
      const newGrid = calculateNextGeneration(prevGrid, surviveRules, birthRules, gridWidth, gridHeight)
      return newGrid
    })
    setGeneration(prev => prev + 1)
  }, [surviveRules, birthRules, gridWidth, gridHeight])

  // Game loop
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      nextGeneration()
    }, speed)

    return () => clearInterval(interval)
  }, [isPlaying, nextGeneration, speed])

  const handleCellClick = (x: number, y: number) => {
    setGrid(prev => {
      const newGrid = prev.map(row => [...row])
      newGrid[y][x] = {
        alive: drawMode === 'alive',
        age: drawMode === 'alive' ? 0 : 0
      }
      return newGrid
    })
  }

  const handleCellDrag = (x: number, y: number) => {
    setGrid(prev => {
      const newGrid = prev.map(row => [...row])
      if (newGrid[y][x].alive !== (drawMode === 'alive')) {
        newGrid[y][x] = {
          alive: drawMode === 'alive',
          age: drawMode === 'alive' ? 0 : 0
        }
      }
      return newGrid
    })
  }

  const handleReset = () => {
    setGrid(createEmptyGrid(gridWidth, gridHeight))
    setGeneration(0)
    setIsPlaying(false)
  }

  const handleSurviveRuleToggle = (value: number) => {
    setSurviveRules(prev => toggleRule(prev, value))
  }

  const handleBirthRuleToggle = (value: number) => {
    setBirthRules(prev => toggleRule(prev, value))
  }

  return (
    <div className="game-of-life-page">
      <AnimatedBackground />
      <Navbar />
      <div className="game-of-life-container">
        <div className="game-of-life-header">
          <h1>Conway's Game of Life</h1>
          <p className="flavor-text">
            A cellular automaton where simple rules create complex patterns. 
            Watch as cells live, die, and evolve based on their neighbors.
          </p>
        </div>

        <div className="top-controls-row">
          <MainControls
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onReset={handleReset}
          />
          <SliderControls
            speed={speed}
            showGrid={showGrid}
            drawMode={drawMode}
            onSpeedChange={setSpeed}
            onShowGridChange={setShowGrid}
            onDrawModeChange={setDrawMode}
          />
        </div>

        <div className="game-info-bar">
          <div className="game-stats">
            <span>Generation: {generation}</span>
            <span>Cells: {grid.flat().filter(c => c.alive).length}</span>
          </div>
          <div className="instructions">
            <p>Left Click + Drag: Draw cells</p>
          </div>
        </div>

        <div className="game-layout">
          <div className="settings-panel-wrapper">
            <RulesPanel
              surviveRules={surviveRules}
              birthRules={birthRules}
              onSurviveRuleToggle={handleSurviveRuleToggle}
              onBirthRuleToggle={handleBirthRuleToggle}
            />
            <ColorPanel
              aliveColor={aliveColor}
              deadColor={deadColor}
              gridColor={gridColor}
              onAliveColorChange={setAliveColor}
              onDeadColorChange={setDeadColor}
              onGridColorChange={setGridColor}
            />
          </div>

          <div className="canvas-container">
            <GameCanvas
              grid={grid}
              cellSize={cellSize}
              gridWidth={gridWidth}
              gridHeight={gridHeight}
              aliveColor={aliveColor}
              deadColor={deadColor}
              gridColor={gridColor}
              showGrid={showGrid}
              drawMode={drawMode}
              onCellClick={handleCellClick}
              onCellDrag={handleCellDrag}
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default GameOfLife
