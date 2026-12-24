import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('beans, keyboard, picture tests, saved progress and listening rounds and finale', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/secret')
  await page.keyboard.press('Tab')
  const button = page.getByRole('button')
  const input = page.getByRole('textbox')
  await expect(button).toBeFocused()
  await expect(button).toHaveCSS('outline-style', 'solid')
  const shot = async (name: string) =>
    page.screenshot({ path: 'artifacts/secret-' + info.project.name + '-' + name + '.png' })
  const audit = async () =>
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([])
  await expect(page).toHaveTitle('scavenger hunt')
  await expect(page.locator('.hunt-label')).toHaveCount(0)
  await audit()
  for (let stage = 1; stage <= 3; stage++) {
    for (let i = 0; i < 25 && !(await input.isVisible()); i++) {
      await expect(page.locator('.hunt-label')).toHaveCount(0)
      await expect(button).toBeInViewport({ ratio: 1 })
      expect(await page.locator('main').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
        true
      )
      const line = await page.locator('h1').textContent()
      if (line === 'you got beans?') await shot('beans')
      if (line === 'impossible') {
        await expect(page.getByRole('main')).toHaveClass(/hunt-dark/)
        await page.keyboard.press('Enter')
        await expect(page.locator('h1')).toHaveText('EXAM!!')
        await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(221, 208, 255)')
        await expect(page.locator('h1')).toHaveCSS('animation-name', 'none')
        await shot('reveal')
        await audit()
      }
      await page.keyboard.press('Enter')
    }
    await expect(page.locator('.hunt-label')).toHaveText('test ' + stage)
    await expect(page.getByRole('img')).toHaveAttribute('src', new RegExp('p' + stage + '\\.png'))
    await page.getByRole('img').evaluate((img: HTMLImageElement) => img.decode())
    await shot('test' + stage)
    await audit()
    if (stage === 3) break
    await expect(button).toBeInViewport({ ratio: 1 })
    if (stage === 1) {
      for (const [answer, reply] of [
        [' JYW ', 'i said COUNTRY…'],
        ['usa', 'not in biden’s'],
      ]) {
        await input.fill(answer)
        await input.press('Enter')
        await expect(page.getByRole('status')).toHaveText(reply)
      }
    }
    await input.fill(stage === 1 ? ' China ' : 'IBUPROFEN')
    await input.press('Enter')
    const result = stage === 1 ? 'china yess' : 'mmm… maybe shes trusty after all'
    await expect(page.locator('h1')).toHaveText(result)
  }
  await page.reload()
  await expect(page.locator('h1')).toHaveText('what’s new in there?')

  await expect(page.getByText(/just read the label/i)).toHaveCount(0)
  await input.fill(' NORMAL PILLS ')
  await input.press('Enter')
  await expect(page.locator('h1')).toHaveText('definitely dont pop one of those…')
  for (let i = 0; i < 5; i++) await page.keyboard.press('Enter')
  for (const [i, answer] of ['jeans', 'fur', 'club', 'HER'].entries()) {
    if (i === 1) await page.reload()
    const player = page.locator('audio')
    await expect(player).toHaveAttribute('src', new RegExp('/' + (i + 1) + '[.]m4a'))
    await expect(page.getByRole('img')).toHaveAttribute('src', new RegExp('p' + (i + 4) + '[.]png'))
    await page.getByRole('img').evaluate((img: HTMLImageElement) => img.decode())
    await expect(page.locator('main')).toHaveCSS('background-image', /s1[.]png/)
    await player.evaluate((audio: HTMLAudioElement) => {
      audio.muted = true
    })
    await page.getByRole('button', { name: /play clip/ }).click()
    await expect
      .poll(() => player.evaluate((audio: HTMLAudioElement) => audio.currentTime))
      .toBeGreaterThan(0.3)
    await page.getByRole('button', { name: /pause clip/ }).click()
    const slider = page.getByRole('slider')
    await expect(player).toHaveJSProperty('paused', true)
    await expect(page.getByRole('button', { name: /play clip/ })).toBeVisible()
    await slider.press('Home')
    await expect(slider).toHaveValue('0')
    await expect(player).toHaveJSProperty('seeking', false)
    await slider.press('ArrowRight')
    await expect(slider).toHaveValue('0.05')
    await slider.click()
    const seek = Number(await slider.inputValue())
    expect(seek).toBeGreaterThan(1)
    await page.getByRole('button', { name: /play clip/ }).click()
    await expect
      .poll(() => player.evaluate((a: HTMLAudioElement) => a.currentTime))
      .toBeGreaterThan(seek)
    await page.getByRole('button', { name: /pause clip/ }).click()
    await expect(slider).toBeInViewport({ ratio: 1 })
    await expect(page.getByRole('button', { name: 'submit' })).toBeInViewport({ ratio: 1 })
    await shot('lyrics' + i)
    await audit()
    await input.fill(answer)
    await input.press('Enter')
    await expect(page.locator('.hunt-win')).toHaveText('correct!')
    await expect(page.locator('.hunt-confetti')).toBeHidden()
    await expect(page.locator('.hunt-win')).toHaveCount(0)
  }
  for (const line of [
    'damn',
    'shawty got low',
    'so low',
    'its time to go',
    'to go get your present',
  ]) {
    await expect(page.locator('h1')).toHaveText(line)
    await page.keyboard.press('Enter')
  }
  await page.reload()
  await expect(page.locator('h1 em')).toContainText('coldest of cushions')
  await expect(page.locator('h1 em')).toContainText('where calicos defecate')
  await shot('riddle')
  await expect(input).toHaveCount(0)
  await expect(page.getByRole('button')).toHaveCount(0)
})
test('one tap shows each full line on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/secret')
  const button = page.getByRole('button')
  for (let i = 0; i < 4; i++) {
    await expect(button).toHaveAccessibleName('next')
    await button.click()
  }
  expect(await page.locator('h1').textContent()).toBe('you got beans?')
  await button.click()
  expect(await page.locator('h1').textContent()).toBe('that cant be right…')
  await expect(button).toBeInViewport({ ratio: 1 })
})

test('confetti blocks extra taps and a miss can be retried', async ({ page }, info) => {
  await page.goto('/secret')
  await page.evaluate(() =>
    localStorage.setItem('secret:beans:v1', JSON.stringify({ id: 'lyrics-2', index: 0 }))
  )
  await page.reload()
  const input = page.getByRole('textbox')
  await input.fill('oops')
  await input.press('Enter')
  await expect(page.locator('.hunt-miss')).toBeVisible()
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await input.fill('fur')
  await input.press('Enter')
  await expect(page.locator('.hunt-confetti i')).toHaveCount(56)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(400)
  await page.screenshot({ path: 'artifacts/confetti-' + info.project.name + '.png' })
  await expect(page.locator('.hunt-label')).toHaveText('special test · 3 / 4')
})
