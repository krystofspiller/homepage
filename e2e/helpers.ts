import type { Page } from "@playwright/test"

/** Third-party hosts that inflate load time and create engine-specific console noise. */
const THIRD_PARTY =
  /(?:fonts\.googleapis|fonts\.gstatic|player\.vimeo|vimeocdn|challenges\.cloudflare|turnstile|youtube|ytimg)/i

const FONT_HOSTS = /(?:fonts\.googleapis|fonts\.gstatic)/i

interface PreparePageOptions {
  /**
   * Allow Google Fonts through so screenshots use Geist instead of system fallbacks.
   * Interaction tests keep fonts blocked for speed.
   */
  allowFonts?: boolean
  path?: string
}

const preparePage = async (page: Page, options: PreparePageOptions = {}): Promise<void> => {
  const { allowFonts = false, path = "/" } = options

  await page.route(THIRD_PARTY, async (route) => {
    if (allowFonts && FONT_HOSTS.test(route.request().url())) {
      await route.continue()
      return
    }

    await route.abort()
  })

  // "load" (not domcontentloaded): tooltip/easter-egg scripts must be ready before interactions
  await page.goto(path, { waitUntil: "load" })

  if (allowFonts) {
    await page.evaluate(async () => {
      await document.fonts.ready
    })
  }
}

export { preparePage }
