import { type Upgrade, type Program } from '../types'

// Hardware upgrades - sorted by base cost, hardware-specific
export const HARDWARE_UPGRADES: Upgrade[] = [
  { 
    name: 'Manual Bit Flip', 
    baseCost: 10, 
    bps: 0.1,
    description: 'Basic bit manipulation by hand'
  },
  { 
    name: 'Shift Register', 
    baseCost: 100, 
    bps: 0.1, // Same as manual, but automated
    description: 'Sequential bit shifting operations - automated manual flips'
  },
  { 
    name: 'ALU Unit', 
    baseCost: 1100, 
    bps: 8,
    description: 'Arithmetic Logic Unit - performs calculations on bits'
  },
  { 
    name: 'Cache Memory', 
    baseCost: 12000, 
    bps: 47,
    description: 'High-speed memory cache - stores frequently used bits'
  },
  { 
    name: 'CPU Core', 
    baseCost: 130000, 
    bps: 260,
    description: 'Full processing core - executes instructions on bits'
  },
  { 
    name: 'GPU Cluster', 
    baseCost: 1400000, 
    bps: 1400,
    description: 'Parallel processing cluster - processes bits in parallel'
  },
  { 
    name: 'Quantum Bit', 
    baseCost: 20000000, 
    bps: 10000,
    description: 'Quantum superposition - processes multiple bit states simultaneously'
  },
  { 
    name: 'Neural Network', 
    baseCost: 330000000, 
    bps: 50000,
    description: 'Deep learning accelerator - learns optimal bit patterns'
  }
].sort((a, b) => a.baseCost - b.baseCost) // Sort by base cost

// Programs - different types you can program for varying bit rewards and RAM bonuses
// characterCost determines how long the program takes to code (characters / codingSpeed)
export const PROGRAMS: Program[] = [
  {
    name: 'Variable',
    cost: 0, // First program is free
    characterCost: 10, // Easy to configure - 10 characters
    bitRange: { min: 1, max: 3 },
    ramBonus: 0, // No RAM bonus for first tier
    description: 'Simple variable declaration - basic bit storage'
  },
  {
    name: 'Function',
    cost: 500,
    characterCost: 25,
    bitRange: { min: 3, max: 5 },
    ramBonus: 0,
    description: 'Function definition - reusable code blocks'
  },
  {
    name: 'Class',
    cost: 2000,
    characterCost: 50,
    bitRange: { min: 5, max: 8 },
    ramBonus: 1, // 1% RAM bonus
    description: 'Class definition - object-oriented programming'
  },
  {
    name: 'Algorithm',
    cost: 10000,
    characterCost: 100,
    bitRange: { min: 8, max: 12 },
    ramBonus: 1,
    description: 'Complex algorithm - optimized processing logic'
  },
  {
    name: 'Data Structure',
    cost: 50000,
    characterCost: 200,
    bitRange: { min: 12, max: 18 },
    ramBonus: 1,
    description: 'Advanced data structure - efficient data organization'
  },
  {
    name: 'Framework',
    cost: 200000,
    characterCost: 500,
    bitRange: { min: 18, max: 25 },
    ramBonus: 1,
    description: 'Full framework - comprehensive development platform'
  },
  {
    name: 'System Architecture',
    cost: 1000000,
    characterCost: 1000,
    bitRange: { min: 25, max: 35 },
    ramBonus: 1,
    description: 'System architecture - enterprise-level design'
  },
  {
    name: 'AI Model',
    cost: 5000000,
    characterCost: 2500,
    bitRange: { min: 35, max: 50 },
    ramBonus: 1,
    description: 'AI model - machine learning implementation'
  }
].sort((a, b) => a.cost - b.cost) // Sort by cost

// Calculate hardware upgrade cost based on ownership count
// Uses exponential scaling: baseCost * (1.15 ^ owned)
export const calculateHardwareCost = (baseCost: number, owned: number): number => {
  return Math.floor(baseCost * Math.pow(1.15, owned))
}

