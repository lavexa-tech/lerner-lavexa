import { site } from '../../content/site'
import { SectionMarker } from '../ui/SectionMarker'

export function ContactChannels() {
  return (
    <div className="flex h-full flex-col gap-8 rounded bg-ink p-6 text-white md:p-8">
      <div className="flex flex-col gap-gutter-sm">
        <SectionMarker className="text-amber-light">// Initializing Project</SectionMarker>
        <h1 className="text-balance font-display text-display-md-mobile text-white md:text-display-md">
          Ready to build something extraordinary?
        </h1>
        <p className="text-pretty font-body text-body-md leading-relaxed text-white/70">
          Let&apos;s map out your project requirements, technology roadmap, and deployment timeline.
          Connect with our core engineering squad directly.
        </p>
      </div>

      <div className="flex flex-col gap-5 rounded border border-white/15 bg-white/5 p-5 md:p-6">
        <div className="flex flex-col gap-1 border-b border-white/15 pb-4">
          <span className="font-mono text-mono-sm text-white/55">DIRECT COMMUNICATION</span>
          <a
            href={`mailto:${site.email}`}
            className="w-fit break-all font-title text-title-lg text-white hover:text-amber-light"
          >
            {site.email}
          </a>
        </div>
        <div className="flex flex-col gap-1 border-b border-white/15 pb-4">
          <span className="font-mono text-mono-sm text-white/55">SECURE DOMAIN</span>
          <span className="font-title text-title-lg text-white">{site.domain}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-white/55">RESPONSE SLA</span>
          <span className="font-body text-body-md text-white/85">{site.responseSla}</span>
        </div>
      </div>
    </div>
  )
}
