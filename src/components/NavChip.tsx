export function NavChip({
  active,
  onClick,
  label,
  title,
}: {
  active: boolean
  onClick: () => void
  label: string
  title?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title || label}
      aria-label={title || label}
      aria-current={active ? 'page' : undefined}
      className={`shrink-0 min-h-11 min-w-11 px-3 rounded-full text-sm font-semibold border ${
        active
          ? 'bg-gold text-purple-deep border-gold'
          : 'bg-transparent text-white border-white/25 hover:border-gold'
      }`}
    >
      {label}
    </button>
  )
}
