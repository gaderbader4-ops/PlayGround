#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "CAPTURE_URL and CAPTURE_DIR must be set." >&2
  exit 1
fi

mkdir_started=$(date +%s%N)
mkdir -p "$CAPTURE_DIR"
mkdir_ended=$(date +%s%N)
printf '[timing] create capture directory: %d ms\n' "$(( (mkdir_ended - mkdir_started) / 1000000 ))" >&2

capture_started=$(date +%s%N)
set +e
CAPTURE_URL="$CAPTURE_URL" CAPTURE_DIR="$CAPTURE_DIR" node --input-type=module <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync, rmSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const output = process.env.CAPTURE_DIR
const url = process.env.CAPTURE_URL
const runtime = process.env.PLAYWRIGHT_RUNTIME_DIR || join(process.env.HOME || '/home/runner', '.local/share/omgithub-playwright')

const stepStart = Date.now()
const logTiming = (label, started = stepStart) => {
  console.error(`[timing] capture ${label}: ${Date.now() - started} ms`)
}

const fail = (message, exitCode = 1) => {
  const error = new Error(message)
  error.exitCode = exitCode
  return error
}

const transient = (error, context) => {
  const wrapped = new Error(`${context}: ${error?.message || error}`)
  wrapped.exitCode = 75
  wrapped.cause = error
  return wrapped
}

const isTransient = (error) => error?.name === 'TimeoutError' ||
  /net::|ERR_|ECONN|ETIMEDOUT|socket hang up|Target (page|browser|closed)|Browser has been closed|browser has disconnected|Protocol error|Navigation failed/i.test(String(error?.message || ''))

let playwright
try {
  const require = createRequire(join(runtime, 'package.json'))
  playwright = require('playwright')
} catch (error) {
  console.error(`Unable to load Playwright from ${runtime}: ${error.message}`)
  process.exit(1)
}

const { chromium } = playwright
const configName = process.platform === 'darwin' ? 'metal.json' : 'linux.json'
let config
try {
  config = JSON.parse(readFileSync(join(runtime, configName), 'utf8'))
} catch (error) {
  console.error(`Unable to read browser config: ${error.message}`)
  process.exit(1)
}
if (process.platform === 'linux' && !process.env.DISPLAY) {
  try {
    process.env.DISPLAY = ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
  } catch { /* allow headless/CI display defaults */ }
}

const target = new URL(url)
let browser = null
let exitCode = 1

try {
  const tLaunch = Date.now()
  try {
    browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 })
  } catch (error) {
    throw transient(error, 'browser launch failed')
  }
  logTiming('browser launch', tLaunch)

  const views = [
    {
      name: 'desktop',
      viewport: { width: 1440, height: 900 },
      context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    },
    {
      name: 'mobile',
      viewport: { width: 390, height: 844 },
      context: {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
      },
    },
  ]

  for (const view of views) {
    const tView = Date.now()
    const screenshotPath = join(output, `final-${view.name}.png`)
    rmSync(screenshotPath, { force: true })

    const tContext = Date.now()
    let context
    let page
    try {
      context = await browser.newContext(view.context)
      page = await context.newPage()
    } catch (error) {
      throw transient(error, `browser page setup failed for ${view.name}`)
    }
    logTiming(`${view.name} context`, tContext)
    page.setDefaultTimeout(30000)
    page.setDefaultNavigationTimeout(60000)

    const pageErrors = []
    const resourceErrors = []
    page.on('pageerror', (error) => {
      pageErrors.push(error.message)
      console.error(`[capture:${view.name}] pageerror: ${error.message}`)
    })
    page.on('console', (message) => {
      if (message.type() === 'error') console.error(`[capture:${view.name}] console.error: ${message.text()}`)
    })
    page.on('response', (response) => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === target.origin) {
          const detail = `HTTP ${response.status()}: ${response.url()}`
          resourceErrors.push(detail)
          console.error(`[capture:${view.name}] ${detail}`)
        }
      } catch { /* ignore malformed URLs */ }
    })
    page.on('requestfailed', (request) => {
      try {
        const failure = request.failure()?.errorText || 'unknown error'
        if (new URL(request.url()).origin === target.origin && !/ERR_ABORTED/i.test(failure)) {
          const detail = `Request failed (${failure}): ${request.url()}`
          resourceErrors.push(detail)
          console.error(`[capture:${view.name}] ${detail}`)
        }
      } catch { /* ignore malformed URLs */ }
    })

    const tNavigation = Date.now()
    let response
    try {
      response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    } catch (error) {
      if (isTransient(error) || error.name === 'TimeoutError') throw transient(error, `navigation failed for ${view.name}`)
      throw fail(`Navigation failed for ${view.name}: ${error.message}`, 1)
    }
    logTiming(`${view.name} navigation`, tNavigation)

    if (!response) throw fail(`No HTTP response while loading ${url} for ${view.name}`, 75)
    if (!response.ok()) {
      const status = response.status()
      const retryable = [408, 429, 500, 502, 503, 504].includes(status)
      throw fail(`HTTP ${status} while loading ${url} for ${view.name}`, retryable ? 75 : 1)
    }

    const tReady = Date.now()
    try {
      await page.waitForLoadState('load', { timeout: 60000 })
      await page.evaluate(() => document.fonts ? document.fonts.ready.then(() => true) : true)
    } catch (error) {
      if (isTransient(error)) throw transient(error, `page load wait failed for ${view.name}`)
      throw fail(`Page load wait failed for ${view.name}: ${error.message}`, 1)
    }

    try {
      await page.locator('body').waitFor({ state: 'visible', timeout: 30000 })
      await page.waitForFunction(() => {
        const loading = document.getElementById('loading-screen')
        const menu = document.getElementById('menu')
        const game = window.__sandstorm
        if (game && typeof game.state === 'string') {
          return game.state === 'menu' || game.state === 'playing'
        }
        if (loading && menu) {
          return loading.classList.contains('hidden') && !menu.classList.contains('hidden')
        }
        return Boolean(document.body && document.body.innerText.trim().length > 0)
      }, { timeout: 60000, polling: 100 })
    } catch (error) {
      if (pageErrors.length || resourceErrors.length) {
        throw fail(`Rendering failed for ${view.name}: ${[...pageErrors, ...resourceErrors].join('; ')}`, 1)
      }
      let summary = 'unavailable'
      try {
        summary = JSON.stringify(await page.evaluate(() => ({
          readyState: document.readyState,
          title: document.title,
          loading: document.getElementById('loading-screen')?.className || null,
          menu: document.getElementById('menu')?.className || null,
          text: document.getElementById('load-status')?.textContent || document.body?.innerText?.trim().slice(0, 160) || '',
        })))
      } catch { /* page may have navigated or crashed */ }
      if (!browser.isConnected()) throw transient(error, `browser disconnected while rendering ${view.name}`)
      throw fail(`Rendered content did not become ready for ${view.name} within 60s: ${summary}`, 1)
    }
    logTiming(`${view.name} content ready`, tReady)

    // Allow the menu entry transition and several WebGL frames to settle before capture.
    await page.evaluate(() => new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 900)))
    })).catch(() => {})
    await page.waitForTimeout(400)

    if (pageErrors.length || resourceErrors.length) {
      throw fail(`Page reported errors for ${view.name}: ${[...pageErrors, ...resourceErrors].join('; ')}`, 1)
    }
    if (!browser.isConnected()) throw fail(`Browser disconnected before capturing ${view.name}`, 75)

    const tScreenshot = Date.now()
    try {
      await page.screenshot({ path: screenshotPath, fullPage: false, timeout: 30000 })
    } catch (error) {
      if (!browser.isConnected() || error.name === 'TimeoutError' || isTransient(error)) {
        throw transient(error, `screenshot failed for ${view.name}`)
      }
      throw fail(`Screenshot failed for ${view.name}: ${error.message}`, 1)
    }
    logTiming(`${view.name} screenshot`, tScreenshot)

    if (!existsSync(screenshotPath) || statSync(screenshotPath).size < 24) {
      throw fail(`Screenshot was not written correctly: ${screenshotPath}`, 1)
    }
    const pngHead = readFileSync(screenshotPath).subarray(0, 8).toString('hex')
    if (pngHead !== '89504e470d0a1a0a') {
      throw fail(`Screenshot is not a PNG: ${screenshotPath}`, 1)
    }

    await context.close().catch(() => {})
    logTiming(`${view.name} total`, tView)
  }

  exitCode = 0
} catch (error) {
  console.error(error?.stack || error)
  exitCode = error?.exitCode || 1
} finally {
  if (browser) {
    const tClose = Date.now()
    await browser.close().catch((error) => {
      console.error(`browser close failed: ${error.message}`)
      if (exitCode === 0) exitCode = 75
    })
    logTiming('browser close', tClose)
  }
}

process.exit(exitCode)
NODE
status=$?
set -e
capture_ended=$(date +%s%N)
printf '[timing] capture browser run: %d ms (exit %d)\n' "$(( (capture_ended - capture_started) / 1000000 ))" "$status" >&2
exit "$status"
