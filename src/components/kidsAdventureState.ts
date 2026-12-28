import type { KidsDay } from '../data/kids2027'

export interface KidsAdventureState {
  fillIns: string[]
  choice: string
  match: Record<string, string>
  order: string[]
  memory: string
}

export function emptyAdventure(day: KidsDay): KidsAdventureState {
  return {
    fillIns: day.fillIns.map(() => ''),
    choice: '',
    match: {},
    order: [],
    memory: '',
  }
}
