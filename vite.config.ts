// vite.config.(js|ts)
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { ViteMinifyPlugin } from 'vite-plugin-minify'
import pugPlugin from 'vite-plugin-pug'

const options = { localImports: true }
const locals = { name: "My Pug" }

export default defineConfig ({
  plugins: [
    ViteImageOptimizer({
      exclude: /sprite\.svg$/,
    }),
    ViteMinifyPlugin({}),
    pugPlugin(undefined, locals)
  ]
})
