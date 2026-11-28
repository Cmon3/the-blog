import type { ProjectStatus } from '@/content/types'

// The color lives only in the tiny dot; the label stays in the normal text
// color so it never depends on color alone (accessible) nor fails contrast.
const dot: Record<ProjectStatus, string> = {
  live: 'bg-dot-live',
  'in-progress': 'bg-dot-progress',
  planning: 'bg-muted',
  archived: 'bg-muted',
}

export default function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      {label}
    </span>
  )
}
