import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function readDataCommitDate() {
  try {
    return execSync('git log -1 --format=%cI -- src/data/study-program-data.json', {
      cwd: import.meta.dirname,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim()
  } catch {
    return ''
  }
}

export default defineConfig({
  base: './',
  plugins: [react()],
  define: {
    __DATA_UPDATED_AT__: JSON.stringify(readDataCommitDate() || new Date().toISOString()),
  },
})