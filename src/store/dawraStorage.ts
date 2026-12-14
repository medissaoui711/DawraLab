import { createJSONStorage, type StateStorage } from 'zustand/middleware'

/**
 * DawraLab storage with a one-way compatibility read for CircuitLab-era data.
 * Existing browser state is copied to the new key on first access and is never
 * discarded during migration.
 */
export const dawraStateStorage: StateStorage = {
  getItem(name: string): string | null {
    const current = localStorage.getItem(name)
    if (current !== null) return current

    const legacyName = name.replace(/^dawralab:/, 'circuit-lab:')
    if (legacyName === name) return null

    const legacy = localStorage.getItem(legacyName)
    if (legacy !== null) localStorage.setItem(name, legacy)
    return legacy
  },
  setItem(name: string, value: string): void {
    localStorage.setItem(name, value)
  },
  removeItem(name: string): void {
    localStorage.removeItem(name)
  },
}

export const dawraStorage = createJSONStorage(() => dawraStateStorage)
