export function SpecPanel({ fileName, rows }) {
  return (
    <div className="motion-card flex flex-col gap-4 rounded border border-outline-variant bg-surface-container-lowest p-5 md:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-outline-variant pb-3">
        <span className="font-mono text-mono-md text-electric-blue-bright">{fileName}</span>
        <span className="font-mono text-mono-sm text-on-surface-variant">ENGINEERING SPEC</span>
      </div>
      <dl className="grid grid-cols-1 gap-3 font-mono text-mono-sm sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.key} data-reveal="card" className="flex flex-col gap-1 rounded border border-outline-variant bg-paper p-4">
            <dt className="text-on-surface-variant">{row.key}</dt>
            <dd className="m-0 text-charcoal">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
