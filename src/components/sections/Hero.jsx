import { useEffect, useRef } from 'react'
import { home } from '../../content/about'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const finePointer = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine)',
    )
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!hero || !finePointer.matches || reduceMotion.matches) return undefined

    let frame = 0
    function handlePointerMove(event) {
      if (!finePointer.matches || reduceMotion.matches || event.pointerType !== 'mouse') return
      if (frame) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width - 0.5
        const y = (event.clientY - bounds.top) / bounds.height - 0.5
        hero.style.setProperty('--parallax-near-x', `${x * -18}px`)
        hero.style.setProperty('--parallax-near-y', `${y * -14}px`)
        hero.style.setProperty('--parallax-far-x', `${x * 10}px`)
        hero.style.setProperty('--parallax-far-y', `${y * 8}px`)
      })
    }

    function resetParallax() {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      hero.style.setProperty('--parallax-near-x', '0px')
      hero.style.setProperty('--parallax-near-y', '0px')
      hero.style.setProperty('--parallax-far-x', '0px')
      hero.style.setProperty('--parallax-far-y', '0px')
    }

    hero.addEventListener('pointermove', handlePointerMove, { passive: true })
    hero.addEventListener('pointerleave', resetParallax, { passive: true })

    return () => {
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', resetParallax)
      resetParallax()
    }
  }, [])

  return (
    <section
      ref={heroRef}
      data-reveal="section"
      className="relative isolate overflow-hidden border-b border-outline-variant bg-paper text-on-surface"
    >
      <div aria-hidden="true" className="hero-scene">
        <div className="hero-scene-grid" />
        <div className="hero-glow" />
        <div className="hero-orbit" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_0%,rgba(197,206,216,0.48),transparent_56%)]"
      />
      <Container className="grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-20 lg:py-24">
        <div data-reveal="hero-copy" className="flex flex-col gap-7 md:col-span-7">
          <div>
            <Badge>{home.badge}</Badge>
          </div>

          <h1
            aria-label={home.title}
            className="max-w-4xl text-balance font-display text-display-lg-mobile leading-tight text-on-surface md:text-display-lg"
          >
            <span aria-hidden="true">
              {home.title.split(' ').map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="hero-word"
                  style={{ '--word-index': index }}
                >
                  {word}{' '}
                </span>
              ))}
            </span>
          </h1>

          <p className="max-w-2xl text-pretty font-body text-body-md leading-relaxed text-on-surface-variant md:text-body-lg">
            <span className="md:hidden">{home.bodyMobile}</span>
            <span className="hidden md:inline">{home.body}</span>
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <Button to="/start-a-project" icon="arrow_forward" className="w-full sm:w-auto">
              Start a Project
            </Button>
            <Button to="/services" variant="secondary" className="w-full sm:w-auto">
              Our Services
            </Button>
          </div>
        </div>

        <div data-reveal="hero-copy" className="flex flex-col gap-4 md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-outline-variant bg-white p-2 shadow-[0_32px_80px_rgba(36,56,77,0.16)] md:p-3">
            <img
              src={home.heroImage}
              alt={home.heroImageAlt}
              data-reveal="image"
              className="h-64 w-full rounded-xl object-cover md:h-[420px]"
              width={1200}
              height={900}
            />
          </div>
          <div className="hidden items-center justify-between gap-3 rounded-xl border border-outline-variant bg-white/85 px-4 py-3 shadow-sm md:flex">
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {home.uptimeFile}
            </span>
            <span className="font-mono text-mono-sm text-secondary">{home.uptimeValue}</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
