export interface Upgrade {
  name: string
  baseCost: number // Base cost before exponential scaling
  bps: number
  description: string
}

export interface Program {
  name: string
  cost: number
  characterCost: number // How many characters the program requires (easy to configure)
  bitRange: {
    min: number
    max: number
  }
  ramBonus: number // Percentage boost to total BPS (e.g., 1 = 1%)
  description: string
}

// Upgrades are now in data/upgrades.ts

