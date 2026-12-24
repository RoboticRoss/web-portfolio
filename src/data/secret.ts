export interface Clue {
  id: string
  prompt: string
  answers: string[]
  hint?: string
}

// Each entry is one screen. Keep lines short for portrait phones.
export const introduction = [
  'Hey, you.',
  'I’ve been waiting for you.',
  'Something is hidden out there.',
  'Look around you. The answers are in the real world.',
  'Ready to follow the clues?',
]

// Add one object per stop. Anything stored here is visible in the browser.
// { id: 'first', prompt: '…', answers: ['…'], hint: '…' }
export const clues: Clue[] = []
