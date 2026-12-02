import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AccessContext } from '../../hooks/useAccess'
import type { Access } from '../../hooks/useAccess'
import { sectionPermissions } from '../../hooks/useAccess'
import { guideChapters } from '../../guide-content'
import { guideImages } from '../../guide-images'
import { GuideSection } from './GuideSection'

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

function renderGuide(path: string, access: Access) {
  return render(
    <AccessContext.Provider value={access}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/admin/guia/*" element={<GuideSection />} />
        </Routes>
      </MemoryRouter>
    </AccessContext.Provider>,
  )
}

const pierOnly: Access = {
  general: false,
  permissions: [sectionPermissions.muelle],
}

it('lists only the chapters for the sections this person can open', () => {
  renderGuide('/admin/guia', pierOnly)
  const list = screen.getByRole('list')
  expect(
    within(list).getByRole('link', { name: /Parte del muelle/ }),
  ).toBeTruthy()
  expect(within(list).getByRole('link', { name: /Mi cuenta/ })).toBeTruthy()
  expect(within(list).queryByRole('link', { name: /Noticias/ })).toBeNull()
  expect(within(list).queryByRole('link', { name: /Usuarios/ })).toBeNull()
})

it('shows every chapter to a general administrator', () => {
  renderGuide('/admin/guia', { general: true, permissions: [] })
  expect(within(screen.getByRole('list')).getAllByRole('link')).toHaveLength(
    guideChapters.length,
  )
})

it('renders a chapter with its steps, screenshots and neighbours', () => {
  renderGuide('/admin/guia/parte-del-muelle', pierOnly)
  expect(
    screen.getByRole('heading', { level: 1, name: 'Parte del muelle' }),
  ).toBeTruthy()
  expect(
    screen.getByText('Publicar parte', { selector: 'strong' }),
  ).toBeTruthy()
  expect(
    screen.getAllByRole('img', { name: /Captura del panel/ }),
  ).toHaveLength(3)
  const nav = screen.getByRole('navigation', { name: 'Capítulos de la guía' })
  expect(
    within(nav).getByRole('link', { name: /Anterior: Moverse/ }),
  ).toBeTruthy()
  expect(
    within(nav).getByRole('link', { name: /Siguiente: Mi cuenta/ }),
  ).toBeTruthy()
})

it('does not open a chapter outside this person sections', () => {
  renderGuide('/admin/guia/usuarios', pierOnly)
  expect(
    screen.getByRole('heading', { name: 'Capítulo no disponible' }),
  ).toBeTruthy()
  expect(
    screen.queryByText('Invitar usuario', { selector: 'strong' }),
  ).toBeNull()
})

describe('guide content', () => {
  it('uses unique chapter addresses', () => {
    const slugs = guideChapters.map((chapter) => chapter.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('points every screenshot to an existing image', () => {
    const missing = guideChapters
      .flatMap((chapter) => chapter.blocks)
      .flatMap((block) => (block.kind === 'shots' ? block.items : []))
      .filter((shot) => !guideImages[shot.image])
      .map((shot) => shot.image)
    expect(missing).toEqual([])
  })

  it('gates chapters only with real section permissions', () => {
    const known = new Set<string>(Object.values(sectionPermissions))
    for (const chapter of guideChapters)
      if (chapter.permission) expect(known).toContain(chapter.permission)
  })
})
