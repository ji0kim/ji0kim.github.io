import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from './ThemeToggle'

it('switches the theme and remembers the choice', async () => {
  localStorage.clear()
  const user = userEvent.setup()
  render(<ThemeToggle />)
  const button = screen.getByRole('button', { name: 'Dark theme' })
  expect(button).toHaveAttribute('aria-pressed', 'false')

  await user.click(button)
  expect(button).toHaveAttribute('aria-pressed', 'true')
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('theme')).toBe('dark')
})
