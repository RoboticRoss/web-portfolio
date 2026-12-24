import type { Meta, StoryObj } from '@storybook/react-vite'
import { clues } from '../../data/secret'
import Secret from './Secret'
const meta = { component: Secret, parameters: { layout: 'fullscreen' } } satisfies Meta<
  typeof Secret
>
export default meta
type Story = StoryObj<typeof meta>
export const Intro: Story = { args: { stops: [...clues] } }
export const SampleHunt: Story = { args: { stops: clues.map((c) => ({ ...c, dialogue: [] })) } }
export const ListeningRound: Story = {
  args: { stops: clues.filter((c) => c.round).map((c) => ({ ...c, dialogue: [] })) },
}
