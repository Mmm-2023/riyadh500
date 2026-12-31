import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Staging is the GitHub Pages project site at https://mmm-2023.github.io/riyadh500/,
// so production builds use the /riyadh500/ base. Local npm run dev stays at /.
// Set VITE_BASE_PATH only to override (for example / once a custom domain is live).
// The prerender step starts a Vite server in middleware mode (command "serve"),
// so it is detected through the npm build lifecycle and gets the same base.
export default defineConfig(({ command, isPreview }) => {
  const prerendering = process.env.npm_lifecycle_event === 'build'
  const production = command === 'build' || isPreview || prerendering
  const base = process.env.VITE_BASE_PATH || (production ? '/riyadh500/' : '/')
  return {
    base,
    plugins: [react(), tailwindcss()],
  }
})
