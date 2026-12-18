import React from 'react'
import { MemoryRouter } from 'react-router-dom'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Footer from './Footer'
const meta = {
  component: Footer,
  decorators: [
    (Story, context) => (
      <MemoryRouter key={context.id} initialEntries={[context.parameters.path ?? '/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof Footer>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Terminal: Story = { parameters: { path: '/interactables/idle-game' } }
export const Pixel: Story = { parameters: { path: '/interactables/game-of-life' } }
