import { useState } from 'react'
import { InternshipTrackIcon } from './InternshipTrackIcon'

export function InternshipTrackImage({
  track,
  className = '',
  loading = 'lazy',
  label,
}) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <div
      className={`relative isolate aspect-[24/17] overflow-hidden bg-surface-container ${className}`}
    >
      {imageFailed ? (
        <div
          role="img"
          aria-label={`${track.title} illustration`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container-low to-surface-container-high"
        >
          <InternshipTrackIcon track={track} className="h-16 w-16" />
          <span className="font-label text-label-md text-on-surface-variant">
            {track.title}
          </span>
        </div>
      ) : (
        <img
          src={track.image}
          alt={track.imageAlt}
          width="1200"
          height="850"
          loading={loading}
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 block h-full w-full object-cover object-center"
        />
      )}
      {label ? (
        <span className="absolute bottom-4 left-4 rounded-full border border-white/50 bg-primary/75 px-3 py-1.5 font-mono text-mono-sm text-white shadow backdrop-blur-md">
          {label}
        </span>
      ) : null}
    </div>
  )
}
