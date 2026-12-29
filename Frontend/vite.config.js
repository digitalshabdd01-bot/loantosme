import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { COMPANY_NAME, escapeXml } from './src/config/company.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'company-name-html',
    transformIndexHtml(html) {
      return html.replaceAll('__COMPANY_NAME__', escapeXml(COMPANY_NAME))
    },
  }],
})
