import React, { useEffect, useState } from 'react'
import { introduction, clues, type Clue } from '../../data/secret'
import './Secret.css'

function Duck({ step }: { step: number }) {
  return (
    <svg
      key={step}
      className="hunt-duck"
      aria-hidden="true"
      viewBox="0 0 300 240"
      stroke="#241834"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <ellipse cx="151" cy="218" rx="81" ry="9" fill="#b9a1ee" stroke="none" />
      <path
        d="M41 98l5 14 14 4-14 5-5 15-5-15-14-5 14-5zM254 139l4 10 11 4-11 4-4 12-4-12-10-4 10-4z"
        fill="#ffec62"
        strokeWidth="3"
      />
      <path d="M228 76l16-17m-7 30 25-4M58 163l-19 8" />
      <path fill="#ffac3d" d="M120 185l-1 23q-37 11 9 10l6-32M166 184l4 33q51 2 11-11l-2-22" />
      <path
        fill="#fffdf4"
        d="M100 125C54 64 184 28 201 98Q206 117 191 137Q206 149 222 141C237 214 86 214 86 168Q85 146 100 125Z"
      />
      <path d="M150 157q16 18 40 1" />
      <path fill="#ff9ebe" d="M98 77l10-61 44 45Q131 79 98 77Z" />
      <path d="M104 42l18-5m-21 23 34-9" stroke="#fff5cd" strokeWidth="7" />
      <circle cx="107" cy="17" r="10" fill="#ffe957" />
      <g fill="#fff">
        <circle cx="114" cy="99" r="18" />
        <circle cx="154" cy="93" r="21" />
      </g>
      <g fill="#241834" stroke="none" transform={step % 2 ? 'translate(5 -3)' : undefined}>
        <circle cx="110" cy="101" r="5" />
        <circle cx="146" cy="96" r="5" />
      </g>
      <path fill="#ffae36" d="M112 117q19-13 37 4-4 17-40 10-24-6 3-14Z" />
      <ellipse cx="172" cy="122" rx="10" ry="5" fill="#ffafbb" stroke="none" />
    </svg>
  )
}

type Props = { stops?: Clue[] }
export default function Secret({ stops = clues }: Props) {
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const intro = step < introduction.length
  const stop = stops[step - introduction.length]
  const line =
    introduction[step] ??
    stop?.prompt ??
    (stops.length ? 'You found it!' : 'brb, still writing the clues 🦆')
  const length = Array.from(line).length
  const done = typed >= length
  const last = step === introduction.length - 1
  useEffect(() => {
    const old = document.title
    document.title = 'The Secret Hunt'
    return () => {
      document.title = old
    }
  }, [])
  useEffect(() => {
    if (done) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(length)
      return
    }
    const timer = setInterval(() => setTyped((n) => n + 1), 45)
    return () => clearInterval(timer)
  }, [length, done])
  function advance() {
    if (!done) {
      setTyped(length)
      return
    }
    if (
      stop &&
      !stop.answers.some(
        (a) => answer.trim() && a.trim().toLowerCase() === answer.trim().toLowerCase()
      )
    ) {
      setFeedback('Not quite. Take another look.')
      return
    }
    setAnswer('')
    setFeedback('')
    setTyped(0)
    setStep(intro || stop ? step + 1 : 0)
  }
  const action = !done
    ? 'skip typing'
    : stop
      ? 'Check answer'
      : !intro
        ? 'Play again'
        : last
          ? 'alr lets go'
          : 'next'
  return (
    <main className="hunt">
      <div className="hunt-panel">
        <div className="hunt-label">
          {intro
            ? 'very official business'
            : stop
              ? 'clue ' + (step - introduction.length + 1)
              : 'that’s all folks'}
        </div>
        <Duck step={step} />
        <h1 aria-label={line} aria-live="polite">
          <span aria-hidden="true">{Array.from(line).slice(0, typed).join('')}</span>
        </h1>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            advance()
          }}
        >
          {stop && done && (
            <>
              <input
                aria-label="Your answer"
                placeholder="Your answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                autoComplete="off"
              />
              {stop.hint && (
                <details key={stop.id}>
                  <summary>Need a hint?</summary>
                  {stop.hint}
                </details>
              )}
              <div role="status">{feedback}</div>
            </>
          )}
          {intro && (
            <div
              className="hunt-progress"
              role="img"
              aria-label={`Message ${step + 1} of ${introduction.length}`}
            >
              {introduction.map((_, i) => (
                <i key={i} className={i === step ? 'current' : ''} />
              ))}
            </div>
          )}
          <button type="submit">
            {action}
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </main>
  )
}
