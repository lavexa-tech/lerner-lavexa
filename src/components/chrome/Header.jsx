import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../../content/site'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Logo } from './Logo'

function NavigationLinks({ onNavigate, navigationRef, className = '' }) {
  return (
    <nav ref={navigationRef} aria-label="Primary navigation" className={className}>
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            `relative rounded-sm py-2 font-label text-label-lg transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:bg-secondary after:transition-transform ${
              isActive
                ? 'text-primary after:scale-x-100'
                : 'text-on-surface-variant after:scale-x-0 hover:text-primary hover:after:scale-x-100'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const mobileNavRef = useRef(null)

  function closeMenu() {
    setOpen(false)
    toggleRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined

    mobileNavRef.current?.querySelector('a')?.focus()
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 text-on-surface shadow-[0_8px_32px_rgba(36,56,77,0.08)] backdrop-blur-2xl">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-page-margin-mobile md:min-h-[84px] md:px-page-margin-desktop">
        <Logo />

        <NavigationLinks className="hidden items-center gap-8 md:flex" />

        <div className="hidden md:block">
          <Button to="/internships#apply" className="px-5 py-3">
            Apply Now
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            to="/internships#apply"
            className="px-4 py-2 text-label-md"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-primary-navigation"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-outline-variant bg-white/70 text-on-surface transition-colors hover:border-secondary hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <Icon name={open ? 'close' : 'menu'} className="text-xl" />
          </button>
        </div>
      </div>

      <div
        id="mobile-primary-navigation"
        aria-hidden={!open}
        inert={!open}
        className={`mobile-navigation border-t border-outline-variant bg-white/95 backdrop-blur-xl md:hidden ${
          open ? 'is-open' : ''
        }`}
      >
        <NavigationLinks
          navigationRef={mobileNavRef}
          onNavigate={closeMenu}
          className="mx-auto flex max-w-7xl flex-col px-page-margin-mobile py-3"
        />
      </div>
    </header>
  )
}
