import { expect, it } from 'vitest'
import { renderStage } from '../test/stage'

it('boots a real chromium with the production stylesheet', async () => {
  const { container } = renderStage(<p data-testid="probe">hello</p>)
  const main = container.querySelector('.b-main')
  expect(main).not.toBeNull()
  expect(main?.getBoundingClientRect().height).toBeGreaterThan(0)
  const probe = container.querySelector('[data-testid="probe"]')
  expect(probe).not.toBeNull()
  // The app shell owns the painted surface, not the surrounding test document.
  const app = container.querySelector('.b-app')
  if (app === null) throw new Error('app shell missing')
  expect(getComputedStyle(app).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
})
