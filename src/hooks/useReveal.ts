import { useEffect } from 'react'

/**
 * Adds an `is-visible` class to `.reveal` elements as they enter the viewport.
 * Graceful fallback: when IntersectionObserver is unavailable (or the user
 * prefers reduced motion) everything is revealed immediately.
 */
export function useReveal(): void {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const inView = rect.top < window.innerHeight && rect.bottom > 0
      if (inView) {
        element.classList.add('is-visible')
        return
      }
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])
}
