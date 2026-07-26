import { createContext, useContext, useEffect, useState, type FC, type ReactNode } from 'react'

export type Density = 'comfortable' | 'compact'

interface Preferences {
  density: Density
  reduceMotion: boolean
}

interface PreferencesContextValue extends Preferences {
  setDensity: (density: Density) => void
  setReduceMotion: (value: boolean) => void
  reset: () => void
}

const STORAGE_KEY = 'bunko:preferences'

const defaults: Preferences = { density: 'comfortable', reduceMotion: false }

function readStored(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      density: parsed.density === 'compact' ? 'compact' : 'comfortable',
      reduceMotion: Boolean(parsed.reduceMotion),
    }
  } catch {
    return defaults
  }
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export const PreferencesProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [density, setDensity] = useState<Density>(() => readStored().density)
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => readStored().reduceMotion)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ density, reduceMotion }))
    } catch {
      // Private browsing or full storage quota — preference just won't persist.
    }
  }, [density, reduceMotion])

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion)
  }, [reduceMotion])

  const reset = () => {
    setDensity(defaults.density)
    setReduceMotion(defaults.reduceMotion)
  }

  return (
    <PreferencesContext.Provider value={{ density, reduceMotion, setDensity, setReduceMotion, reset }}>
      {children}
    </PreferencesContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within a PreferencesProvider')
  return ctx
}
