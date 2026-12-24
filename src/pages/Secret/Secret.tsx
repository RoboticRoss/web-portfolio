import React, { useEffect, useState } from 'react'
import { clues, type Clue } from '../../data/secret'
import './Secret.css'

const storageKey = 'secret:beans:v1'
const start = { id: clues[0].id, index: 0 }

function resume() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const clue = clues.find((c) => c.id === saved?.id)
    if (
      clue &&
      Number.isInteger(saved.index) &&
      saved.index >= 0 &&
      saved.index <= clue.dialogue.length
    ) {
      return { id: clue.id, index: saved.index as number }
    }
  } catch {
    /* Storage can be unavailable in private browsers. */
  }
  return start
}

function Dialogue({ line, advance, focus }: { line: string; advance: () => void; focus: boolean }) {
  const chars = Array.from(line)
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? chars.length : 0
  )
  const next = React.useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (focus) next.current?.focus({ preventScroll: true })
  }, [focus])
  const done = count >= chars.length
  useEffect(() => {
    if (done) return
    const timer = setInterval(() => setCount((n) => n + 1), 45)
    return () => clearInterval(timer)
  }, [done])
  const loud = ['painful', 'high stakes', 'impossible', 'exam…', 'CHINA YESS'].includes(line)
  return (
    <>
      <h1
        className={loud ? 'loud' : line.length < 20 ? 'short' : ''}
        aria-live="polite"
        aria-label={line}
      >
        <span aria-hidden="true">
          {chars
            .slice(0, count)
            .join('')
            .split(/(medicine|MEGA)/)
            .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
        </span>
      </h1>
      <button ref={next} onClick={() => (done ? advance() : setCount(chars.length))}>
        {done ? 'next' : 'skip typing'}
        <span aria-hidden="true">→</span>
      </button>
    </>
  )
}

function Question({ clue, advance }: { clue: Clue; advance: () => void }) {
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const pending = clue.answers.length === 0
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const value = answer.trim().toLowerCase()
    if (value && clue.answers.some((a) => a.trim().toLowerCase() === value)) {
      advance()
      return
    }
    const reply =
      clue.replies && Object.hasOwn(clue.replies, value) ? clue.replies[value] : undefined
    setFeedback(reply ?? 'Not quite. Take another look.')
  }
  return (
    <>
      <img src={clue.image} alt={clue.alt} />
      <h1>{clue.prompt}</h1>
      {clue.hint && <p>{clue.hint}</p>}
      {pending ? (
        <p role="status">brb, still writing this one…</p>
      ) : (
        <form onSubmit={submit}>
          <input
            aria-label="Your answer"
            placeholder="type your answer…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value)
              setFeedback('')
            }}
          />
          <div role="status">{feedback}</div>
          <button type="submit">
            submit<span aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </>
  )
}

export default function Secret({ stops = clues }: { stops?: Clue[] }) {
  const moved = React.useRef(false)
  const persist = stops === clues
  const [position, move] = useState(() => (persist ? resume() : { id: stops[0]?.id, index: 0 }))
  function setPosition(value: typeof position) {
    moved.current = true
    move(value)
  }
  const stage = stops.findIndex((c) => c.id === position.id)
  const clue = stops[stage]
  const line = clue?.dialogue[position.index]
  useEffect(() => {
    const old = document.title
    document.title = 'very official business'
    return () => {
      document.title = old
    }
  }, [])
  useEffect(() => {
    if (!persist) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(position))
    } catch {
      /* Keep playing in memory. */
    }
  }, [position, persist])
  return (
    <main className="hunt">
      <div className={`hunt-panel ${clue && !line ? 'hunt-test' : ''}`}>
        <div className="hunt-label">
          {line ? 'very official business' : clue ? 'test ' + (stage + 1) : 'exam complete'}
        </div>
        {!clue ? (
          <>
            <h1>You found it!</h1>
            <button onClick={() => setPosition({ id: stops[0]?.id, index: 0 })}>Play again</button>
          </>
        ) : line ? (
          <Dialogue
            focus={moved.current}
            key={clue.id + position.index}
            line={line}
            advance={() => setPosition({ ...position, index: position.index + 1 })}
          />
        ) : (
          <Question
            key={clue.id}
            clue={clue}
            advance={() => setPosition({ id: stops[stage + 1]?.id, index: 0 })}
          />
        )}
      </div>
    </main>
  )
}
