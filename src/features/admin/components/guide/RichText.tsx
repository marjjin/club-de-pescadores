/** Renders guide text, turning **marked** words into bold without parsing HTML. */
export function RichText({ text }: { text: string }) {
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-bold text-navy-900">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}
