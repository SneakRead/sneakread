import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const srcDirectory = fileURLToPath(new URL('./src/', import.meta.url))
const skinEntries = Object.fromEntries(
  readdirSync(srcDirectory, { withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith('.tsx'))
    .map((file) => [file.name.slice(0, -4), fileURLToPath(new URL(`./src/${file.name}`, import.meta.url))]),
)

const cssTypes = {
  name: 'sneakread-css-types',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'style.d.ts', source: 'export {}\n' })
  },
}

export default defineConfig({
  plugins: [react(), cssTypes],
  build: {
    emptyOutDir: false,
    cssCodeSplit: true,
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        ...skinEntries,
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) => id === 'react'
        || id.startsWith('react/')
        || id === 'react-dom'
        || id.startsWith('react-dom/')
        || id === 'monaco-editor'
        || id.startsWith('monaco-editor/')
        || id === '@monaco-editor/react'
        || id.startsWith('@monaco-editor/')
        || id === '@fluentui/react-icons',
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: '[name][extname]',
      },
    },
  },
})
