import React, { useRef, useEffect, useCallback } from 'react'
import { type Cell, type ColorRGB } from '../types'
import { drawGrid, getCellFromMouse } from '../utils/canvasUtils'

interface GameCanvasProps {
  grid: Cell[][]
  cellSize: number
  gridWidth: number
  gridHeight: number
  aliveColor: ColorRGB
  deadColor: ColorRGB
  gridColor: ColorRGB
  showGrid: boolean
  drawMode: 'alive' | 'dead'
  onCellClick: (x: number, y: number) => void
  onCellDrag: (x: number, y: number) => void
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  grid,
  cellSize,
  gridWidth,
  gridHeight,
  aliveColor,
  deadColor,
  gridColor,
  showGrid,
  drawMode,
  onCellClick,
  onCellDrag
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDrawingRef = useRef(false)

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    drawGrid(canvas, {
      grid,
      cellSize,
      gridWidth,
      gridHeight,
      aliveColor,
      deadColor,
      gridColor,
      showGrid
    })
  }, [grid, cellSize, gridWidth, gridHeight, aliveColor, deadColor, gridColor, showGrid])

  useEffect(() => {
    redraw()
  }, [redraw])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Set fixed canvas size based on grid dimensions
    canvas.width = gridWidth * cellSize
    canvas.height = gridHeight * cellSize
    redraw()
  }, [gridWidth, gridHeight, cellSize, redraw])

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    isDrawingRef.current = true
    const cell = getCellFromMouse(e, canvas, cellSize, gridWidth, gridHeight)
    if (cell) {
      onCellClick(cell.x, cell.y)
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return

    const cell = getCellFromMouse(e, canvas, cellSize, gridWidth, gridHeight)
    if (cell) {
      onCellDrag(cell.x, cell.y)
    }
  }

  const handleMouseUp = () => {
    isDrawingRef.current = false
  }

  const handleContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault()
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onContextMenu={handleContextMenu}
      className="game-of-life-canvas"
    />
  )
}
