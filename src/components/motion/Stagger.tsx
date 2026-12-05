import { Children, cloneElement, isValidElement, useMemo, type CSSProperties, type ReactElement } from 'react'
import { MOTION_DEFAULTS, STAGGER_DEFAULTS } from './config'
import { StaggerContext } from './context'
import { useInView, useReducedMotion } from './hooks'
import { Reveal } from './Reveal'
import type { RevealProps, StaggerProps } from './types'

interface ListItemProps {
  children?: React.ReactNode
  className?: string
  style?: CSSProperties
}

export function Stagger({
  children,
  staggerDelay = STAGGER_DEFAULTS.staggerDelay,
  delayChildren = STAGGER_DEFAULTS.delayChildren,
  direction = MOTION_DEFAULTS.direction,
  duration = MOTION_DEFAULTS.duration,
  delay = MOTION_DEFAULTS.delay,
  distance = MOTION_DEFAULTS.distance,
  scale = MOTION_DEFAULTS.scale,
  once = MOTION_DEFAULTS.once,
  threshold = STAGGER_DEFAULTS.threshold,
  rootMargin = MOTION_DEFAULTS.rootMargin,
  easing = MOTION_DEFAULTS.easing,
  as: Component = 'div',
  className = '',
  style,
}: StaggerProps) {
  const reducedMotion = useReducedMotion()
  const { ref, inView } = useInView<HTMLElement>({
    once,
    threshold,
    rootMargin,
    disabled: reducedMotion,
  })

  const isVisible = reducedMotion ? true : inView

  const contextValue = useMemo(
    () => ({
      inView: isVisible,
      defaults: {
        direction,
        duration,
        delay,
        distance,
        scale,
        once,
        threshold,
        rootMargin,
        easing,
      },
    }),
    [isVisible, direction, duration, delay, distance, scale, once, threshold, rootMargin, easing],
  )

  const items = Children.toArray(children)

  return (
    <StaggerContext.Provider value={contextValue}>
      <Component ref={ref} className={className} style={style}>
        {items.map((child, index) => {
          const itemDelay = delayChildren + index * staggerDelay

          if (isValidElement(child) && child.type === Reveal) {
            const revealChild = child as ReactElement<RevealProps>
            const ownDelay = revealChild.props.delay ?? 0
            return cloneElement(revealChild, {
              key: revealChild.key ?? index,
              delay: itemDelay + ownDelay,
            })
          }

          if (isValidElement(child) && child.type === 'li') {
            const liChild = child as ReactElement<ListItemProps>
            return (
              <Reveal
                as="li"
                key={liChild.key ?? index}
                delay={itemDelay}
                className={liChild.props.className}
                style={liChild.props.style}
              >
                {liChild.props.children}
              </Reveal>
            )
          }

          const key = isValidElement(child) && child.key != null ? child.key : index
          return (
            <Reveal key={key} delay={itemDelay}>
              {child}
            </Reveal>
          )
        })}
      </Component>
    </StaggerContext.Provider>
  )
}
