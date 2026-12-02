import type { GuideShot } from '../../guide-content'
import { guideImageSize, guideImages } from '../../guide-images'

export function GuideShots({ items }: { items: readonly GuideShot[] }) {
  return (
    // Scrolls sideways on phones; focusable so the overflow is reachable by keyboard.
    <div
      role="region"
      aria-label="Capturas del panel"
      tabIndex={0}
      className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0"
    >
      {items.map(({ image, caption }) => (
        <figure key={image} className="w-52 shrink-0 snap-start sm:w-auto">
          <img
            src={guideImages[image]}
            alt={`Captura del panel: ${caption}`}
            width={guideImageSize.width}
            height={guideImageSize.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-2xl border-[5px] border-navy-950 bg-white shadow-sm"
          />
          <figcaption className="mt-2 text-center text-xs leading-5 text-ink-600">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
