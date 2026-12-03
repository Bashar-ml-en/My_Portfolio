import { test, expect } from '@playwright/test'

test('hero renders the 3D particle portrait without errors', async ({ page }, info) => {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('.hero-scene.is-ready canvas')).toBeVisible({ timeout: 10_000 })
  await page.waitForTimeout(4500) // let particles assemble and hand off to the photo

  const box = await page.locator('.hero-scene-canvas').boundingBox()
  if (box && info.project.name === 'desktop') {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.35)
    await page.waitForTimeout(600)
  }
  await page.screenshot({ path: `test-results/hero-${info.project.name}.png` })
  await page.screenshot({ path: `test-results/full-${info.project.name}.png`, fullPage: true })

  // no horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
  expect(errors).toEqual([])
})
