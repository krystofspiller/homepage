// @ts-check
import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import tailwindcss from "@tailwindcss/vite"

// Import and validate environment variables
import "./env"

export default defineConfig({
  // Astro 7 defaults to 'jsx' whitespace rules; keep HTML-aware compression
  // So intentional spaces between inline elements are preserved.
  compressHTML: true,
  integrations: [mdx()],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "font-src 'self' data: https://fonts.gstatic.com",
        "img-src 'self' data:",
        "media-src 'self'",
        "connect-src 'self'",
        "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://open.spotify.com https://player.vimeo.com https://vimeo.com",
      ],
      styleDirective: {
        resources: [
          "'self'",
          "https://fonts.googleapis.com",
          "'unsafe-inline'",
        ],
      },
    },
  },
  port: 4321,
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-swap-functions.js",
        "astro/virtual-modules/transitions-types.js",
        "butteruptoasts",
        "canvas-confetti",
        "@floating-ui/dom",
        "gsap",
        "gsap/ScrollTrigger",
        "nanostores",
        "zod",
      ],
    },
  },
})
