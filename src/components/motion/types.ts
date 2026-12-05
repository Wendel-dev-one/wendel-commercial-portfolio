import type { CSSProperties, ElementType, ReactNode } from 'react'

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none'

export interface RevealOptions {
  /** Direção de entrada do elemento. Padrão: 'up' */
  direction?: RevealDirection
  /** Duração da transição em segundos. Padrão: 0.6 */
  duration?: number
  /** Atraso antes de iniciar a animação em segundos. Padrão: 0 */
  delay?: number
  /** Distância do deslocamento inicial em pixels. Padrão: 20 */
  distance?: number
  /** Escala inicial do elemento (ex: 0.95). Padrão: 1 */
  scale?: number
  /** Se true, anima apenas na primeira entrada na viewport. Padrão: true */
  once?: boolean
  /** Porcentagem visível (0 a 1) para disparar a animação. Padrão: 0.12 */
  threshold?: number
  /** Margem do IntersectionObserver (ex: '0px 0px -40px 0px'). Padrão: '0px' */
  rootMargin?: string
  /** Função de temporização CSS. Padrão: cubic-bezier(0.22, 1, 0.36, 1) */
  easing?: string
}

export interface RevealProps extends RevealOptions {
  children: ReactNode
  /** Elemento HTML/componente renderizado como wrapper. Padrão: 'div' */
  as?: ElementType
  className?: string
  style?: CSSProperties
}

export interface StaggerProps extends RevealOptions {
  children: ReactNode
  /** Intervalo em segundos entre cada elemento filho. Padrão: 0.08 */
  staggerDelay?: number
  /** Atraso inicial em segundos antes do primeiro filho animar. Padrão: 0 */
  delayChildren?: number
  /** Elemento HTML/componente renderizado como container. Padrão: 'div' */
  as?: ElementType
  className?: string
  style?: CSSProperties
}
