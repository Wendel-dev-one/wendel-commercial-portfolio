import type { CSSProperties } from 'react'
import { MOTION_DEFAULTS, getDirectionOffset } from './config'
import { useStaggerContext } from './context'
import { useInView, useReducedMotion } from './hooks'
import type { RevealProps } from './types'

type RevealCSSProperties = CSSProperties & {
  '--reveal-duration'?: string
  '--reveal-delay'?: string
  '--reveal-easing'?: string
  '--reveal-x'?: string
  '--reveal-y'?: string
  '--reveal-scale'?: string | number
}

export function Reveal({
  children,
  direction,
  duration,
  delay,
  distance,
  scale,
  once,
  threshold,
  rootMargin,
  easing,
  as: Component = 'div',
  className = '',
  style,
}: RevealProps) {
  const stagger = useStaggerContext()
  const reducedMotion = useReducedMotion()

  const resolvedDirection = direction ?? stagger?.defaults.direction ?? MOTION_DEFAULTS.direction
  const resolvedDuration = duration ?? stagger?.defaults.duration ?? MOTION_DEFAULTS.duration
  const resolvedDelay = delay ?? stagger?.defaults.delay ?? MOTION_DEFAULTS.delay
  const resolvedDistance = distance ?? stagger?.defaults.distance ?? MOTION_DEFAULTS.distance
  const resolvedScale = scale ?? stagger?.defaults.scale ?? MOTION_DEFAULTS.scale
  const resolvedOnce = once ?? stagger?.defaults.once ?? MOTION_DEFAULTS.once
  const resolvedThreshold = threshold ?? stagger?.defaults.threshold ?? MOTION_DEFAULTS.threshold
  const resolvedRootMargin = rootMargin ?? stagger?.defaults.rootMargin ?? MOTION_DEFAULTS.rootMargin
  const resolvedEasing = easing ?? stagger?.defaults.easing ?? MOTION_DEFAULTS.easing

  const { ref, inView: ownInView } = useInView<HTMLElement>({
    once: resolvedOnce,
    threshold: resolvedThreshold,
    rootMargin: resolvedRootMargin,
    disabled: reducedMotion || stagger !== null,
  })

  const isVisible = reducedMotion ? true : stagger ? stagger.inView : ownInView
  const { x, y } = getDirectionOffset(resolvedDirection, resolvedDistance)

  const motionStyle: RevealCSSProperties = reducedMotion
    ? { ...style }
    : {
        '--reveal-duration': `${resolvedDuration}s`,
        '--reveal-delay': `${resolvedDelay}s`,
        '--reveal-easing': resolvedEasing,
        '--reveal-x': `${x}px`,
        '--reveal-y': `${y}px`,
        '--reveal-scale': resolvedScale,
        ...style,
      }

  return (
    <Component
      ref={stagger ? undefined : ref}
      data-reveal={isVisible ? 'visible' : 'hidden'}
      className={className}
      style={motionStyle}
    >
      {children}
    </Component>
  )
}
