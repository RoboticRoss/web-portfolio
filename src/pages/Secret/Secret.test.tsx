import React from 'react'
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
import { expect, it, vi, afterEach } from 'vitest'
import Secret from './Secret'
import { clues, finale, riddle } from '../../data/secret'
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
})
it('requires a match, accepts trimmed aliases and ends on the riddle', () => {
  render(<Secret stops={[{ ...clues[0], dialogue: [], answers: ['1', 'one'] }]} />)
  vi.useFakeTimers()
  const tap = () => fireEvent.click(screen.getByRole('button'))
  tap()
  expect(clues[0].misses).toContain(screen.getByRole('status').textContent)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: ' ONE ' } })
  tap()
  expect(screen.getByRole('status')).toHaveTextContent('correct!')
  expect(screen.queryByRole('button')).toBeNull()
  act(() => vi.advanceTimersByTime(1150))
  for (const line of finale) {
    expect(screen.getByRole('heading')).toHaveTextContent(line)
    tap()
  }
  expect(screen.getByRole('heading')).toHaveTextContent(riddle)
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.queryByRole('textbox')).toBeNull()
})
it('recovers from invalid saves and renders each line in order', () => {
  localStorage.setItem('secret:beans:v1', 'oops')
  render(<Secret />)
  for (const line of clues[0].dialogue) {
    expect(screen.getByRole('heading').textContent).toBe(line)
    fireEvent.click(screen.getByRole('button'))
  }
  expect(screen.getByRole('heading')).toHaveTextContent(clues[0].prompt)
})

it.each(clues)('rotates $id replies even after editing the answer', (clue) => {
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const random = vi.spyOn(Math, 'random').mockReturnValue(0)
  try {
    render(<Secret stops={[{ ...clue, dialogue: [], answers: ['ok'] }]} />)
    let previous = ''
    for (const value of ['wrong', 'still wrong', 'nope']) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value } })
      fireEvent.click(screen.getByRole('button', { name: 'submit' }))
      const reply = screen.getByRole('status').textContent ?? ''
      expect(clue.misses).toContain(reply)
      expect(reply).not.toBe(previous)
      previous = reply
    }
  } finally {
    random.mockRestore()
  }
})

it('restarts a clip and stops it on the next round', async () => {
  vi.useFakeTimers()
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const { container } = render(
    <Secret stops={clues.filter((c) => c.round).map((c) => ({ ...c, dialogue: [] }))} />
  )
  const player = container.querySelector('audio')!
  fireEvent.click(screen.getByRole('button', { name: /play clip/ }))
  fireEvent.playing(player)
  player.currentTime = 2
  fireEvent.click(screen.getByRole('button', { name: /pause clip/ }))
  expect(pause).toHaveBeenCalled()
  fireEvent.pause(player)
  fireEvent.click(screen.getByRole('button', { name: /play clip/ }))
  expect(player.currentTime).toBe(2)
  fireEvent.ended(player)
  fireEvent.click(screen.getByRole('button', { name: /replay clip/ }))
  expect(player.currentTime).toBe(0)
  expect(play).toHaveBeenCalledTimes(3)
  pause.mockClear()
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'jeans' } })
  fireEvent.click(screen.getByRole('button', { name: 'submit' }))
  expect(pause).toHaveBeenCalled()
  act(() => vi.advanceTimersByTime(1150))
  expect(container.querySelector('audio')).toHaveAttribute('src', expect.stringContaining('2.m4a'))
})

it('offers the text clue if the recording fails', () => {
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const { container } = render(<Secret stops={[{ ...clues[3], dialogue: [] }]} />)
  fireEvent.error(container.querySelector('audio')!)
  expect(screen.getByRole('heading')).toHaveTextContent(clues[3].prompt)
})
