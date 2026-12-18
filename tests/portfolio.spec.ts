import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage sections', async ({ page }, info) => {
  await page.goto('/')
  for (const id of ['home', 'about', 'projects', 'contact']) {
    await expect(page.locator('#' + id)).toBeVisible()
  }
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'artifacts/' + info.project.name + '.png', animations: 'disabled' })
})

test('homepage accessibility', async ({ page }, info) => {
  await page.goto('/')
  await expect(page.locator('#home')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const { violations } = await new AxeBuilder({ page }).analyze()
  await info.attach('axe', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  })
  console.log(info.project.name, violations.map((v) => v.id + '=' + v.nodes.length).join(', '))
  expect(violations.map((v) => v.id)).toEqual([])
})
