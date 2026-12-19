import { site } from '../../content/site'
import { SectionMarker } from '../ui/SectionMarker'

export function ContactChannels() {
  return (
    <div className="flex h-full flex-col gap-8 rounded-xl border border-outline-variant bg-surface-container p-6 text-on-surface md:p-8">
      <div className="flex flex-col gap-gutter-sm">
        <SectionMarker>// Start a Project</SectionMarker>
        <h1 className="text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
          Let&apos;s Build Something Great Together.
        </h1>
        <p className="text-pretty font-body text-body-md leading-relaxed text-on-surface-variant">
          Have an idea or a project in mind? Tell us about it and our team will get back to you.
        </p>
      </div>

      <div data-reveal="card" className="flex flex-col gap-5 rounded-lg border border-outline-variant bg-white/80 p-5 md:p-6">
        <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-on-surface-variant">DIRECT COMMUNICATION</span>
          <a
            href={`mailto:${site.email}`}
            className="motion-link w-fit break-all font-title text-title-lg text-primary hover:text-secondary"
          >
            {site.email}
          </a>
        </div>
        <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-on-surface-variant">SECURE DOMAIN</span>
          <span className="font-title text-title-lg text-on-surface">{site.domain}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-on-surface-variant">RESPONSE SLA</span>
          <span className="font-body text-body-md text-on-surface-variant">{site.responseSla}</span>
        </div>
      </div>
    </div>
  )
}
