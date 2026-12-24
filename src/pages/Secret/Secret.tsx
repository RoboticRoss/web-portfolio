import { createPortal } from 'react-dom'
import React, { useEffect, useState } from 'react'
import { clues, examReveal, finale, riddle, type Clue } from '../../data/secret'
import './Secret.css'

import clip1 from './1.m4a?url'
import clip2 from './2.m4a?url'
import clip3 from './3.m4a?url'
import clip4 from './4.m4a?url'

const clips = [clip1, clip2, clip3, clip4]
const storageKey = 'secret:beans:v1'
const start = { id: clues[0].id, index: 0 }

function resume() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const clue =
      saved?.id === 'finale'
        ? { id: 'finale', dialogue: finale }
        : clues.find((c) => c.id === saved?.id)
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
  const next = React.useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (focus) next.current?.focus({ preventScroll: true })
  }, [focus])
  const loud = ['painful', 'high stakes', 'impossible', examReveal, 'china yess'].includes(line)
  return (
    <>
      <h1 className={loud ? 'loud' : line.length < 20 ? 'short' : ''} aria-live="polite">
        {line
          .split(/(medicine|MEGA)/)
          .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
      </h1>
      <button ref={next} onClick={advance}>
        next
        <span aria-hidden="true">→</span>
      </button>
    </>
  )
}

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

function Recording({ round, prompt }: { round: number; prompt: string }) {
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audio = React.useRef<HTMLAudioElement>(null)
  const [state, setState] = useState<'ready' | 'playing' | 'ended' | 'missing'>('ready')
  useEffect(() => {
    const player = audio.current
    return () => player?.pause()
  }, [])
  async function play() {
    const player = audio.current
    if (!player) return
    try {
      if (state === 'playing') {
        player.pause()
        setTime(player.currentTime)
        return
      }
      if (state === 'ended') player.currentTime = 0
      await player.play()
    } catch {
      setState('missing')
    }
  }
  return (
    <>
      <audio
        ref={audio}
        src={clips[round - 1]}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          // A late timeupdate after seeking must not overwrite the paused slider.
          if (!e.currentTarget.paused) setTime(e.currentTarget.currentTime)
        }}
        onPause={(e) => {
          if (!e.currentTarget.ended) {
            setState('ready')
          }
        }}
        onPlaying={() => setState('playing')}
        onEnded={() => {
          setTime(duration)
          setState('ended')
        }}
        onError={() => setState('missing')}
      />
      <h1>{state === 'missing' ? prompt : 'what’s the next word?'}</h1>
      {state === 'missing' ? (
        <p>recording missing · text mode</p>
      ) : (
        <div className="hunt-player">
          <button type="button" className="hunt-play" onClick={play}>
            {state === 'playing'
              ? 'Ⅱ pause clip'
              : state === 'ended'
                ? '↻ replay clip'
                : '▶ play clip'}
          </button>
          <div className="hunt-timeline">
            <span>{clock(time)}</span>
            <input
              type="range"
              aria-label="clip position"
              aria-valuetext={clock(time) + ' of ' + clock(duration)}
              min="0"
              max={duration}
              step="0.05"
              disabled={!duration}
              value={time}
              onChange={(e) => {
                const value = e.currentTarget.valueAsNumber
                if (!audio.current) return
                audio.current.currentTime = value
                setTime(value)
                if (state === 'ended') setState('ready')
              }}
            />
            <span>{clock(duration)}</span>
          </div>
        </div>
      )}
    </>
  )
}

function Celebration({ advance }: { advance: () => void }) {
  const [pieces] = useState(() =>
    Array.from({ length: 56 }, (_, i) => {
      const side = i % 2 === 0 ? 1 : -1
      return {
        '--travel': side * (7 + Math.random() * 96) + 'vw',
        '--height': -(33 + Math.random() * 64) + 'dvh',
        '--flight': 760 + Math.random() * 240 + 'ms',
        '--size': 6 + Math.random() * 7 + 'px',
        '--shape': Math.random() < 0.35 ? '50%' : '2px',
        '--delay': Math.random() * 145 + 'ms',
        '--turn': side * (360 + Math.random() * 650) + 'deg',
        '--color': ['#ff518d', '#ffe64d', '#50caff', '#bfff70', '#ad70ff', '#ff963d'][i % 6],
      } as React.CSSProperties
    })
  )
  useEffect(() => {
    const timer = window.setTimeout(advance, 1150)
    return () => window.clearTimeout(timer)
  }, [advance])
  return (
    <div className="hunt-win" role="status">
      <strong>correct!</strong>
      <div aria-hidden="true" className="hunt-confetti">
        {pieces.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
    </div>
  )
}

function Question({ clue, advance }: { clue: Clue; advance: () => void }) {
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [correct, setCorrect] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const lastMiss = React.useRef('')
  const [missingImage, setMissingImage] = useState(false)
  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (correct) return
    const value = answer.trim().toLowerCase()
    if (value && clue.answers.some((a) => a.trim().toLowerCase() === value)) {
      setCorrect(true)
      return
    }
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const form = e.currentTarget
      form.closest('.hunt-panel')?.animate?.(
        [0, -5, 5, -3, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })),
        280
      )
      form.querySelector('input')?.animate?.(
        [0, -3, 3, -2, 2, 0].map((angle) => ({ transform: `rotate(${angle}deg)` })),
        330
      )
    }
    setAttempt((n) => n + 1)
    const reply =
      clue.replies && Object.hasOwn(clue.replies, value) ? clue.replies[value] : undefined
    if (reply) {
      setFeedback(reply)
      return
    }
    const choices = clue.misses.filter((text) => text !== lastMiss.current)
    lastMiss.current = choices[Math.floor(Math.random() * choices.length)]
    setFeedback(lastMiss.current)
  }
  if (correct) return <Celebration advance={advance} />
  return (
    <>
      {missingImage ? (
        <div className="hunt-placeholder" aria-hidden="true">
          🎧
        </div>
      ) : (
        <img src={clue.image} alt={clue.alt} onError={() => setMissingImage(true)} />
      )}
      {clue.round ? <Recording round={clue.round} prompt={clue.prompt} /> : <h1>{clue.prompt}</h1>}
      {clue.hint && <p>{clue.hint}</p>}
      {feedback &&
        createPortal(
          <div key={attempt} className="hunt-flash" aria-hidden="true" />,
          document.body
        )}
      <form onSubmit={submit}>
        <input
          aria-invalid={!!feedback}
          aria-label="your answer"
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
        <div role="status">
          {feedback && (
            <span className="hunt-miss" key={attempt}>
              {feedback}
            </span>
          )}
        </div>
        <button type="submit">
          submit<span aria-hidden="true">→</span>
        </button>
      </form>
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
  const finishing = position.id === 'finale'
  const line = (finishing ? finale : clue?.dialogue)?.[position.index]
  const darkIntro = clue?.id === 'license' && position.index < clue.dialogue.indexOf(examReveal)
  const listening = clue?.round && !line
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
    <main
      className={
        listening
          ? 'hunt listening'
          : darkIntro
            ? 'hunt hunt-dark'
            : line === examReveal
              ? 'hunt hunt-reveal'
              : 'hunt'
      }
    >
      <div className={`hunt-panel ${clue && !line ? 'hunt-test' : ''}`}>
        <div className="hunt-label">
          {listening
            ? 'special test · ' + clue.round + ' / 4'
            : line
              ? 'very official business'
              : clue
                ? 'test ' + (stage + 1)
                : 'exam complete'}
        </div>
        {!clue && !line ? (
          <h1 className="hunt-riddle">
            <em>{riddle}</em>
          </h1>
        ) : line ? (
          <Dialogue
            focus={moved.current}
            key={position.id + position.index}
            line={line}
            advance={() => setPosition({ ...position, index: position.index + 1 })}
          />
        ) : (
          <Question
            key={clue.id}
            clue={clue}
            advance={() => setPosition({ id: stops[stage + 1]?.id ?? 'finale', index: 0 })}
          />
        )}
      </div>
    </main>
  )
}
