import type { RevealDirection, RevealOptions } from './types'

export const MOTION_EASING = {
  /** Curva suave e natural (ease-out quint/expo) para entradas profissionais */
  smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
  gentle: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const MOTION_DEFAULTS: Required<RevealOptions> = {
  direction: 'up',
  duration: 0.6,
  delay: 0,
  distance: 20,
  scale: 1,
  once: true,
  threshold: 0.12,
  rootMargin: '0px',
  easing: MOTION_EASING.smooth,
}

export const STAGGER_DEFAULTS = {
  staggerDelay: 0.08,
  delayChildren: 0,
  threshold: 0.08,
} as const

export function getDirectionOffset(direction: RevealDirection, distance: number): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance }
    case 'down':
      return { x: 0, y: -distance }
    case 'left':
      return { x: distance, y: 0 }
    case 'right':
      return { x: -distance, y: 0 }
    case 'none':
      return { x: 0, y: 0 }
  }
}
