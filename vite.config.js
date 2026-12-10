import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFileSync } from 'node:fs'

function seoFiles(siteUrl) {
  return {
    name: 'static-seo-files',
    closeBundle() {
      if (!siteUrl) {
        console.warn('VITE_SITE_URL is unset; production canonical sitemap generation was skipped.')
        return
      }
      const origin = siteUrl.replace(/\/$/, '')
      const routes = ['/', '/about', '/projects', '/projects/ongoing', '/projects/completed', '/projects/upcoming', '/gallery', '/contact', '/privacy-policy']
      const urls = routes.map(path => `<url><loc>${origin}${path}</loc></url>`).join('')
      writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
      writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${origin}/sitemap.xml\n`)
    }
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL || process.env.VITE_SITE_URL || ''
  return {
  plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor'
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-dom') || id.includes('node_modules/motion-utils')) return 'motion-vendor'
          if (id.includes('node_modules/@supabase/') || id.includes('node_modules/@supabase')) return 'supabase-vendor'
          if (id.includes('node_modules/three/') || id.includes('node_modules/three-stdlib/')) return 'three-vendor'
          if (id.includes('node_modules/@react-three/')) return 'r3f-vendor'
          if (id.includes('node_modules/react-router')) return 'router-vendor'
          if (id.includes('node_modules/lucide-react')) return 'icons-vendor'
          if (id.includes('node_modules/zod') || id.includes('node_modules/@hookform')) return 'validation-vendor'
        }
      }
    }
  }
  }
})
