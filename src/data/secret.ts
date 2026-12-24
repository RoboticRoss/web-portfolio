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
  misses: [string, string, ...string[]]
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
      'is ts',
      'you got beans?',
      'that cant be right…',
      "you ditched the last few days of school and the collateral shame of dillon's parents must have gotten to your festive soul…",
      'in order to open the MEGA present you must pass this',
      'painful',
      'high stakes',
      'impossible',
      'exam…',
      'only then will you be rewarded with the gift of a lifetime…',
      "since you're already by the tree….",
      'i saw something different about kaia’s drivers license…',
      'it seems her license isnt actually real!???',
      '…or maybe its from a different country',
    ],
    image: p1,
    alt: 'test time! a pig wearing a plaid shirt.',
    prompt: 'what country is it from?',
    misses: [
      'geography was never ur thing huh',
      'bro just naming places 😭',
      'did u even look at the license',
      'the education system has failed us',
    ],
    answers: ['china'],
    replies: { jyw: 'i said COUNTRY…', usa: 'not in biden’s' },
  },
  {
    id: 'phone',
    dialogue: [
      'china yess',
      '…wait why would she lie to you???',
      'you cant trust her…',
      'she must be hiding something…',
      '…',
    ],
    image: p2,
    alt: 'test time! a monkey thinking very hard.',
    prompt: 'what does her phone background say?',
    misses: [
      'are we looking at the same phone',
      'bro is reading in braille',
      'take another look sherlock',
      'kaia would be disappointed',
    ],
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
    alt: 'test time! a very confused golden face.',
    prompt: 'what’s new in there?',
    hint: 'just read the label. leave everything sealed.',
    misses: [
      'the cabinet has requested a recount',
      'the label is literally right there 😭',
      'pls consult the fine print',
    ],
    answers: [], // Add the accepted answer here to unlock this test.
  },
]
