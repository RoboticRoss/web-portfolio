import p1 from '../pages/Secret/testtimepics/p1.png'
import p2 from '../pages/Secret/testtimepics/p2.png'
import p3 from '../pages/Secret/testtimepics/p3.png'
import p4 from '../pages/Secret/testtimepics/p4.png'
import p5 from '../pages/Secret/testtimepics/p5.png'
import p6 from '../pages/Secret/testtimepics/p6.png'
import p7 from '../pages/Secret/testtimepics/p7.png'

export const finale = [
  'damn',
  'shawty got low',
  'so low',
  'its time to go',
  'to go get your present',
]
export const riddle =
  'thou must traverse deep in the depths of unfamiliar lands, where calico’s defecate, in between the coldest of cushions'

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
  round?: number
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
    answers: ['normal pills'],
  },
  {
    id: 'lyrics-1',
    round: 1,
    dialogue: [
      'definitely dont pop one of those…',
      'if you eat an apple every day, you wont need to even take anything',
      'speaking about apples…',
      'i need some help finishing this…',
      'special test — listen and fill in the lyrics',
    ],
    image: p4,
    alt: 'test time! smiling through the pain.',
    prompt: 'apple bottom _____',
    answers: ['jeans'],
    misses: [
      'the apple store cannot help u here',
      'what are we wearing rn 😭',
      'try the other half of the outfit',
    ],
  },
  {
    id: 'lyrics-2',
    round: 2,
    dialogue: [],
    image: p5,
    alt: 'second listening round',
    prompt: 'boots with the _____',
    answers: ['fur'],
    misses: [
      'those boots are gonna be freezing',
      'pls reconsider the footwear',
      'the boots would like a word',
    ],
  },
  {
    id: 'lyrics-3',
    round: 3,
    dialogue: [],
    image: p6,
    alt: 'third listening round',
    prompt: 'the whole _____',
    answers: ['club'],
    misses: [
      'the whole WHAT now',
      'the dj just stopped the music',
      'ur not on the guest list anymore',
    ],
  },
  {
    id: 'lyrics-4',
    round: 4,
    dialogue: [],
    image: p7,
    alt: 'fourth listening round',
    prompt: 'was looking at _____',
    answers: ['her'],
    misses: ['eyes on the prize pls', 'wrong main character', 'who are u looking at 😭'],
  },
]
