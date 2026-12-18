import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage sections', async ({ page }, info) => {
  await page.goto('/')
  const icon = page.locator('link[rel="icon"]')
  await expect(icon).toHaveAttribute('href', '/icon.png')
  await icon.evaluate(async (link: HTMLLinkElement) => {
    const image = new Image()
    image.src = link.href
    await image.decode()
  })
  for (const id of ['home', 'about', 'projects', 'contact']) {
    await expect(page.locator('#' + id)).toBeVisible()
  }
  await page.evaluate(() => document.fonts.ready)
  const heading = page.getByRole('heading', { level: 1, name: 'Ross Goldbaum' })
  await expect(heading).toBeInViewport({ ratio: 1 })
  await page.screenshot({ path: 'artifacts/' + info.project.name + '.png', animations: 'disabled' })
})

test('homepage accessibility', async ({ page }, info) => {
  await page.goto('/')
  await expect(page.locator('#home')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator('.hero-name')).toHaveCSS('opacity', '1')
  const { violations } = await new AxeBuilder({ page }).analyze()
  for (const violation of violations) {
    console.log(
      violation.id,
      violation.nodes.map((node) => node.target)
    )
  }
  await info.attach('axe', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  })
  console.log(info.project.name, violations.map((v) => v.id + '=' + v.nodes.length).join(', '))
  expect(violations.map((v) => v.id)).toEqual([])
})

test('keyboard navigation with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Navigation menu' })
  const home = page.getByRole('button', { name: 'Home', exact: true })
  await expect(page.getByRole('main')).toBeVisible()
  await page.keyboard.press('Tab')
  if (await menu.isVisible()) {
    await expect(menu).toBeFocused()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await page.keyboard.press('Enter')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Tab')
  }
  await expect(home).toBeFocused()
  await expect(page.locator(':focus-visible')).toHaveCSS('outline-style', 'solid')
})

test('program automation can be enabled', async ({ page }) => {
  await page.goto('/interactables/idle-game')
  await page.getByRole('button', { name: 'SOFTWARE', exact: true }).click()
  await page
    .getByRole('button', { name: /^AUTOMATE / })
    .first()
    .click()
  await expect(page.getByText('AUTOMATED', { exact: true })).toBeVisible()
})
