import { render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App'

it('renders the home page heading inside the main landmark', () => {
  render(<App />)
  const main = screen.getByRole('main')
  expect(within(main).getByRole('heading', {
    level: 1,
    name: 'From sound to style.',
  })).toBeVisible()
})
