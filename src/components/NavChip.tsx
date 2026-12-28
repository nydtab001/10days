export function NavChip({
  active,
  onClick,
  label,
  title,
  today = false,
}: {
  active: boolean
  onClick: () => void
  label: string
  title?: string
  today?: boolean
}) {
  const accessibleName = today ? `${title || label}, today` : title || label
  return (
    <button
      type="button"
      onClick={onClick}
      title={accessibleName}
      aria-label={accessibleName}
      aria-current={active ? 'page' : undefined}
      className={`nav-chip shrink-0 min-h-11 min-w-11 px-3 rounded-full text-sm font-semibold border ${
        active
          ? 'bg-gold text-purple-deep border-gold'
          : today
            ? 'nav-chip-today bg-transparent text-white border-gold'
            : 'bg-transparent text-white border-white/25 hover:border-gold'
      }`}
    >
      {label}
    </button>
  )
}
