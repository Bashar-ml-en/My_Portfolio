import { test, expect } from '@playwright/test'

const certificateCount = 7
const SECTIONS = ['projects', 'publications', 'hackathons', 'capabilities', 'certificates', 'about', 'contact']
// external stats image service is flaky and outside our control
const IGNORED = [/status of 503/, /github-readme-stats/]

test('portfolio renders: 3D hero, hackathons, whole certificates, no errors', async ({ page }, info) => {
  test.setTimeout(60_000)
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

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
  expect(errors).toEqual([])
})

// Compares the page with approved pictures and text files in tests/visual.spec.js-snapshots.
// After a wanted change: npx playwright test --update-snapshots, then look at the new pictures.
test.describe('pictures', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test.beforeEach(async ({ page }) => {
    // The 3D halo and the background place their points at random; a fixed seed makes them repeat.
    // Playwright resizes the window for tall sections, and the background then places its points again.
    await page.addInitScript(() => {
      let s = 1
      Math.random = () => {
        s = (s * 16807) % 2147483647
        return s / 2147483647
      }
      window.addEventListener('resize', () => { s = 1 })
    })
    await page.goto('/')
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true)
    await expect(page.locator('.hero-scene.is-ready canvas')).toBeVisible({ timeout: 10_000 })
    await page.evaluate(() => document.fonts.ready)
  })

  test('menu looks the same as the approved picture', async ({ page }) => {
    await expect(page.locator('.navbar-header')).toHaveScreenshot('menu.png', { maxDiffPixelRatio: 0.01 })
  })

  // The text must match exactly: one changed digit is only about 20 pixels, too few for a picture check.
  // The picture checks the layout. Chrome smooths text edges a little differently on each run, so 1% may differ.
  // The 3D parts are hidden here and have their own pictures below.
  for (const id of ['hero', ...SECTIONS]) {
    test(`${id} has the approved text and picture`, async ({ page }) => {
      await page.addStyleTag({
        content: `.navbar-header, .back-to-top-btn, .scroll-progress, .particle-field, .hero-scene-canvas {
          visibility: hidden !important }`,
      })
      const section = page.locator(`#${id}`)
      // load every photo first, because one that loads late moves the text below it
      await page.evaluate(() =>
        Promise.all([...document.images].map((img) => { img.loading = 'eager'; return img.decode() })))
      expect(await section.innerText()).toMatchSnapshot(`${id}.txt`)
      // start on a whole pixel, so a text change in an earlier section does not shift this one by part of a pixel
      await section.evaluate((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY
        el.style.marginTop = `${parseFloat(getComputedStyle(el).marginTop) + Math.ceil(top) - top}px`
      })
      await expect(section).toHaveScreenshot(`${id}.png`, { maxDiffPixelRatio: 0.01 })
    })
  }

  // 3D portrait and orbiting background, with room for small drawing differences
  test('3D portrait and background look the same as the approved pictures', async ({ page }) => {
    await expect(page.locator('.hero-scene')).toHaveScreenshot('portrait.png', { maxDiffPixelRatio: 0.05 })
    await page.evaluate(() => document.getElementById('capabilities').scrollIntoView({ behavior: 'instant' }))
    await expect(page).toHaveScreenshot('background.png', { maxDiffPixelRatio: 0.05 })
  })
})
