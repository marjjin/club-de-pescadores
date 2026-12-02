// Screenshots of the panel taken on a 390 px wide phone, with personal data replaced.
const files = import.meta.glob<string>('./assets/guide/*.webp', {
  eager: true,
  import: 'default',
})

export const guideImages: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.webp'.length),
    url,
  ]),
)

/** Every screenshot shares the phone viewport, so the layout can reserve its space. */
export const guideImageSize = { width: 390, height: 844 } as const
