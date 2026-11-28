import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ambedkar360.vercel.app'
  const routes = [
    '',
    '/archive',
    '/timeline',
    '/biography',
    '/scholar',
    '/resources',
    '/resources/reading-guide',
    '/resources/public-sources',
    '/about',
    '/privacy',
  ]
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' || path === '/archive' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/archive' ? 0.9 : 0.7,
  }))
}
