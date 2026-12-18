const artwork = {
  software: (
    <>
      <rect x="7" y="11" width="50" height="42" rx="5" />
      <path d="M7 21h50" />
      <circle cx="14" cy="16" r="1.5" />
      <circle cx="20" cy="16" r="1.5" />
      <path d="m25 31-7 6 7 6m14-12 7 6-7 6m-5-13-5 14" />
    </>
  ),
  web: (
    <>
      <rect x="6" y="10" width="52" height="44" rx="5" />
      <path d="M6 20h52" />
      <circle cx="13" cy="15" r="1.2" />
      <circle cx="18" cy="15" r="1.2" />
      <circle cx="38" cy="38" r="11" />
      <path d="M27 38h22M38 27c3 3 4 7 4 11s-1 8-4 11m0-22c-3 3-4 7-4 11s1 8 4 11" />
    </>
  ),
  ai: (
    <>
      <rect x="18" y="18" width="28" height="28" rx="6" />
      <path d="M24 10v8m8-8v8m8-8v8M24 46v8m8-8v8m8-8v8M10 24h8m-8 8h8m-8 8h8m28-16h8m-8 8h8m-8 8h8" />
      <circle cx="26" cy="27" r="2" />
      <circle cx="38" cy="27" r="2" />
      <circle cx="32" cy="38" r="2" />
      <path d="m28 28 3 7m5-7-3 7" />
    </>
  ),
  aws: (
    <>
      <path d="M17 37h29a9 9 0 0 0 1-18 15 15 0 0 0-28-1 10 10 0 0 0-2 19Z" />
      <path d="M32 38v8m-14 0h28m-28 0v3m14-3v3m14-3v3" />
      <rect x="13" y="49" width="10" height="6" rx="1" />
      <rect x="27" y="49" width="10" height="6" rx="1" />
      <rect x="41" y="49" width="10" height="6" rx="1" />
    </>
  ),
  devops: (
    <>
      <rect x="5" y="25" width="14" height="14" rx="3" />
      <rect x="25" y="25" width="14" height="14" rx="3" />
      <rect x="45" y="25" width="14" height="14" rx="3" />
      <path d="M19 32h6m-2-3 3 3-3 3m16-3h6m-2-3 3 3-3 3" />
      <path d="M12 32h0m18 0h4m18 0h4" />
      <circle cx="32" cy="12" r="5" />
      <path d="M32 5v3m0 8v3m-7-7h3m8 0h3m-11-5 2 2m4 6 2 2m0-10-2 2m-4 6-2 2" />
      <path d="M52 39v9m-4-4 4 4 4-4" />
    </>
  ),
}

const iconTones = {
  software: 'text-primary',
  web: 'text-secondary',
  ai: 'text-primary',
  aws: 'text-secondary',
  devops: 'text-primary',
}

export function InternshipTrackIcon({ track, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={`${iconTones[track.icon]} ${className}`}
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 64 64"
    >
      {artwork[track.icon]}
    </svg>
  )
}
