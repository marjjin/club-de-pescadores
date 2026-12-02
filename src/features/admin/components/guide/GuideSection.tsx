import { useEffect } from 'react'
import { Link, Route, Routes, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { guideChapters } from '../../guide-content'
import type { GuideChapter } from '../../guide-content'
import { useAccess } from '../../hooks/useAccess'
import { SectionHeading } from '../ui'
import { GuideBlocks } from './GuideBlocks'

const base = '/admin/guia'

/** The chapters this person can use, in reading order. */
function useVisibleChapters() {
  const { can } = useAccess()
  return guideChapters.filter(
    (chapter) => !chapter.permission || can(chapter.permission),
  )
}

function GuideIndex({ chapters }: { chapters: readonly GuideChapter[] }) {
  return (
    <>
      <SectionHeading
        title="Guía de uso"
        description="Cómo usar cada parte del panel, paso a paso y con capturas del celular. Ves solo los capítulos de las secciones que tu rol habilita."
      />
      <ol className="grid max-w-3xl gap-3">
        {chapters.map((chapter, index) => (
          <li key={chapter.slug}>
            <Link
              to={`${base}/${chapter.slug}`}
              className="flex min-h-16 items-center gap-4 rounded-xl border border-navy-900/10 bg-white p-4 shadow-sm hover:border-river-600"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-950 text-sm font-bold text-sun-400">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{chapter.title}</span>
                <span className="block text-sm text-ink-600">
                  {chapter.summary}
                </span>
              </span>
              <ChevronRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-ink-600"
              />
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}

function GuideChapterPage({ chapters }: { chapters: readonly GuideChapter[] }) {
  const { slug } = useParams()
  // The admin layout keeps its scroll between routes; a new chapter starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [slug])
  const index = chapters.findIndex((chapter) => chapter.slug === slug)
  const chapter = chapters[index]
  const back = (
    <Link
      to={base}
      className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-river-600"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Volver a la guía
    </Link>
  )
  // A chapter outside this person's sections reads like one that does not exist.
  if (!chapter)
    return (
      <>
        {back}
        <SectionHeading
          title="Capítulo no disponible"
          description="Este capítulo no existe o corresponde a una sección que tu rol no incluye."
        />
      </>
    )
  const previous = chapters[index - 1]
  const next = chapters[index + 1]
  return (
    <article className="max-w-3xl">
      {back}
      <p className="text-xs font-bold tracking-wider text-ink-600 uppercase">
        Guía de uso · Capítulo {index + 1} de {chapters.length}
      </p>
      <SectionHeading title={chapter.title} description={chapter.summary} />
      <GuideBlocks blocks={chapter.blocks} />
      <nav
        aria-label="Capítulos de la guía"
        className="mt-10 grid gap-3 border-t border-navy-900/10 pt-6 sm:grid-cols-2"
      >
        {previous && (
          <Link
            to={`${base}/${previous.slug}`}
            className="flex min-h-11 items-center gap-2 text-sm font-bold text-river-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Anterior: {previous.title}
          </Link>
        )}
        {next && (
          <Link
            to={`${base}/${next.slug}`}
            className="flex min-h-11 items-center gap-2 text-sm font-bold text-river-600 sm:col-start-2 sm:justify-end"
          >
            Siguiente: {next.title}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  )
}

export function GuideSection() {
  const chapters = useVisibleChapters()
  return (
    <Routes>
      <Route index element={<GuideIndex chapters={chapters} />} />
      <Route path=":slug" element={<GuideChapterPage chapters={chapters} />} />
    </Routes>
  )
}
