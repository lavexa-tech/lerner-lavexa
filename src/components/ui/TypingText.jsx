import { useEffect, useState } from 'react'

export function TypingText({ phrases, className = '' }) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? phrases[0]
      : '',
  )
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      return undefined
    }

    const current = phrases[phraseIndex]
    const delay = isDeleting ? 35 : text === current ? 1400 : 70
    const timer = window.setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true)
        return
      }
      if (isDeleting && text === '') {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
        return
      }
      setText((value) => isDeleting ? value.slice(0, -1) : current.slice(0, value.length + 1))
    }, delay)

    return () => window.clearTimeout(timer)
  }, [isDeleting, phraseIndex, phrases, text])

  return (
    <span className={`inline-flex min-h-6 items-center font-mono text-mono-sm ${className}`} aria-live="polite">
      <span>{text}</span>
      <span aria-hidden="true" className="ml-1 h-4 w-px animate-pulse bg-current" />
    </span>
  )
}
