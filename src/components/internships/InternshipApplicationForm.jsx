import { useState } from 'react'
import { site } from '../../content/site'
import { internshipTracks } from '../../content/internships'
import { submitInternshipApplication, isInternshipServiceConfigured } from '../../lib/internshipApi'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Input, Textarea } from '../ui/Input'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  education: '',
  track: '',
  motivation: '',
  resume: null,
  consent: false,
}

const allowedResumeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])
const maxResumeBytes = 5 * 1024 * 1024

function validateForm(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Your full name is required.'
  if (!form.email.trim()) errors.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.phone.trim()) errors.phone = 'Phone number is required.'
  if (!form.education.trim()) errors.education = 'Education or university is required.'
  if (!form.track) errors.track = 'Select a learning track.'
  if (!form.motivation.trim()) errors.motivation = 'Tell us why you are interested.'
  if (!form.consent) errors.consent = 'Please confirm before submitting your application.'

  if (form.resume) {
    const extension = form.resume.name.split('.').pop()?.toLowerCase()
    if (
      !['pdf', 'docx'].includes(extension) ||
      (form.resume.type && !allowedResumeTypes.has(form.resume.type))
    ) {
      errors.resume = 'Upload a PDF or DOCX file.'
    } else if (form.resume.size === 0) {
      errors.resume = 'Choose a non-empty file.'
    } else if (form.resume.size > maxResumeBytes) {
      errors.resume = 'The file must be 5 MB or smaller.'
    }
  }

  return errors
}

export function InternshipApplicationForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    if (status !== 'idle') {
      setStatus('idle')
      setMessage('')
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstInvalid = Object.keys(nextErrors)[0]
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setStatus('submitting')
    setMessage('')

    try {
      await submitInternshipApplication({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        education: form.education.trim(),
        motivation: form.motivation.trim(),
      })
      setStatus('success')
      setMessage('Your application was accepted by the submission service.')
      setForm(initialForm)
    } catch (error) {
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'The application could not be submitted. Please try again later.',
      )
    }
  }

  return (
    <section id="apply" tabIndex={-1} data-reveal="section" className="scroll-mt-24 border-t border-outline-variant bg-white outline-none">
      <Container className="grid gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="flex flex-col gap-5 md:col-span-4">
          <p className="font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
            Internship application
          </p>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-charcoal md:text-headline-lg">
            Apply to the Program
          </h2>
          <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
            The application form is shown for planning, but online submissions are unavailable until
            a secure endpoint is configured.
          </p>
          {!isInternshipServiceConfigured ? (
            <p className="rounded-lg border border-outline-variant bg-surface-container-low p-4 font-body text-body-sm leading-relaxed text-on-surface-variant">
              For general questions, contact{' '}
              <a className="text-secondary underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              . Please do not email sensitive application documents.
            </p>
          ) : null}
        </div>

        <form
          className="flex flex-col gap-5 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm md:col-span-8 md:p-8"
          onSubmit={handleSubmit}
          noValidate
        >
          <fieldset
            className="grid gap-5 sm:grid-cols-2"
            disabled={!isInternshipServiceConfigured || status === 'submitting'}
          >
            <legend className="sr-only">Your application details</legend>
            <Input
              label="Full Name"
              name="name"
              id="name"
              autoComplete="name"
              required
              value={form.name}
              error={errors.name}
              onChange={(event) => updateField('name', event.target.value)}
            />
            <Input
              label="Email"
              name="email"
              id="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              error={errors.email}
              onChange={(event) => updateField('email', event.target.value)}
            />
            <Input
              label="Phone"
              name="phone"
              id="phone"
              type="tel"
              autoComplete="tel"
              required
              value={form.phone}
              error={errors.phone}
              onChange={(event) => updateField('phone', event.target.value)}
            />
            <Input
              label="Education / University"
              name="education"
              id="education"
              autoComplete="organization"
              required
              value={form.education}
              error={errors.education}
              onChange={(event) => updateField('education', event.target.value)}
            />

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="font-label text-label-md text-charcoal" htmlFor="track">
                Preferred Track
              </label>
              <select
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-body-md text-charcoal transition-colors focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
                id="track"
                name="track"
                required
                value={form.track}
                aria-invalid={errors.track ? 'true' : undefined}
                aria-describedby={errors.track ? 'track-error' : undefined}
                onChange={(event) => updateField('track', event.target.value)}
              >
                <option value="">Select a proposed track</option>
                {internshipTracks.map((track) => (
                  <option key={track.slug} value={track.title}>
                    {track.title}
                  </option>
                ))}
              </select>
              {errors.track ? (
                <p id="track-error" className="font-body text-body-sm text-error">
                  {errors.track}
                </p>
              ) : null}
            </div>

            <Textarea
              label="Why are you interested?"
              name="motivation"
              id="motivation"
              rows={5}
              required
              className="sm:col-span-2"
              value={form.motivation}
              error={errors.motivation}
              onChange={(event) => updateField('motivation', event.target.value)}
            />

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="font-label text-label-md text-charcoal" htmlFor="resume">
                Resume (optional, PDF or DOCX up to 5 MB)
              </label>
              <input
                key={status === 'success' ? 'resume-cleared' : 'resume'}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-body-sm text-charcoal file:mr-3 file:rounded file:border-0 file:bg-surface-container-low file:px-3 file:py-2 file:font-label file:text-label-md file:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-60"
                id="resume"
                name="resume"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                aria-invalid={errors.resume ? 'true' : undefined}
                aria-describedby={errors.resume ? 'resume-error' : 'resume-help'}
                onChange={(event) => updateField('resume', event.target.files?.[0] || null)}
              />
              <p id="resume-help" className="font-body text-body-sm text-on-surface-variant">
                Do not include government ID, payment information, or other unnecessary sensitive details.
              </p>
              {errors.resume ? (
                <p id="resume-error" className="font-body text-body-sm text-error">
                  {errors.resume}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <p className="mb-3 rounded-lg border border-outline-variant bg-surface-container-low p-4 font-body text-body-sm leading-relaxed text-on-surface-variant">
                Online applications are disabled until a secure endpoint and its data-handling
                details are confirmed. No details entered here are collected or transmitted while
                the form is disabled.
              </p>
              <label className="flex items-start gap-3 font-body text-body-sm leading-relaxed text-on-surface-variant">
                <input
                  className="mt-1 h-4 w-4 shrink-0 rounded-sm border-outline-variant text-secondary focus:ring-secondary"
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  required
                  aria-invalid={errors.consent ? 'true' : undefined}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  onChange={(event) => updateField('consent', event.target.checked)}
                />
                <span>
                  I consent to sending my application details to the configured application service.
                </span>
              </label>
              {errors.consent ? (
                <p id="consent-error" className="mt-1.5 font-body text-body-sm text-error">
                  {errors.consent}
                </p>
              ) : null}
            </div>
          </fieldset>

          <div aria-live="polite" aria-atomic="true">
            {message ? (
              <p
                className={`rounded-lg border p-4 font-body text-body-sm leading-relaxed ${
                  status === 'success'
                    ? 'border-secondary/30 bg-secondary/5 text-on-surface'
                    : 'border-error/30 bg-error/5 text-error'
                }`}
              >
                {message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            disabled={!isInternshipServiceConfigured || status === 'submitting'}
            className="w-full sm:w-fit"
          >
            {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
          </Button>
        </form>
      </Container>
    </section>
  )
}
