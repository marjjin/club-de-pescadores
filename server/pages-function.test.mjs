// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import vercel from '../vercel.json' with { type: 'json' }
import { seoResponse } from './pages-function.mjs'
import {
  pagesHeadersFile,
  pagesRedirectsFile,
  securityHeaders,
} from './security-headers.mjs'

const supabase = 'https://example.supabase.co'
const env = {
  VITE_SITE_URL: 'https://www.clubdepescadores.com',
  VITE_SUPABASE_URL: supabase,
  VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
}
const template = `<!doctype html><html lang="es-AR"><head>
<!--seo:start--><title data-seo>Club</title><!--seo:end-->
<script type="module" src="/assets/index.js"></script></head><body><div id="root"></div></body></html>`
const newsId = '10000000-0000-4000-8000-000000000001'

/** A Pages context whose own files hold the template, with Supabase answering news. */
function context({ method = 'GET', url, id, news = [] }) {
  const assets = vi.fn(() => Promise.resolve(new Response(template)))
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(Response.json(news))),
  )
  return {
    assets,
    value: {
      request: new Request(url, {
        method,
        // A forged host must not decide where the template comes from.
        headers: { 'X-Forwarded-Host': 'attacker.example' },
      }),
      env: { ...env, ASSETS: { fetch: assets } },
      params: id === undefined ? {} : { id },
    },
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('Cloudflare Pages SEO function', () => {
  it('renders a news page from its own template, with the security headers', async () => {
    const { assets, value } = context({
      url: `https://preview.club-de-pescadores.pages.dev/noticias/${newsId}`,
      id: newsId,
      news: [
        {
          id: newsId,
          title: 'Gran pique de dorados',
          excerpt: 'Dorados desde el muelle.',
          published_at: '2026-11-10T12:00:00+00:00',
          updated_at: null,
          image_url: null,
          image_alt: null,
        },
      ],
    })
    const response = await seoResponse(value, 'news')
    expect(response.status).toBe(200)
    expect(String(assets.mock.calls[0][0])).toBe(
      'https://preview.club-de-pescadores.pages.dev/_app',
    )
    expect(await response.text()).toContain('Gran pique de dorados')
    expect(response.headers.get('Content-Type')).toContain('text/html')
    expect(response.headers.get('Content-Security-Policy')).toBe(
      securityHeaders(supabase)['Content-Security-Policy'],
    )
    expect(response.headers.get('X-Frame-Options')).toBe('DENY')
    expect(response.headers.get('Vercel-CDN-Cache-Control')).toBeNull()
  })

  it('answers 404 for a news item that is not public', async () => {
    const { value } = context({
      url: `https://www.clubdepescadores.com/noticias/${newsId}`,
      id: newsId,
    })
    const response = await seoResponse(value, 'news')
    expect(response.status).toBe(404)
    expect(await response.text()).toContain('noindex')
  })

  it('serves the sitemap as XML', async () => {
    const { value } = context({
      url: 'https://www.clubdepescadores.com/sitemap.xml',
    })
    const response = await seoResponse(value, 'sitemap')
    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toContain('application/xml')
    expect(await response.text()).toContain(
      '<loc>https://www.clubdepescadores.com/eventos</loc>',
    )
  })

  it('redirects an address with a trailing slash to the one without it', async () => {
    const { value } = context({
      url: `https://www.clubdepescadores.com/noticias/${newsId}/?ref=qr`,
      id: newsId,
    })
    const response = await seoResponse(value, 'news')
    expect(response.status).toBe(308)
    expect(response.headers.get('Location')).toBe(`/noticias/${newsId}?ref=qr`)
  })

  it('answers HEAD without a body and refuses other methods', async () => {
    const head = context({
      method: 'HEAD',
      url: 'https://www.clubdepescadores.com/sitemap.xml',
    })
    const response = await seoResponse(head.value, 'sitemap')
    expect(response.status).toBe(200)
    expect(response.body).toBeNull()

    const post = context({
      method: 'POST',
      url: 'https://www.clubdepescadores.com/sitemap.xml',
    })
    const refused = await seoResponse(post.value, 'sitemap')
    expect(refused.status).toBe(405)
    expect(refused.headers.get('Allow')).toBe('GET, HEAD')
  })
})

describe('Cloudflare Pages static configuration', () => {
  const headers = pagesHeadersFile(supabase)

  it('sends the security headers on every path and replaces the cache rule by path', () => {
    expect(headers).toMatch(
      /^\/\*\n {2}Cache-Control: no-cache\n {2}Content-Security-Policy: /,
    )
    expect(headers).toContain(`connect-src 'self' ${supabase};`)
    expect(headers).toContain(
      '/assets/*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable',
    )
    for (const path of ['/admin', '/admin/*'])
      expect(headers).toContain(
        `${path}\n  ! Cache-Control\n  Cache-Control: no-store\n  X-Robots-Tag: noindex, nofollow`,
      )
  })

  it('sends the same CSP as vercel.json while both hosts are live', () => {
    const vercelCsp = vercel.routes
      .map((route) => route.headers?.['Content-Security-Policy'])
      .find(Boolean)
    const origin = vercelCsp.match(/connect-src 'self' (\S+);/)[1]
    expect(securityHeaders(origin)['Content-Security-Policy']).toBe(vercelCsp)
  })

  it('drops trailing slashes and rewrites each fixed page and the panel to its own HTML', () => {
    const rules = pagesRedirectsFile()
      .trim()
      .split('\n')
      .map((line) => line.split(' '))
    expect(rules).toEqual([
      ['/noticias/', '/noticias', '308'],
      ['/eventos/', '/eventos', '308'],
      ['/torneos/', '/torneos', '308'],
      ['/privacidad/', '/privacidad', '308'],
      ['/noticias', '/_pages/noticias', '200'],
      ['/eventos', '/_pages/eventos', '200'],
      ['/torneos', '/_pages/torneos', '200'],
      ['/privacidad', '/_pages/privacidad', '200'],
      ['/admin', '/_app', '200'],
      ['/admin/*', '/_app', '200'],
    ])
  })
})
