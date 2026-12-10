// One definition of the security headers for everything Cloudflare Pages serves: the
// build writes them to dist/_headers for static files, and the Pages Functions add them
// to their own responses, because _headers never applies to a Function's response.

/** Headers every page carries. The CSP only lets the app talk to its Supabase project. */
export function securityHeaders(supabaseOrigin) {
  const supabase = new URL(supabaseOrigin).origin
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' https://challenges.cloudflare.com",
      'frame-src https://challenges.cloudflare.com',
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' https: data:",
      `media-src 'self' blob: ${supabase}`,
      "font-src 'self'",
      `connect-src 'self' ${supabase}`,
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'none'",
      'upgrade-insecure-requests',
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy':
      'camera=(), microphone=(), geolocation=(), payment=()',
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  }
}

const block = (path, lines) =>
  [path, ...lines.map((line) => `  ${line}`)].join('\n')
const fields = (headers) =>
  Object.entries(headers).map(([name, value]) => `${name}: ${value}`)
// A path matched by several rules gets every rule's headers joined: "! Name" drops
// the value of /* first so the more specific rule replaces it instead.
const replaceCache = (value) => ['! Cache-Control', `Cache-Control: ${value}`]
const panel = [...replaceCache('no-store'), 'X-Robots-Tag: noindex, nofollow']

/** The dist/_headers file for Cloudflare Pages. */
export function pagesHeadersFile(supabaseOrigin) {
  return `${[
    block('/*', [
      'Cache-Control: no-cache',
      ...fields(securityHeaders(supabaseOrigin)),
    ]),
    // File names carry their content hash, so a year without revalidating is safe.
    block('/assets/*', replaceCache('public, max-age=31536000, immutable')),
    block('/admin', panel),
    block('/admin/*', panel),
    // Internal templates: only reachable through the rewrites in _redirects.
    block('/_app', ['X-Robots-Tag: noindex']),
    block('/_pages/*', ['X-Robots-Tag: noindex']),
  ].join('\n\n')}\n`
}

/** The dist/_redirects file: each fixed page and the panel get their own HTML. */
export function pagesRedirectsFile() {
  const pages = ['noticias', 'eventos', 'torneos', 'privacidad']
  return `${[
    // A trailing slash goes to the one address that is indexed, as it did on Vercel.
    // (Function routes never read this file: server/pages-function.mjs does theirs.)
    ...pages.map((page) => `/${page}/ /${page} 308`),
    '/noticias /_pages/noticias 200',
    '/eventos /_pages/eventos 200',
    '/torneos /_pages/torneos 200',
    '/privacidad /_pages/privacidad 200',
    '/admin /_app 200',
    '/admin/* /_app 200',
  ].join('\n')}\n`
}
