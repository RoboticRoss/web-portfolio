import p1 from '../pages/Secret/testtimepics/p1.png'
import p2 from '../pages/Secret/testtimepics/p2.png'
import p3 from '../pages/Secret/testtimepics/p3.png'

export interface Clue {
  id: string
  dialogue: string[]
  prompt: string
  image: string
  alt: string
  answers: string[]
  replies?: Record<string, string>
  hint?: string
}

export const clues: Clue[] = [
  {
    id: 'license',
    dialogue: [
      '…',
      '…?',
      'what',
      'Is ts',
      'you got beans?',
      'that cant be right…',
      "You ditched the last few days of school and the collateral shame of dillon's parents must have gotten to your festive soul…",
      'In order to open the MEGA present you must pass this',
      'painful',
      'high stakes',
      'impossible',
      'exam…',
      'only then will you be rewarded with the gift of a lifetime…',
      "Since you're already by the tree….",
      'I saw something different about kaia’s drivers license…',
      'It seems her license isnt actually real!???',
      '…or maybe its from a different country',
    ],
    image: p1,
    alt: 'Test time! A pig wearing a plaid shirt.',
    prompt: 'What country is it from?',
    answers: ['china'],
    replies: { jyw: 'i said COUNTRY…', usa: 'not in biden’s' },
  },
  {
    id: 'phone',
    dialogue: [
      'CHINA YESS',
      '…wait why would she lie to you???',
      'you cant trust her…',
      'she must be hiding something…',
      '…',
    ],
    image: p2,
    alt: 'Test time! A monkey thinking very hard.',
    prompt: 'what does her phone background say?',
    answers: ['ibuprofen'],
  },
  {
    id: 'cabinet',
    dialogue: [
      'mmm… maybe shes trusty after all',
      'speaking about ibuprofen',
      'i saw a new medicine in the cabinet… what’s on the label?',
    ],
    image: p3,
    alt: 'Test time! A very confused golden face.',
    prompt: 'what’s new in there?',
    hint: 'Just read the label. Leave everything sealed.',
    answers: [], // Add the accepted answer here to unlock this test.
  },
]
