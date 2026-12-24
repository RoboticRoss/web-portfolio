import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import Secret from './Secret'
import { introduction } from '../../data/secret'
it('requires a matching answer and accepts trimmed aliases', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  try {
    render(
      <Secret stops={[{ id: 'demo', prompt: 'Question', answers: ['one', '1'], hint: 'Hint' }]} />
    )
    const tap = () => fireEvent.click(screen.getByRole('button'))
    introduction.forEach(tap)
    tap()
    expect(screen.getByRole('status')).toHaveTextContent('Not quite')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: ' ONE ' } })
    tap()
    expect(screen.getByRole('heading')).toHaveTextContent('You found it!')
  } finally {
    vi.unstubAllGlobals()
  }
})
