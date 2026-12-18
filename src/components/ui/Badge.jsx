export function Badge({ children, className = '' }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container px-3 py-1.5 font-mono text-mono-sm tracking-[0.08em] text-secondary ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
      <span>{children}</span>
    </span>
  )
}
