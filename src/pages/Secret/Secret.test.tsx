import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { expect, it, vi, afterEach } from 'vitest'
import Secret from './Secret'
import { clues } from '../../data/secret'
afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
})
it('requires a match, accepts trimmed aliases and supports replay', () => {
  render(<Secret stops={[{ ...clues[0], dialogue: [], answers: ['1', 'one'] }]} />)
  const tap = () => fireEvent.click(screen.getByRole('button'))
  tap()
  expect(clues[0].misses).toContain(screen.getByRole('status').textContent)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: ' ONE ' } })
  tap()
  expect(screen.getByRole('heading')).toHaveTextContent('you found it!')
  tap()
  expect(screen.getByRole('textbox')).toBeVisible()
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
  const random = vi.spyOn(Math, 'random').mockReturnValue(0)
  try {
    render(<Secret stops={[{ ...clue, dialogue: [], answers: ['ok'] }]} />)
    let previous = ''
    for (const value of ['wrong', 'still wrong', 'nope']) {
      fireEvent.change(screen.getByRole('textbox'), { target: { value } })
      fireEvent.click(screen.getByRole('button'))
      const reply = screen.getByRole('status').textContent ?? ''
      expect(clue.misses).toContain(reply)
      expect(reply).not.toBe(previous)
      previous = reply
    }
  } finally {
    random.mockRestore()
  }
})
