import { type Cell } from '../types'

export interface CanvasDrawParams {
  grid: Cell[][]
  cellSize: number
  gridWidth: number
  gridHeight: number
  aliveColor: { r: number; g: number; b: number }
  deadColor: { r: number; g: number; b: number }
  gridColor: { r: number; g: number; b: number }
  showGrid: boolean
}

export function drawGrid(
  canvas: HTMLCanvasElement,
  params: CanvasDrawParams
): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const { grid, cellSize, gridWidth, gridHeight, aliveColor, deadColor, gridColor, showGrid } = params

  // Clear canvas
  ctx.fillStyle = `rgb(${deadColor.r}, ${deadColor.g}, ${deadColor.b})`
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw cells
  for (let y = 0; y < gridHeight; y++) {
    for (let x = 0; x < gridWidth; x++) {
      const cell = grid[y]?.[x]
      if (cell?.alive) {
        const alpha = Math.min(1, 0.5 + cell.age * 0.05)
        ctx.fillStyle = `rgba(${aliveColor.r}, ${aliveColor.g}, ${aliveColor.b}, ${alpha})`
        ctx.fillRect(
          x * cellSize,
          y * cellSize,
          cellSize,
          cellSize
        )
      }
    }
  }

  // Draw grid lines
  if (showGrid) {
    ctx.strokeStyle = `rgba(${gridColor.r}, ${gridColor.g}, ${gridColor.b}, 0.3)`
    ctx.lineWidth = 1
    
    for (let x = 0; x <= gridWidth; x++) {
      const xPos = x * cellSize
      ctx.beginPath()
      ctx.moveTo(xPos, 0)
      ctx.lineTo(xPos, gridHeight * cellSize)
      ctx.stroke()
    }
    
    for (let y = 0; y <= gridHeight; y++) {
      const yPos = y * cellSize
      ctx.beginPath()
      ctx.moveTo(0, yPos)
      ctx.lineTo(gridWidth * cellSize, yPos)
      ctx.stroke()
    }
  }
}

export function getCellFromMouse(
  e: React.MouseEvent<HTMLCanvasElement>,
  canvas: HTMLCanvasElement,
  cellSize: number,
  gridWidth: number,
  gridHeight: number
): { x: number; y: number } | null {
  const rect = canvas.getBoundingClientRect()
  const x = Math.floor((e.clientX - rect.left) / cellSize)
  const y = Math.floor((e.clientY - rect.top) / cellSize)

  if (x >= 0 && x < gridWidth && y >= 0 && y < gridHeight) {
    return { x, y }
  }
  return null
}
