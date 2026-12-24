import React, { useEffect, useState } from 'react'
import { introduction, clues, type Clue } from '../../data/secret'
import './Secret.css'

function Emblem() {
  return (
    <svg className="hunt-art" viewBox="0 0 320 300" aria-hidden="true">
      <defs>
        <linearGradient id="key-metal" x2="1" y2="1">
          {['#a56628', '#ffda87', '#fff6cb', '#c18239', '#ffdc88'].map((color, i) => (
            <stop key={color} offset={i / 4} stopColor={color} />
          ))}
        </linearGradient>
        <path id="glint" d="M0 -13 Q1 -1 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-1 -1 0 -13" />
      </defs>
      <g fill="none" stroke="#e9bc73">
        <circle cx="160" cy="150" r="112" opacity=".28" />
        <circle cx="160" cy="150" r="105" strokeDasharray="1 7" opacity=".6" />
        <ellipse cx="160" cy="150" rx="144" ry="53" transform="rotate(30 160 150)" opacity=".35" />
      </g>
      <g fill="#ffdf9d">
        {[
          [160, 38, 1],
          [160, 262, 0.6],
          [55, 107, 0.65],
          [262, 197, 1],
          [84, 151, 0.48],
          [229, 151, 0.55],
          [268, 79, 0.4],
          [89, 61, 0.35],
          [202, 228, 0.35],
        ].map(([x, y, s]) => (
          <use key={x + '-' + y} href="#glint" transform={`translate(${x} ${y}) scale(${s})`} />
        ))}
      </g>
      <g className="hunt-key">
        <g transform="rotate(37 160 150)" fill="url(#key-metal)" stroke="#f9d995" strokeWidth=".8">
          <path d="M155 122H165V191H184V201H178V209H185V219H165V230Q160 238 155 230Z" />
          <path d="M159 131V228" stroke="#805225" strokeWidth="2" />
          <path
            fillRule="evenodd"
            d="M160 53C176 53 181 66 181 72C210 77 205 113 178 113Q176 128 160 128Q144 128 142 113C115 113 110 77 139 72Q141 53 160 53Z M160 61Q146 61 146 80C120 78 122 111 149 105Q149 120 160 120Q171 120 171 105C198 111 200 78 174 80Q174 61 160 61Z"
          />
          <use href="#glint" transform="translate(160 91) scale(1.25)" />
          {[124, 133, 221].map((y) => (
            <rect key={y} x="150" y={y} width="20" height="6" rx="3" />
          ))}
        </g>
      </g>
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
    (stops.length ? 'You found it!' : 'The first clue is still under wraps.')
  const done = typed >= line.length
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
      setTyped(line.length)
      return
    }
    const timer = setInterval(() => setTyped((n) => n + 1), 45)
    return () => clearInterval(timer)
  }, [line, done])
  function advance() {
    if (!done) {
      setTyped(line.length)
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
    ? 'Show text'
    : stop
      ? 'Check answer'
      : !intro
        ? 'Play again'
        : last
          ? 'Begin the hunt'
          : 'Continue'
  return (
    <main className="hunt">
      <div className="hunt-stars" aria-hidden="true">
        {Array.from({ length: 96 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 61.73) % 100) + '%',
              top: ((i * i * 3.87) % 100) + '%',
              animationDelay: -i * 0.37 + 's',
            }}
          />
        ))}
      </div>
      <div className="hunt-panel">
        <div className="hunt-label">
          {intro
            ? 'Prologue'
            : stop
              ? 'Clue ' + (step - introduction.length + 1)
              : stops.length
                ? 'The end'
                : 'Interlude'}
        </div>
        <Emblem />
        <h1 aria-label={line} aria-live="polite">
          <span aria-hidden="true">{line.slice(0, typed)}</span>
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
