import { useMemo, useState } from 'react'
import type { KidsDay } from '../data/kids2027'
import type { KidsAdventureState } from './kidsAdventureState'

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, '')
}

function answersMatch(given: string, expected: string) {
  return normalize(given) === normalize(expected)
}

function shuffledRights(day: KidsDay) {
  const rights = (day.match || []).map((pair) => pair.right)
  return [...rights].sort((a, b) => `${day.day}-${a}`.localeCompare(`${day.day}-${b}`) * (day.day % 2 === 0 ? 1 : -1))
}

export function KidsAdventure({
  day,
  state,
  onChange,
}: {
  day: KidsDay
  state: KidsAdventureState
  onChange: (next: KidsAdventureState) => void
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const rights = useMemo(() => shuffledRights(day), [day])
  const usedRights = new Set(Object.values(state.match))

  const fillOk = day.fillIns.every((item, index) => answersMatch(state.fillIns[index] || '', item.answer))
  const choiceOk = state.choice === day.choice.answer
  const matchOk = !day.match || day.match.every((pair) => state.match[pair.left] === pair.right)
  const orderOk = !day.order || day.order.answer.every((item, index) => state.order[index] === item)
  const memoryOk = answersMatch(state.memory, day.memory.answer)
  const allOk = fillOk && choiceOk && matchOk && orderOk && memoryOk

  const toggleOrder = (item: string) => {
    if (state.order.includes(item)) {
      onChange({ ...state, order: state.order.filter((entry) => entry !== item) })
      return
    }
    onChange({ ...state, order: [...state.order, item] })
  }

  const chooseMatch = (right: string) => {
    if (!selectedLeft) return
    const next = { ...state.match }
    Object.keys(next).forEach((left) => {
      if (next[left] === right) delete next[left]
    })
    next[selectedLeft] = right
    onChange({ ...state, match: next })
    setSelectedLeft(null)
  }

  return (
    <div className="space-y-8">
      <section>
        <h3 className="kids-title font-campaign text-2xl mb-3">1. Complete the sentences</h3>
        <div className="space-y-3">
          {day.fillIns.map((item, index) => {
            const [before, after] = item.prompt.split(/_{2,}/)
            return (
              <label key={item.prompt} className="block kids-body leading-8">
                <span>{before}</span>
                <input
                  value={state.fillIns[index] || ''}
                  onChange={(event) => {
                    const fillIns = [...state.fillIns]
                    fillIns[index] = event.target.value
                    onChange({ ...state, fillIns })
                  }}
                  className="mx-1 min-h-11 w-[min(100%,12rem)] rounded-sm border border-[#f26923]/35 bg-white px-3 text-[#1c1410]"
                  aria-label={`Blank ${index + 1}`}
                />
                <span>{after}</span>
              </label>
            )
          })}
        </div>
      </section>

      <section>
        <h3 className="kids-title font-campaign text-2xl mb-2">2. Choose the correct answer</h3>
        {day.choice.heading && <p className="font-semibold text-[#1c1410] mb-2">{day.choice.heading}</p>}
        <p className="kids-body leading-7 mb-3">{day.choice.question}</p>
        <div className="grid gap-2">
          {day.choice.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onChange({ ...state, choice: option })}
              className={`min-h-12 rounded-sm border px-4 py-3 text-left ${
                state.choice === option ? 'border-[#f26923] bg-[#efe4d8] font-semibold text-[#1c1410]' : 'border-[#f26923]/20 bg-white text-[#241c18]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </section>

      {day.match && (
        <section>
          <h3 className="kids-title font-campaign text-2xl mb-2">3. Match the ideas</h3>
          <p className="kids-body leading-7 mb-3">Tap an orange idea, then tap the cream idea that belongs with it.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              {day.match.map((pair) => (
                <button
                  key={pair.left}
                  type="button"
                  onClick={() => setSelectedLeft(pair.left)}
                  className={`min-h-12 rounded-full px-4 py-2 text-left font-semibold ${
                    selectedLeft === pair.left ? 'bg-[#1c1410] text-white' : 'bg-[#f26923] text-white'
                  }`}
                >
                  {pair.left}
                  {state.match[pair.left] ? ` → ${state.match[pair.left]}` : ''}
                </button>
              ))}
            </div>
            <div className="grid gap-2">
              {rights.map((right) => (
                <button
                  key={right}
                  type="button"
                  onClick={() => chooseMatch(right)}
                  disabled={!selectedLeft}
                  className={`min-h-12 rounded-full px-4 py-2 text-left font-semibold ${
                    usedRights.has(right) ? 'bg-[#1c1410] text-white' : 'bg-[#efe4d8] text-[#1c1410]'
                  } disabled:opacity-70`}
                >
                  {right}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {day.order && (
        <section>
          <h3 className="kids-title font-campaign text-2xl mb-2">3. Put them in order</h3>
          <p className="kids-body leading-7 mb-3">{day.order.prompt}</p>
          <div className="grid gap-2">
            {day.order.items.map((item) => {
              const position = state.order.indexOf(item)
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleOrder(item)}
                  className="flex min-h-12 items-center gap-3 rounded-sm border border-[#f26923]/20 bg-white px-4 py-3 text-left text-[#241c18]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26923] text-sm font-bold text-white">
                    {position >= 0 ? position + 1 : ''}
                  </span>
                  {item}
                </button>
              )
            })}
          </div>
        </section>
      )}

      <section>
        <h3 className="kids-title font-campaign text-2xl mb-2">4. Think and answer</h3>
        <p className="kids-body leading-7">Write your answers in My Kids Journal.</p>
      </section>

      <section>
        <h3 className="kids-title font-campaign text-2xl mb-3">5. Memory challenge</h3>
        <p className="kids-body leading-8 mb-3">{day.memory.prompt}</p>
        <input
          value={state.memory}
          onChange={(event) => onChange({ ...state, memory: event.target.value })}
          className="min-h-11 w-[min(100%,16rem)] rounded-sm border border-[#f26923]/35 bg-white px-3 text-[#1c1410]"
          aria-label="Memory challenge answer"
        />
        {day.memory.reference && <p className="mt-2 text-sm italic text-[#1c1410]/70">{day.memory.reference}</p>}
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="min-h-11 rounded-full bg-[#f26923] px-5 py-2 text-sm font-bold uppercase tracking-[0.12em] text-white"
        >
          Check my answers
        </button>
        {checked && (
          <p className={`text-sm font-semibold ${allOk ? 'text-[#1c1410]' : 'text-[#c2410c]'}`}>
            {allOk ? 'Well done! You remembered today’s lesson.' : 'Look at the lesson again and try the ones that are still open.'}
          </p>
        )}
      </div>
    </div>
  )
}
