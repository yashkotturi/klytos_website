import { STATUS_LABEL, type ProjectStatus } from '@/data/projects'

const styles: Record<ProjectStatus, string> = {
  current: 'bg-accent-soft text-status-current',
  completed: 'bg-[#e4f1ea] text-status-completed',
  upcoming: 'bg-[#f7ecdc] text-status-upcoming',
}

const dot: Record<ProjectStatus, string> = {
  current: 'bg-status-current',
  completed: 'bg-status-completed',
  upcoming: 'bg-status-upcoming',
}

export const statusText = (status: ProjectStatus) =>
  status === 'current' ? 'Now building' : STATUS_LABEL[status]

export default function StatusChip({
  status,
  className = '',
}: {
  status: ProjectStatus
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      {statusText(status)}
    </span>
  )
}
