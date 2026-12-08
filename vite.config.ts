import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['SITE_URL', 'VERCEL_PROJECT_PRODUCTION_URL'])
  const site = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL)
  const siteUrl = site ? new URL(site.endsWith('/') ? site : site + '/') : null

  return {
    base: siteUrl?.pathname ?? '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-social-metadata',
        transformIndexHtml(_html, context) {
          if (context.path.endsWith('/404.html')) return []
          const image = { tag: 'meta', attrs: { property: 'og:image', content: siteUrl ? new URL('images/og.png', siteUrl).href : '/images/og.png' } }
          return siteUrl ? [
            { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href } },
            image,
          ] : [image]
        },
      },
    ],
    build: {
      rollupOptions: {
        input: ['index.html', '404.html'].map(path => fileURLToPath(new URL(path, import.meta.url))),
      },
    },
  }
})
