export default function StackChips({ items, limit }: { items: string[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items
  const rest = limit ? items.length - shown.length : 0
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((s) => (
        <li key={s} className="rounded-md bg-accent-soft px-2 py-1 text-xs font-medium text-accent">
          {s}
        </li>
      ))}
      {rest > 0 && <li className="px-1 py-1 text-xs text-muted">+{rest}</li>}
    </ul>
  )
}
