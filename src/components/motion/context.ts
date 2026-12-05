import { createContext, useContext } from 'react'
import type { RevealOptions } from './types'

export interface StaggerContextValue {
  inView: boolean
  defaults: RevealOptions
}

export const StaggerContext = createContext<StaggerContextValue | null>(null)

export function useStaggerContext(): StaggerContextValue | null {
  return useContext(StaggerContext)
}
