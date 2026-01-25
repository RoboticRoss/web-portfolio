import { type Cell } from '../types'

export function createEmptyGrid(width: number, height: number): Cell[][] {
  const grid: Cell[][] = []
  for (let y = 0; y < height; y++) {
    grid[y] = []
    for (let x = 0; x < width; x++) {
      grid[y][x] = { alive: false, age: 0 }
    }
  }
  return grid
}

export function countNeighbors(grid: Cell[][], x: number, y: number, width: number, height: number): number {
  let neighbors = 0
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      const ny = y + dy
      const nx = x + dx
      if (ny >= 0 && ny < height && nx >= 0 && nx < width) {
        if (grid[ny]?.[nx]?.alive) {
          neighbors++
        }
      }
    }
  }
  return neighbors
}

export function calculateNextGeneration(
  prevGrid: Cell[][],
  surviveRules: number[],
  birthRules: number[],
  width: number,
  height: number
): Cell[][] {
  const newGrid: Cell[][] = []
  
  for (let y = 0; y < height; y++) {
    newGrid[y] = []
    for (let x = 0; x < width; x++) {
      const neighbors = countNeighbors(prevGrid, x, y, width, height)
      const currentCell = prevGrid[y]?.[x]
      const isAlive = currentCell?.alive || false
      let newAlive = false
      let newAge = 0

      if (isAlive) {
        // Survival rules
        if (surviveRules.includes(neighbors)) {
          newAlive = true
          newAge = (currentCell?.age || 0) + 1
        }
      } else {
        // Birth rules
        if (birthRules.includes(neighbors)) {
          newAlive = true
          newAge = 0
        }
      }

      newGrid[y][x] = { alive: newAlive, age: newAge }
    }
  }
  
  return newGrid
}

export function toggleRule(
  rules: number[],
  value: number
): number[] {
  if (rules.includes(value)) {
    return rules.filter(r => r !== value)
  } else {
    return [...rules, value].sort()
  }
}

