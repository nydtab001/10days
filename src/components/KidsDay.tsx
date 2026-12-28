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
      <article className="bg-paper text-purple rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.28)] overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-gold via-ember to-magenta" />
        <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-10">
          <p className="kicker mb-2">Day {day.day} of 10 · {day.title}</p>
          <h2 className="font-campaign text-[clamp(1.6rem,4vw,2rem)] text-purple mb-4">{day.lessonTitle}</h2>

          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Kids day sections">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={section === item.id}
                onClick={() => setSection(item.id)}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                  section === item.id ? 'bg-purple text-white' : 'bg-mist text-purple'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {section === 'lesson' && (
            <>
              <blockquote className="scripture-panel rounded-sm px-4 py-5 sm:px-5 sm:py-6 mb-8">
                <p className="font-campaign text-base sm:text-lg md:text-xl leading-7 sm:leading-8">{day.scripture}</p>
              </blockquote>
              <div className="reading-measure">
                {day.story.map((para) => (
                  <p key={para} className="text-[1.05rem] leading-8 mb-4 text-purple-deep">{para}</p>
                ))}
              </div>
              <section className="mt-6 bg-mist px-4 py-4 border-l-4 border-gold">
                <h3 className="text-lg font-bold mb-2">Let’s think</h3>
                <p className="text-purple-deep leading-7">{day.think}</p>
              </section>
              <section className="mt-6">
                <h3 className="text-lg font-bold mb-2">Remember</h3>
                <p className="font-campaign text-xl text-purple">{day.remember}</p>
              </section>
              <section className="mt-6">
                <h3 className="text-lg font-bold mb-2">Let’s pray</h3>
                <p className="text-purple-deep leading-7 italic">{day.pray}</p>
              </section>
            </>
          )}

          {section === 'activity' && (
            <>
              <p className="text-purple-deep leading-7 mb-4">
                This page is for children who cannot read yet. A grown-up can help with circling, coloring, and the maze.
              </p>
              <img
                src={day.activityImage}
                alt={`Day ${day.day} activity: ${day.lessonTitle}`}
                className="w-full h-auto rounded-sm border border-purple/10 mb-6"
              />
              <ul className="mb-6 space-y-2 text-purple-deep">
                {day.activityPrompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
              <h3 className="font-campaign text-2xl mb-3">Draw here</h3>
              <DrawPad storageKey={`kidsDrawing2027-day-${day.day}`} prompt={day.drawPrompt} />
            </>
          )}

          {section === 'adventure' && (
            <>
              <p className="text-purple-deep leading-7 mb-6">
                My Devotional Adventure is for children who can read. Work through each part, then write in the journal.
              </p>
              <KidsAdventure day={day} state={adventure} onChange={onAdventureChange} />
            </>
          )}
        </div>
      </article>

      <div className="lg:sticky lg:top-[calc(var(--nav-offset)+0.75rem)] lg:max-h-[calc(100svh-var(--nav-offset)-1.5rem)] lg:overflow-y-auto">
        <KidsJournal day={day} notes={notes} onNotesChange={onNotesChange} />
      </div>
    </div>
  )
}
