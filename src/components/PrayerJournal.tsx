import { useEffect, useRef } from 'react'

interface JournalSections {
  prayer: string
  reflections: string
  requests: string
  answers: string
}

interface PrayerJournalProps {
  currentDay: number
  notes: Record<number, JournalSections>
  onNotesChange: (day: number, section: keyof JournalSections, value: string) => void
}

const FIELDS: {
  key: keyof JournalSections
  label: string
  placeholder: string
  rows: number
}[] = [
  { key: 'prayer', label: 'Dear Lord,', placeholder: 'Write your prayer here...', rows: 8 },
  { key: 'reflections', label: 'What spoke to my heart today:', placeholder: 'Share your thoughts and reflections...', rows: 8 },
  { key: 'requests', label: 'Prayer requests:', placeholder: 'List your prayer requests...', rows: 6 },
  { key: 'answers', label: 'Answers to prayer:', placeholder: 'Record answered prayers...', rows: 6 },
]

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
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
      />
    </label>
  )
}

export function PrayerJournal({ currentDay, notes, onNotesChange }: PrayerJournalProps) {
  const currentNotes = notes[currentDay] || {
    prayer: '',
    reflections: '',
    requests: '',
    answers: ''
  }

  return (
    <section className="bg-paper text-purple rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.28)] overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-gold via-ember to-magenta" />
      <div className="px-4 sm:px-5 md:px-8 pt-6 pb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#eadfce]">
        <div>
          <p className="kicker mb-1">Personal reflection</p>
          <h3 className="text-2xl font-campaign text-purple my-0">My Prayer Journal</h3>
        </div>
        <p className="text-sm text-purple/70 italic mb-1">Day {currentDay} of 10</p>
      </div>

      <div className="notebook-lines min-h-[28rem] sm:min-h-[560px]">
        {FIELDS.map((field) => (
          <JournalField
            key={field.key}
            id={`journal-${field.key}`}
            label={field.label}
            placeholder={field.placeholder}
            rows={field.rows}
            value={currentNotes[field.key]}
            onChange={(value) => onNotesChange(currentDay, field.key, value)}
          />
        ))}
      </div>

      <p className="text-sm text-purple/60 italic text-center py-4">Your journal entries save automatically on this device.</p>
    </section>
  )
}
