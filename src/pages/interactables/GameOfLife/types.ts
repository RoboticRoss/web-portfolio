export interface Cell {
  alive: boolean
  age: number
}

export interface ColorRGB {
  r: number
  g: number
  b: number
}

export interface GameOfLifeConfig {
  gridWidth: number
  gridHeight: number
  cellSize: number
  zoom: number
  offsetX: number
  offsetY: number
  speed: number
  showGrid: boolean
}

export type DrawMode = 'alive' | 'dead'






