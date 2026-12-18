import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timer

    if (hash) {
      timer = window.setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
        target?.focus({ preventScroll: true })
      }, 180)
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }

    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}
