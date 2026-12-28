import { useEffect, useRef } from 'react'
import type { KidsDay } from '../data/kids2027'

function fitJournalField(el: HTMLTextAreaElement, minRows: number) {
  const line = parseFloat(getComputedStyle(el).lineHeight)
  el.style.height = `${minRows * line}px`
  const needed = Math.max(minRows, Math.ceil(el.scrollHeight / line))
  el.style.height = `${needed * line}px`
}

function JournalField({
  id,
  label,
  placeholder,
  rows,
  value,
  onChange,
}: {
  id: string
  label: string
  placeholder: string
  rows: number
  value: string
  onChange: (value: string) => void
}) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const resize = () => fitJournalField(el, rows)
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [rows, value])

  return (
    <label className="block" htmlFor={id}>
      <span className="journal-prompt">{label}</span>
      <textarea
        id={id}
        ref={ref}
        className="journal-write"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        placeholder={placeholder}
      />
    </label>
  )
}

export function KidsJournal({
  day,
  notes,
  onNotesChange,
}: {
  day: KidsDay
  notes: Record<string, string>
  onNotesChange: (key: string, value: string) => void
}) {
  return (
    <section className="bg-paper text-purple rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.28)] overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-gold via-ember to-magenta" />
      <div className="px-4 sm:px-5 md:px-8 pt-6 pb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#eadfce]">
        <div>
          <p className="kicker mb-1">Think and answer</p>
          <h3 className="text-2xl font-campaign text-purple my-0">My Kids Journal</h3>
        </div>
        <p className="text-sm text-purple/70 italic mb-1">Day {day.day} of 10</p>
      </div>

      <div className="notebook-lines min-h-[22rem] sm:min-h-[28rem]">
        {day.journal.map((field) => (
          <JournalField
            key={field.key}
            id={`kids-journal-${day.day}-${field.key}`}
            label={field.label}
            placeholder={field.placeholder}
            rows={5}
            value={notes[field.key] || ''}
            onChange={(value) => onNotesChange(field.key, value)}
          />
        ))}
      </div>

      <p className="text-sm text-purple/60 italic text-center py-4">A grown-up can help write. Entries save on this device.</p>
    </section>
  )
}
