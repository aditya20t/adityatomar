import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { navLinks } from './src/routes.ts'

/**
 * GitHub Pages only serves files that exist, so a direct visit to
 * /adityatomar/education used to return GitHub's 404 page. Emit a copy of
 * index.html for every page (Pages serves education.html for /education) and
 * as 404.html, so any unknown path still loads the app and shows its own
 * "Page not found" screen.
 */
function pageEntries(): Plugin {
  return {
    name: 'page-entries',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') {
        this.error('index.html was not found in the bundle')
      }
      const pages = navLinks.map(link => link.path).filter(path => path !== '/')
      for (const path of pages) {
        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: index.source })
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: index.source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageEntries()],
  base: '/adityatomar/',
})
