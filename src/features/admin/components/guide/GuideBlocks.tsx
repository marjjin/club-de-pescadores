import { Lightbulb, TriangleAlert } from 'lucide-react'
import type { GuideBlock } from '../../guide-content'
import { GuideShots } from './GuideShots'
import { RichText } from './RichText'

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case 'heading':
      return <h2 className="pt-2 text-lg font-extrabold">{block.text}</h2>
    case 'text':
      return (
        <p className="text-sm leading-6 text-ink-600">
          <RichText text={block.text} />
        </p>
      )
    case 'steps':
    case 'list': {
      const List = block.kind === 'steps' ? 'ol' : 'ul'
      return (
        <List
          className={`grid gap-2 pl-5 text-sm leading-6 text-ink-600 ${block.kind === 'steps' ? 'list-decimal marker:font-bold marker:text-navy-900' : 'list-disc'}`}
        >
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      )
    }
    case 'tip': {
      const warning = block.tone === 'warning'
      const Icon = warning ? TriangleAlert : Lightbulb
      return (
        <aside
          className={`flex gap-3 rounded-lg border-l-4 p-4 text-sm leading-6 ${warning ? 'border-red-700 bg-red-50' : 'border-sun-400 bg-mist-50'}`}
        >
          <Icon
            size={18}
            aria-hidden="true"
            className={`mt-0.5 shrink-0 ${warning ? 'text-red-700' : 'text-navy-900'}`}
          />
          <div>
            <p className="font-bold text-navy-900">{block.title}</p>
            <p className="text-ink-600">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      )
    }
    case 'shots':
      return <GuideShots items={block.items} />
    case 'table':
      return (
        <div className="overflow-hidden rounded-lg border border-navy-900/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-950 text-white">
              <tr>
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="px-3 py-2 font-semibold"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/10 bg-white">
              {block.rows.map(([name, detail]) => (
                <tr key={name}>
                  <th
                    scope="row"
                    className="w-2/5 px-3 py-2 align-top font-semibold text-navy-900"
                  >
                    {name}
                  </th>
                  <td className="px-3 py-2 align-top text-ink-600">
                    <RichText text={detail} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export function GuideBlocks({ blocks }: { blocks: readonly GuideBlock[] }) {
  return (
    <div className="grid gap-4">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  )
}
