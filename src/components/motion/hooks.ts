import { useEffect, useRef, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

/**
 * Observa a preferência de movimento reduzido do sistema operacional.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(getInitialReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    setReduced(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

interface UseInViewOptions {
  once?: boolean
  threshold?: number
  rootMargin?: string
  disabled?: boolean
}

/**
 * Observa quando um elemento entra ou sai da viewport usando IntersectionObserver.
 * Garante fallback visível caso IntersectionObserver não esteja disponível.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  once = true,
  threshold = 0.12,
  rootMargin = '0px',
  disabled = false,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState<boolean>(() => {
    if (disabled) return true
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true
    }
    return false
  })

  useEffect(() => {
    if (disabled || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) {
            observer.disconnect()
          }
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin, disabled])

  return { ref, inView }
}
