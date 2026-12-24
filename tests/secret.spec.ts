import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { introduction } from '../src/data/secret'
test('portrait intro, keyboard focus and replay', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/secret')
  const button = page.getByRole('button')
  await page.keyboard.press('Tab')
  await expect(button).toBeFocused()
  await expect(button).toHaveCSS('outline-style', 'solid')
  for (const [i, line] of introduction.entries()) {
    await expect(page.locator('h1')).toHaveText(line)
    await expect(button).toBeInViewport({ ratio: 1 })
    expect(await page.locator('main').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
    if (i === introduction.length - 1) await expect(button).toHaveAccessibleName('alr lets go')
    if (i === 0) {
      await page.screenshot({ path: 'artifacts/secret-' + info.project.name + '.png' })
      expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([])
    }
    await page.keyboard.press('Enter')
  }
  await expect(button).toHaveText(/Play again/)
  await button.click()
  await expect(page.locator('h1')).toHaveText(introduction[0])
})
test('tap to reveal then advance on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/secret')
  const button = page.getByRole('button')
  await expect(button).toHaveAccessibleName('next')
  await button.click()
  await button.click()
  await expect(page.locator('h1')).toHaveText(introduction[1])
  await expect(button).toBeInViewport({ ratio: 1 })
})
