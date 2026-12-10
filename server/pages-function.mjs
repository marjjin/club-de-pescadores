// Cloudflare Pages adapter for api/seo.js: the pages of each news item, tournament and
// annual table, and the sitemap, rendered with live data from Supabase.
import { respond } from '../api/seo.js'
import { securityHeaders } from './security-headers.mjs'

/**
 * The template comes from this deployment's own files (env.ASSETS), never from a URL
 * built from the request, so a preview always serves its own build and a forged Host
 * header cannot choose where the page scripts come from. "/_app" and not "/_app.html":
 * Pages answers the .html address with a redirect to the one without the extension.
 */
async function ownTemplate(env, request) {
  const response = await env.ASSETS.fetch(new URL('/_app', request.url))
  if (!response.ok) throw new Error('No se pudo leer la plantilla.')
  return response.text()
}

function pageSecurityHeaders(env) {
  try {
    return securityHeaders(env.VITE_SUPABASE_URL)
  } catch {
    // Without a valid Supabase origin respond() already answers 503; keep that answer
    // locked down rather than failing a second time here.
    return { 'Content-Security-Policy': "default-src 'none'" }
  }
}

/** Handles one request for the given kind: news, tournament, annual or sitemap. */
export async function seoResponse({ request, env, params }, kind) {
  if (request.method !== 'GET' && request.method !== 'HEAD')
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  // One indexed address per page, as on Vercel: drop the trailing slash.
  const url = new URL(request.url)
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '')
    return new Response(null, {
      status: 308,
      headers: { Location: `${url.pathname}${url.search}` },
    })
  }
  const result = await respond({
    kind,
    id: typeof params?.id === 'string' ? params.id : '',
    env,
    loadTemplate: () => ownTemplate(env, request),
  })
  const headers = new Headers(pageSecurityHeaders(env))
  headers.set(
    'Content-Type',
    result.headers['Content-Type'] ?? 'text/html; charset=utf-8',
  )
  for (const [name, value] of Object.entries(result.headers))
    // Vercel's CDN directives mean nothing here.
    if (name !== 'Content-Type' && !name.startsWith('Vercel-'))
      headers.set(name, value)
  return new Response(request.method === 'HEAD' ? null : result.body, {
    status: result.status,
    headers,
  })
}
