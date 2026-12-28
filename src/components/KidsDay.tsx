import { useState } from 'react'
import type { KidsDay as KidsDayData } from '../data/kids2027'
import { DrawPad } from './DrawPad'
import { KidsAdventure } from './KidsAdventure'
import type { KidsAdventureState } from './kidsAdventureState'
import { KidsJournal } from './KidsJournal'

const SECTIONS = [
  { id: 'lesson', label: 'Lesson' },
  { id: 'activity', label: 'Activity' },
  { id: 'adventure', label: 'Adventure' },
] as const

type SectionId = (typeof SECTIONS)[number]['id']

const SECTION_PILL: Record<SectionId, (day: KidsDayData) => string> = {
  lesson: (day) => `Day ${day.day} — ${day.title}`,
  activity: () => 'Activity',
  adventure: () => 'My Devotional Adventure',
}

export function KidsDay({
  day,
  adventure,
  notes,
  onAdventureChange,
  onNotesChange,
}: {
  day: KidsDayData
  adventure: KidsAdventureState
  notes: Record<string, string>
  onAdventureChange: (next: KidsAdventureState) => void
  onNotesChange: (key: string, value: string) => void
}) {
  const [section, setSection] = useState<SectionId>('lesson')

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.9fr)] lg:items-start">
      <article className="kids-card overflow-hidden">
        <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-10">
          <p className="kids-pill mb-4">{SECTION_PILL[section](day)}</p>
          {section === 'lesson' && (
            <h2 className="kids-title font-campaign text-[clamp(1.6rem,4vw,2.2rem)] mb-4">{day.lessonTitle}</h2>
          )}

          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Kids day sections">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={section === item.id}
                onClick={() => setSection(item.id)}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                  section === item.id ? 'bg-[#f26923] text-white' : 'bg-[#efe4d8] text-[#1c1410]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {section === 'lesson' && (
            <>
              <blockquote className="mb-8 border-l-4 border-[#f26923] bg-[#efe4d8] px-4 py-4">
                <p className="text-[1.05rem] leading-8 text-[#1c1410]">{day.scripture}</p>
              </blockquote>
              <div className="reading-measure">
                {day.story.map((para) => (
                  <p key={para} className="kids-body text-[1.05rem] leading-8 mb-4">{para}</p>
                ))}
              </div>
              <section className="kids-reflect mt-6">
                <img src="/kids/icons/think.png" alt="" className="kids-icon" />
                <div>
                  <h3 className="kids-title text-lg font-bold mb-1">Let’s think:</h3>
                  <p className="kids-body leading-7">{day.think}</p>
                </div>
              </section>
              <section className="kids-reflect mt-6">
                <img src="/kids/icons/remember.png" alt="" className="kids-icon" />
                <div>
                  <h3 className="kids-title text-lg font-bold mb-1">Remember:</h3>
                  <p className="kids-body leading-7">{day.remember}</p>
                </div>
              </section>
              <section className="kids-reflect mt-6">
                <img src="/kids/icons/pray.png" alt="" className="kids-icon" />
                <div>
                  <h3 className="kids-title text-lg font-bold mb-1">Let’s pray:</h3>
                  <p className="kids-body leading-7">{day.pray}</p>
                </div>
              </section>
            </>
          )}

          {section === 'activity' && (
            <>
              <p className="kids-body leading-7 mb-4">
                This page is for children who cannot read yet. A grown-up can help with circling, coloring, and the maze.
              </p>
              <img
                src={day.activityImage}
                alt={`Day ${day.day} activity: ${day.lessonTitle}`}
                className="w-full h-auto rounded-sm border border-[#f26923]/20 mb-6"
              />
              <ul className="mb-6 space-y-2 kids-body">
                {day.activityPrompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
              <h3 className="kids-title font-campaign text-2xl mb-3">Draw here</h3>
              <DrawPad storageKey={`kidsDrawing2027-day-${day.day}`} prompt={day.drawPrompt} />
            </>
          )}

          {section === 'adventure' && (
            <>
              <p className="kids-body leading-7 mb-6">
                My Devotional Adventure is for children who can read. Work through each part, then write in the journal.
              </p>
              <KidsAdventure day={day} state={adventure} onChange={onAdventureChange} />
            </>
          )}
        </div>
        <div className="kids-page-footer">
          <span>10 Days of Prayer</span>
          <span>DAY {day.day}</span>
        </div>
      </article>

      <div className="lg:sticky lg:top-[calc(var(--nav-offset)+0.75rem)] lg:max-h-[calc(100svh-var(--nav-offset)-1.5rem)] lg:overflow-y-auto">
        <KidsJournal day={day} notes={notes} onNotesChange={onNotesChange} />
      </div>
    </div>
  )
}
