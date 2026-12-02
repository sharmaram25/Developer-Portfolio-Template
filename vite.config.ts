import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import portfolio from './src/data/portfolio'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Fills the %PLACEHOLDERS% in index.html from `meta` in src/data/portfolio.ts. */
function portfolioMeta(): Plugin {
  const { meta, personal } = portfolio
  const values: Record<string, string> = {
    LANG: meta.language,
    TITLE: meta.title,
    DESCRIPTION: meta.description,
    AUTHOR: personal.name,
    THEME_COLOR: meta.themeColor,
    URL: meta.url,
  }
  return {
    name: 'portfolio-meta',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const ogImage = meta.ogImage
          ? `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />\n    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`
          : ''
        return html
          .replace(/<!-- %PLACEHOLDERS%.*?-->\n?/, '')
          .replace('<!-- %OG_IMAGE_TAGS% -->', ogImage)
          .replace(/%([A-Z_]+)%/g, (match, key: string) => (key in values ? escapeHtml(values[key]) : match))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), portfolioMeta()],
  build: {
    // three.js is split into its own chunk automatically (it's only reached through
    // the lazy-loaded hero scene) and never blocks first paint.
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks so returning visitors keep them cached.
        manualChunks(id) {
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
        },
      },
    },
  },
})
