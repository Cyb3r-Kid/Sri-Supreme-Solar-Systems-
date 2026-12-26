import { test, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { routes, pages } from '../src/data/pages'
import { businessConfig, directionsUrl } from '../src/data/business'

test('navigation, images, SEO and screen sizes', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  for (const path of routes) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.locator('nav a[href="' + path + '"]').click()
    await expect(page).toHaveTitle(pages[path][1])
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', pages[path][2])
    for (const tag of [
      'meta[property="og:image"]',
      'meta[name="twitter:card"]',
      'script[type="application/ld+json"]',
    ])
      await expect(page.locator(tag)).toHaveCount(1)
    expect(
      new URL((await page.locator('link[rel=canonical]').getAttribute('href')) || '').pathname,
    ).toBe(path)
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())
    expect(schema.name).toBe(businessConfig.name)
    expect(schema.telephone).toBe(businessConfig.phone)
    expect(schema.hasMap).toBe(businessConfig.googleMapsUrl)
    expect(schema.email).toBeUndefined()
    expect(schema.geo).toBeUndefined()
    expect(schema.aggregateRating).toBeUndefined()
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname)))
      expect(routes).toContain(href)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = 'eager'
          return i.decode()
        }),
      )
    })
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 850 })
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + ' at ' + width,
      ).toBeLessThanOrEqual(width)
    }
  }
  expect(errors).toEqual([])
})

test('mobile menu, slides and product enquiry', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Smarter Solar Energy')
  await page.getByLabel('Next slide').click()
  await expect(page.locator('h1')).toContainText('Installation Support')
  await page.getByLabel('Previous slide').click()
  await expect(page.locator('h1')).toContainText('Smarter Solar Energy')
  await page.getByLabel('Open menu').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('nav')).toBeHidden()
  await page.getByLabel('Open menu').click()
  await page.locator('nav').getByText('Products').click()
  await expect(page.locator('article')).toHaveCount(5)
  await page.getByRole('button', { name: 'Inverters', exact: true }).click()
  await expect(page.locator('article')).toHaveCount(1)
  await page.getByLabel('Search products').fill('battery')
  await expect(page.locator('article')).toHaveCount(0)
  await page.getByText('Clear search and filters').click()
  await page.getByLabel('Search products').fill('connectors')
  await expect(page.locator('article')).toHaveCount(1)
  await page.locator('article button').click()
  await page.locator('dialog a').click()
  await expect(page.locator('select')).toHaveValue('Solar Accessories')
})

test('gallery navigation, keyboard dismissal and focus', async ({ page }) => {
  await page.goto('/gallery/')
  await page.getByRole('button', { name: 'Installation' }).click()
  await expect(page.locator('.gallery button')).toHaveCount(3)
  const first = page.locator('.gallery button').first()
  await first.click()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('dialog')).toContainText('3 / 3')
  await page.getByLabel('Next photo').click()
  await expect(page.locator('dialog')).toContainText('1 / 3')
  await page.keyboard.press('Escape')
  await expect(first).toBeFocused()
})

test('contact, validation, enquiry summary, tel and map', async ({ page }) => {
  await page.goto('/services/')
  await page.getByText('Enquire Now').first().click()
  await expect(page.locator('select')).toHaveValue('Solar Equipment Supply')
  const submit = page.locator('form button')
  await submit.click()
  await expect(page.locator('input:invalid')).toHaveCount(2)
  await page.locator('[name=name]').fill('Test Visitor')
  await page.locator('[name=phone]').fill('000')
  await page.locator('[name=message]').fill('Looking for solar panels and inverter options.')
  await submit.click()
  await expect(page.locator('[name=phone]:invalid')).toHaveCount(1)
  await page.locator('[name=phone]').fill('9000000000')
  await submit.click()
  const callLink = await page.locator('dialog a[href^="tel:"]').getAttribute('href')
  expect(callLink).toBe('tel:' + businessConfig.phone)
  expect(await page.locator('dialog textarea').inputValue()).toContain(
    'Looking for solar panels and inverter options.',
  )
  expect(await page.locator('dialog a[href*="wa.me"]').count()).toBe(0)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('link', { name: 'Get Directions' })).toHaveAttribute(
    'href',
    directionsUrl,
  )
  await expect(page.getByRole('link', { name: 'Google Maps Listing' })).toHaveAttribute(
    'href',
    businessConfig.googleMapsUrl,
  )
  const map = page.locator('iframe')
  await map.scrollIntoViewIfNeeded()
  await expect
    .poll(() => page.frames().some((f) => f.url().includes('google.com/maps')), { timeout: 30000 })
    .toBe(true)
  await page.goto('/reviews/')
  await expect(page.locator('main a[target]')).toHaveAttribute('href', businessConfig.googleMapsUrl)
})

test('accessibility scan', async ({ page }) => {
  const issues: string[] = []
  for (const path of routes) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const result = await new AxeBuilder({ page })
      .exclude('iframe')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    for (const v of result.violations)
      issues.push([path, v.id, v.nodes[0].target, v.nodes[0].failureSummary].join(' '))
  }
  expect(issues).toEqual([])
})
