import { test, expect } from '@playwright/test'

const certificateCount = 7
const SECTIONS = ['projects', 'hackathons', 'capabilities', 'certificates', 'about', 'contact']
// external stats image service is flaky and outside our control
const IGNORED = [/status of 503/, /github-readme-stats/]

test('portfolio renders: 3D hero, hackathons, whole certificates, no errors', async ({ page }, info) => {
  test.setTimeout(60_000) // many section screenshots over an animated canvas
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && !IGNORED.some((r) => r.test(m.text())) && errors.push(m.text()))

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

  // hackathons restored, 3 stories
  await expect(page.locator('#hackathons')).toBeVisible()
  await expect(page.locator('#hackathons .hk-card')).toHaveCount(3)

  // certificates show the whole image
  const certs = page.locator('.cert-thumbnail')
  await expect(certs).toHaveCount(certificateCount)
  for (let i = 0; i < certificateCount; i++) {
    const c = certs.nth(i)
    await c.scrollIntoViewIfNeeded()
    await expect.poll(() => c.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true)
    expect(await c.evaluate((img) => getComputedStyle(img).objectFit)).toBe('contain')
  }

  // no cyan left from the old palette
  const cyan = await page.evaluate(() =>
    [...document.querySelectorAll('*')].some((el) => {
      const s = getComputedStyle(el)
      return [s.color, s.backgroundColor, s.borderTopColor].some((c) => c.startsWith('rgb(0, 242, 254'))
    }),
  )
  expect(cyan).toBe(false)

  for (const id of SECTIONS) {
    await page.locator(`#${id}`).screenshot({ path: `test-results/${id}-${info.project.name}.png` })
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
  expect(errors).toEqual([])
})
