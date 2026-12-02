// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => {
  // Netlify automatically sets the NETLIFY env var during builds.
  // GitHub Pages requires the subpath.
  const base = process.env.NETLIFY ? '/' : '/MDC-Cashier-Helper/'

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'og-image.png', 'icons/logo.svg', 'icons/apple-touch-icon.png'],
        manifest: {
          // The manifest id and scope will now dynamically use the correct base
          id: base,
          name: 'MDC Cashier Helper',
          short_name: 'MDC Cashier',
          description: 'Offline helper for pharmacy cashiers: change calculator, medicine search, shift reports.',
          theme_color: '#00843d',
          background_color: '#00843d',
          display: 'standalone',
          orientation: 'portrait',
          scope: base,
          start_url: base,
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
          navigateFallback: base + 'index.html',
          cleanupOutdatedCaches: true,
        },
      }),
    ],
  }
})
