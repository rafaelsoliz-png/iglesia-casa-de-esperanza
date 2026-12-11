import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Incrusta el CSS principal dentro de index.html al compilar.
 * Evita una petición que bloquea el renderizado y adelanta el First Contentful Paint.
 */
function cssEnLinea(): Plugin {
  return {
    name: 'css-en-linea',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return html
        for (const archivo of Object.values(bundle)) {
          if (archivo.type !== 'asset' || !archivo.fileName.endsWith('.css')) continue
          const etiqueta = new RegExp(`<link rel="stylesheet"[^>]*href="/${archivo.fileName}"[^>]*>`)
          if (!etiqueta.test(html)) continue
          html = html.replace(etiqueta, () => `<style>${String(archivo.source)}</style>`)
          delete bundle[archivo.fileName]
        }
        return html
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), cssEnLinea()],
})
