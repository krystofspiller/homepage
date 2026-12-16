import { expect, test } from "@playwright/test"

test.describe(() => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("has title", async ({ page }) => {
    await expect(page).toHaveTitle(/Krystof Spiller/)
  })

  test("see more reveals more content", async ({ page }) => {
    const text = page.getByText(
      "These integrations periodically check for updates from terminals, match their schedules with Portchain's data and synchronize between the two.",
    )

    await expect(text).not.toBeVisible()

    await page
      .getByRole("paragraph")
      .filter({ hasText: "I've integrated Portchain's" })
      .getByText("See more...")
      .click()

    await expect(text).toBeVisible()
  })

  test("show large profile pic on hover", async ({ page }) => {
    const link = page.getByRole("link", { name: "Krystof's profile" })

    await expect(link).not.toBeVisible()

    await page.getByRole("img", { name: "Krystof's profile" }).hover()

    await expect(link).toBeVisible()
  })

  test.describe("Easter eggs", () => {
    test.skip("clicking North America triggers easter egg", async ({ page }) => {
      const easterEgg = page.getByRole("img", { name: "Easter egg #1" })

      await expect(easterEgg).not.toBeVisible()

      await page.getByText("North America").click()

      await expect(easterEgg).toBeVisible()
    })

    test("clicking Trampoline image triggers easter egg", async ({ page }) => {
      const easterEgg = page.getByRole("img", { name: "Easter egg #2" })

      await expect(easterEgg).not.toBeVisible()

      await page.getByRole("img", { name: "Example Slack message of new app release" }).click()

      await expect(easterEgg).toBeVisible()
    })

    test("clicking cat in Education triggers easter egg", async ({ page }) => {
      const easterEgg = page.getByRole("img", { name: "Easter egg #3" })

      await expect(easterEgg).not.toBeVisible()

      const heading = page.getByRole("heading", { name: "Edu cation" })
      await heading.getByText("cat").click()

      await expect(easterEgg).toBeVisible()
    })
  })
})

// Listener must be attached before navigation, so this stays outside the beforeEach group.
test("no console errors or warnings", async ({ page }) => {
  const consoleMessages: string[] = []
  const ignoredMessages = [
    "[Cloudflare Turnstile] Turnstile has already been rendered in this container.",
    "status of 401",
    "Unrecognized feature: 'web-share'.",
    // Firefox: allow= features on embeds that Gecko does not recognize
    "Permissions Policy: Skipping unsupported feature",
    // Third-party Vimeo player noise (Firefox/WebKit)
    "vimeo",
    "window.styleMedia is a deprecated draft version of window.matchMedia",
  ]

  page.on("console", (msg) => {
    if (msg.type() !== "error" && msg.type() !== "warning") {
      return
    }

    const message = `${msg.type()}: ${msg.text()}`
    if (ignoredMessages.some((substring) => message.includes(substring))) {
      return
    }
    consoleMessages.push(message)
  })

  await page.goto("/")

  expect(consoleMessages).toEqual([])
})
