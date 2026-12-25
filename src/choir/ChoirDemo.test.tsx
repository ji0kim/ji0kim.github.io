import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ChoirDemo } from './ChoirDemo'

it.each([
  ['2027-03-07T12:00:00Z', 'Today', 'Morning on the River'],
  ['2027-03-08T12:00:00Z', 'This Sunday', 'Lamps Along the Road'],
])('at %s it reads %s and shows %s', (now, label, title) => {
  render(<ChoirDemo now={new Date(now)} />)
  expect(screen.getByText(label)).toBeInTheDocument()
  expect(screen.getByText(title)).toBeInTheDocument()
})

it('opens the lyrics and returns to the hymn card', async () => {
  const user = userEvent.setup()
  render(<ChoirDemo />)
  await user.click(screen.getByRole('button', { name: 'Lyrics' }))
  expect(screen.getByText(/light on every stone/)).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Back to Sunday' }))
  expect(screen.getByRole('heading', { name: 'Sunday hymn' })).toBeInTheDocument()
})
