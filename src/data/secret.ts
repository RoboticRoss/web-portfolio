export interface Clue {
  id: string
  prompt: string
  answers: string[]
  hint?: string
}

// Placeholder intro. Each entry is one dialogue screen.
export const introduction = [
  'yo',
  'yeah you 🫵',
  'unfortunately you have been selected',
  'for a series of mildly inconvenient tasks',
  'good luck lil bro 💀',
]

// Add one object per stop. Anything stored here is visible in the browser.
// { id: 'first', prompt: '…', answers: ['…'], hint: '…' }
export const clues: Clue[] = []
