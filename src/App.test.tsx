import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { App } from './App'

it('lists the work and has no axe violations', async () => {
  const { container } = render(<App />)
  for (const name of ['Choir app', 'EMaC product wizard', 'Innovation Group', 'MYFAIR, Seoul']) {
    expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
  }
  // jsdom does no layout, so colour contrast is checked in a browser instead.
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  expect(results.violations.map((violation) => violation.id)).toEqual([])
})
