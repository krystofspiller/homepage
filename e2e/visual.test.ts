import { expect, test } from "@playwright/test"

import { preparePage } from "./helpers"

/**
 * Visual baselines are committed for Linux (CI). On other OSes, skip unless updating
 * snapshots explicitly — macOS/Windows rendering will not pixel-match Linux goldens.
 */
test.beforeEach(() => {
  test.skip(
    process.platform !== "linux" && process.env.PW_UPDATE_SNAPSHOTS !== "1",
    "Screenshot baselines are Linux/CI-only; set PW_UPDATE_SNAPSHOTS=1 to refresh locally",
  )
})

test.describe("visual", () => {
  test("homepage first viewport", async ({ page }) => {
    await preparePage(page, { allowFonts: true })
    // Avoid sticky-header / tooltip hover artifacts at the cursor position
    await page.mouse.move(0, 0)

    await expect(page).toHaveScreenshot("homepage.png")
  })

  test("blog index article cards", async ({ page }) => {
    await preparePage(page, { allowFonts: true, path: "/blog" })
    await page.mouse.move(0, 0)

    await expect(page).toHaveScreenshot("blog-index.png")
  })
})
