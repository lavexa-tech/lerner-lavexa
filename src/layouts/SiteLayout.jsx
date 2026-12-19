import { useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from '../components/chrome/Footer'
import { Header } from '../components/chrome/Header'
import { ScrollToTop } from '../components/chrome/ScrollToTop'

export function SiteLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const pendingOutlet = useRef(outlet)
  const renderedKey = useRef(location.key)
  const transitionActiveRef = useRef(false)
  const [page, setPage] = useState({ key: location.key, outlet })
  const [transitionPhase, setTransitionPhase] = useState('enter')
  const [transitionActive, setTransitionActive] = useState(false)

  useEffect(() => {
    pendingOutlet.current = outlet
  }, [outlet])

  useEffect(() => {
    if (renderedKey.current === location.key) {
      if (transitionActiveRef.current) {
        transitionActiveRef.current = false
        setTransitionPhase('enter')
        setTransitionActive(false)
      }
      return undefined
    }

    const destinationKey = location.key
    transitionActiveRef.current = true
    setTransitionPhase('exit')
    setTransitionActive(true)

    const swapTimer = window.setTimeout(() => {
      renderedKey.current = destinationKey
      setPage({ key: destinationKey, outlet: pendingOutlet.current })
      setTransitionPhase('enter')
    }, 150)
    const finishTimer = window.setTimeout(() => {
      transitionActiveRef.current = false
      setTransitionActive(false)
    }, 620)

    return () => {
      window.clearTimeout(swapTimer)
      window.clearTimeout(finishTimer)
    }
  }, [location.key])

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return undefined

    const targets = main.querySelectorAll('[data-reveal]')
    const showAll = () => targets.forEach((target) => target.classList.add('is-visible'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      showAll()
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    targets.forEach((target) => observer.observe(target))
    const fallbackTimer = window.setTimeout(showAll, 900)
    return () => {
      window.clearTimeout(fallbackTimer)
      observer.disconnect()
    }
  }, [page.key])

  return (
    <div className="flex min-h-svh flex-col bg-background text-on-surface font-body">
      <ScrollToTop />
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-[60] -translate-y-16 rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary transition focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative isolate flex-1 outline-none">
        <div className={`route-content route-content--${transitionPhase}`} key={page.key}>
          {page.outlet}
        </div>
        <div
          aria-hidden="true"
          className={`route-light-sweep ${transitionActive ? 'is-active' : ''}`}
        />
      </main>
      <Footer />
    </div>
  )
}
