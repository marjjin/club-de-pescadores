# 0022. Hosting en Cloudflare Pages

Estado: en transición. El DNS de `clubdepescadores.com` ya está en Cloudflare (10 de diciembre de 2026); el sitio todavía se sirve desde Vercel hasta conectar el dominio al proyecto de Pages.

## Contexto

El usuario decidió mudar el sitio de Vercel a Cloudflare Pages. El proyecto dependía de tres cosas propias de Vercel: las rutas y cabeceras de `vercel.json` y la función `api/seo.js` (páginas de noticias, torneos y tablas anuales con datos reales, y el sitemap).

## Decisión

- `server/security-headers.mjs` define una sola vez las cabeceras de seguridad. El build escribe con ellas `dist/_headers` y `dist/_redirects`, y verifica que la CSP de `vercel.json` sea idéntica mientras los dos hosts publiquen este repositorio.
- `functions/` contiene las rutas de Pages Functions (`/noticias/:id`, `/torneos/:id`, `/torneos/anual/:id`, `/sitemap.xml`). Todas usan `server/pages-function.mjs`, que llama a la misma lógica de `api/seo.js`.
- La función lee la plantilla `_app` de los archivos del propio despliegue (`env.ASSETS`), no de una URL armada con el `Host` del pedido. Así cada vista previa usa su propio build y un `Host` falsificado no puede elegir de dónde salen los scripts.
- `_headers` no se aplica a las respuestas de una función, así que la función agrega las mismas cabeceras por su cuenta. La barra final también la resuelve la función, porque Pages no aplica `_redirects` a las rutas de funciones.
- Las páginas de noticias y torneos no se guardan en la caché de Cloudflare: cada visita consulta Supabase (en Vercel quedaban 5 minutos). Con el tráfico del club no hace falta; si crece, se puede usar la Cache API en la función.

## Pendiente

Cuando el dominio esté conectado a Pages y verificado, retirar `vercel.json`, el adaptador de Vercel de `api/seo.js` y la comprobación de CSP contra `vercel.json`, y mover la lógica de SEO a `server/`.

## Riesgos

- Cloudflare Pages compila con npm 10. Un `package-lock.json` generado con npm 11 puede fallar en `npm ci`: después de actualizar dependencias, regenerarlo con `npx npm@10 install --package-lock-only`.
- Las variables `VITE_*` se configuran por entorno en Pages (Production y Preview). Sin ellas el build falla a propósito.
