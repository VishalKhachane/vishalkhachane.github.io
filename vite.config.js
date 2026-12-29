import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Automatically stamps a unique build version into dist/sw.js so GitHub Pages updates
// always bust old Service Worker caches cleanly.
const swVersionPlugin = () => ({
  name: 'sw-version-stamp',
  closeBundle() {
    const swPath = path.resolve('dist/sw.js');
    if (fs.existsSync(swPath)) {
      const version = Date.now().toString(36);
      const content = fs.readFileSync(swPath, 'utf-8');
      fs.writeFileSync(swPath, content.replace(/__BUILD_VERSION__/g, version), 'utf-8');
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), swVersionPlugin()],
  base: '/',
})
