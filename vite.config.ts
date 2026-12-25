import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { installable } from './pwa/plugin.ts'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: './',
  // `npm run build:pwa` buduje wersję instalowaną z przeglądarki, np. na iPhonie.
  plugins: [react(), mode === 'pwa' && installable()],
  build: {
    // Jeden plik ze skryptem, bo wersja offline osadza go w całości w HTML.
    rolldownOptions: { output: { codeSplitting: false } },
    // Kroje pisma i ikony symboli trafiają wprost do pakietu, żeby działały także w wersji jednoplikowej i offline.
    assetsInlineLimit: (filePath) => (/\.woff2$|assets\/symbols\//.test(filePath) ? true : undefined),
  },
}))
