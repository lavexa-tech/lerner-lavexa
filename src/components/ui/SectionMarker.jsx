export function SectionMarker({ children, className = '' }) {
  return (
    <span className={`font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary ${className}`}>
      {children}
    </span>
  )
}
