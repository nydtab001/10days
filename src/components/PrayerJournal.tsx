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

export function PrayerJournal({ currentDay, notes, onNotesChange }: PrayerJournalProps) {
  const defaultNotes = {
    prayer: 'Dear Lord,\n\n\n\n',
    reflections: 'What spoke to my heart today:\n\n\n\n\n\n',
    requests: 'Prayer requests:\n\n\n\n\n\n',
    answers: 'Answers to prayer:\n\n\n\n'
  }

  const currentNotes = {
    ...defaultNotes,
    ...(notes[currentDay] || {})
  }

  return (
    <div className=" md:p-8 py-8 px-6 bg-gradient-to-b from-[#fdfcfb] to-[#f7f6f3] rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.8)] border border-[#e8e5df] relative notes-section md:mt-4 md:p-3">
      <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-dashed border-[#d4b5a0] md:mb-4 md:pb-3 md:flex-wrap">
        <h4 className="text-lg md:text-2xl text-[#5a4a3a] my-0 font-serif font-semibold flex-1">My Prayer Journal</h4>
        <div className="text-xs md:text-sm text-[#8b7355] italic bg-white py-1 px-3 rounded-xl border border-[#e8d5c4]">Day {currentDay} of 10</div>
      </div>
      
      <div className="notebook-lines shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)] -mx-3 md:mx-0 min-h-[600px]">
        <textarea
          className={`w-full p-6 pl-4 md:p-6 md:pl-12 bg-transparent font-serif text-sm md:text-base leading-[1.75em] resize-none transition-all duration-300 box-border focus:outline-none focus:ring-0 block border-b-2 border-[#cbd5e0] border-none mt-[0em] md:mt-0 ${
            currentNotes.prayer === defaultNotes.prayer ? 'text-red-700 italic' : 'text-gray-700'
          }`}
          value={currentNotes.prayer}
          onChange={(e) => onNotesChange(currentDay, 'prayer', e.target.value)}
          rows={6}
        />
        
        <textarea
          className={`w-full p-6 pl-4 md:p-6 md:pl-12 bg-transparent font-serif text-sm md:text-base leading-[1.75em] resize-none transition-all duration-300 box-border focus:outline-none focus:ring-0 block border-b-2 border-[#cbd5e0] border-none mt-[1.75em] md:mt-[2.5em] ${
            currentNotes.reflections === defaultNotes.reflections ? 'text-red-700 italic' : 'text-gray-700'
          }`}
          value={currentNotes.reflections}
          onChange={(e) => onNotesChange(currentDay, 'reflections', e.target.value)}
          rows={7}
        />
        
        <textarea
          className={`w-full p-6 pl-4 md:p-6 md:pl-12 bg-transparent font-serif text-sm md:text-base leading-[1.75em] resize-none transition-all duration-300 box-border focus:outline-none focus:ring-0 block border-b-2 border-[#cbd5e0] md:border-none mt-[1.75em] md:mt-[2em] ${
            currentNotes.requests === defaultNotes.requests ? 'text-red-700 italic' : 'text-gray-700'
          }`}
          value={currentNotes.requests}
          onChange={(e) => onNotesChange(currentDay, 'requests', e.target.value)}
          rows={7}
        />
        
        <textarea
          className={`w-full p-6 pl-4 md:p-6 md:pl-12 border-none bg-transparent font-serif text-sm md:text-base leading-[1.75em] resize-none transition-all duration-300 box-border focus:outline-none focus:ring-0 block mt-[1.75em] md:mt-[2.3em] ${
            currentNotes.answers === defaultNotes.answers ? 'text-red-700 italic' : 'text-gray-700'
          }`}
          value={currentNotes.answers}
          onChange={(e) => onNotesChange(currentDay, 'answers', e.target.value)}
          rows={6}
        />
      </div>
      
      <p className="text-sm text-[#8b7355] my-0 mt-4 italic text-center md:text-xs">✨ Your journal entries are automatically saved</p>
    </div>
  )
}
