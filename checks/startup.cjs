const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const path = require('node:path')
const { chromium } = require('playwright')

test('the login page renders from the production bundle without a backend', async t => {
  const root = path.resolve(__dirname, '../dist')
  const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
  t.after(() => browser.close())
  const page = await browser.newPage({ serviceWorkers: 'block' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.origin !== 'http://app.test') return route.abort()
    const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname))
    if (!file.startsWith(root + path.sep)) return route.abort()
    try {
      await fs.access(file)
      return route.fulfill({ path: file })
    } catch {
      return route.fulfill({ status: 404 })
    }
  })
  await page.goto('http://app.test/')
  await page.locator('input').first().waitFor({ state: 'visible', timeout: 6000 })
  assert.ok(await page.locator('input').count() >= 2)
  assert.deepEqual(errors, [])
})
