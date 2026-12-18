import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import Footer from '../components/layout/Footer'

it.each([
  ['/', 'footer'],
  ['/interactables/idle-game', 'footer terminal-theme'],
  ['/interactables/game-of-life', 'footer pixel-theme'],
])('renders the footer for %s', (path, classes) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Footer />
    </MemoryRouter>
  )
  expect(screen.getByRole('contentinfo')).toHaveClass(classes, { exact: true })
  expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    expect.stringMatching(/^mailto:/)
  )
})
