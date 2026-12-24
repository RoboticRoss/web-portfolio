import type { Meta, StoryObj } from '@storybook/react-vite'
import Secret from './Secret'
const meta = { component: Secret, parameters: { layout: 'fullscreen' } } satisfies Meta<
  typeof Secret
>
export default meta
type Story = StoryObj<typeof meta>
export const Intro: Story = {}
export const SampleHunt: Story = {
  args: {
    stops: [
      { id: 'demo', prompt: 'What opens a lock?', answers: ['key', 'a key'], hint: 'Look up.' },
    ],
  },
}
