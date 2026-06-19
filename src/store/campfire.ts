import { create } from 'zustand'

interface CampfireState {
  fireIntensity: number
  isSoundOn: boolean
  addWood: () => void
  decreaseFire: (delta: number) => void
  toggleSound: () => void
}

export const useCampfireStore = create<CampfireState>((set) => ({
  fireIntensity: 70,
  isSoundOn: true,
  addWood: () =>
    set((state) => ({
      fireIntensity: Math.min(100, state.fireIntensity + 35),
    })),
  decreaseFire: (delta) =>
    set((state) => ({
      fireIntensity: Math.max(5, state.fireIntensity - delta),
    })),
  toggleSound: () =>
    set((state) => ({
      isSoundOn: !state.isSoundOn,
    })),
}))
