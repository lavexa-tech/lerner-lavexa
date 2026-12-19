import { useState } from 'react'
import { engineeringTracks } from '../../content/services'
import { submitProjectIntake } from '../../lib/contactApi'
import { Button } from '../ui/Button'
import { CheckboxTile, Input, InputWithIcon, Textarea } from '../ui/Input'

const initialState = {
  name: '',
  email: '',
  company: '',
  budget: '',
  tracks: ['application'],
  scope: '',
}

export function ProjectIntakeForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  function toggleTrack(trackId) {
    setForm((current) => {
      const exists = current.tracks.includes(trackId)
      return {
        ...current,
        tracks: exists
          ? current.tracks.filter((id) => id !== trackId)
          : [...current.tracks, trackId],
      }
    })
    setErrors((current) => ({ ...current, tracks: '' }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Your name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.company.trim()) next.company = 'Company name is required.'
    if (form.tracks.length === 0) next.tracks = 'Select at least one engineering track.'
    if (!form.scope.trim()) next.scope = 'Project scope is required.'

    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstInvalid = ['name', 'email', 'company', 'tracks', 'scope'].find(
        (field) => next[field],
      )
      const control =
        firstInvalid === 'tracks'
          ? document.querySelector('input[name="tracks"]')
          : document.getElementById(firstInvalid)
      control?.focus()
      return false
    }
    return true
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setMessage('')

    try {
      const trackLabels = engineeringTracks
        .filter((track) => form.tracks.includes(track.id))
        .map((track) => track.label)

      await submitProjectIntake({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        budget: form.budget.trim(),
        tracks: trackLabels,
        scope: form.scope.trim(),
      })

      setStatus('success')
      setMessage('Your project request was accepted by the submission service.')
      setForm(initialState)
      setErrors({})
    } catch (error) {
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to submit your enquiry. Please try again or email hello@lavexa.dev.',
      )
    }
  }

  return (
    <form
      data-reveal="card"
      className="motion-card flex flex-col gap-7 rounded border border-outline-variant bg-surface-container-lowest p-5 md:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="flex flex-col gap-3 border-b border-outline-variant pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="mb-2 font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
            Project enquiry
          </p>
          <h2 className="font-headline text-headline-sm text-charcoal md:text-headline-md">
            Tell Us About Your Project
          </h2>
        </div>
        <span className="w-fit rounded-full border border-outline-variant bg-surface-container px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
          PROJECT BRIEF
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Input
          label="Full Name"
          name="name"
          id="name"
          required
          disabled={status === 'submitting'}
          autoComplete="name"
          placeholder="Your name"
          value={form.name}
          error={errors.name}
          onChange={(event) => {
            setForm((current) => ({ ...current, name: event.target.value }))
            setErrors((current) => ({ ...current, name: '' }))
          }}
        />
        <InputWithIcon
          label="Business Email"
          name="email"
          id="email"
          type="email"
          icon="mail"
          required
          disabled={status === 'submitting'}
          inputMode="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={form.email}
          error={errors.email}
          onChange={(event) => {
            setForm((current) => ({ ...current, email: event.target.value }))
            setErrors((current) => ({ ...current, email: '' }))
          }}
        />
        <Input
          label="Company Name"
          name="company"
          id="company"
          required
          disabled={status === 'submitting'}
          autoComplete="organization"
          placeholder="Your company"
          value={form.company}
          error={errors.company}
          onChange={(event) => {
            setForm((current) => ({ ...current, company: event.target.value }))
            setErrors((current) => ({ ...current, company: '' }))
          }}
        />
        <Input
          label="Project Budget (optional)"
          name="budget"
          id="budget"
          disabled={status === 'submitting'}
          placeholder="Share an approximate range if known"
          value={form.budget}
          onChange={(event) => {
            setForm((current) => ({ ...current, budget: event.target.value }))
          }}
        />
      </div>

      <fieldset
        id="tracks"
        className="flex min-w-0 flex-col gap-3"
        aria-describedby={errors.tracks ? 'tracks-error' : undefined}
        aria-invalid={errors.tracks ? 'true' : undefined}
      >
        <legend className="mb-2 font-label text-label-md text-charcoal">
          Primary Engineering Track
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {engineeringTracks.map((track) => (
            <CheckboxTile
              key={track.id}
              name="tracks"
              value={track.id}
              label={track.label}
              checked={form.tracks.includes(track.id)}
              onChange={() => toggleTrack(track.id)}
              errorId={errors.tracks ? 'tracks-error' : undefined}
              invalid={Boolean(errors.tracks)}
              disabled={status === 'submitting'}
            />
          ))}
        </div>
        {errors.tracks ? (
          <p id="tracks-error" className="font-body text-body-sm text-error">
            {errors.tracks}
          </p>
        ) : null}
      </fieldset>

      <Textarea
        label="Project Description"
        name="scope"
        id="scope"
        rows={5}
        required
        disabled={status === 'submitting'}
        placeholder="Tell us about the challenge, goals, and any technical requirements..."
        description="Please do not include passwords, secrets, or sensitive personal information."
        value={form.scope}
        error={errors.scope}
        onChange={(event) => {
          setForm((current) => ({ ...current, scope: event.target.value }))
          setErrors((current) => ({ ...current, scope: '' }))
        }}
      />

      <div className="flex flex-col gap-4 border-t border-outline-variant pt-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="max-w-sm font-body text-body-sm text-on-surface-variant">
          Reviewed directly by a Principal Architect.
        </span>
        <Button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto"
        >
          {status === 'submitting' ? 'Submitting…' : 'Submit Project Request'}
        </Button>
      </div>

      {message ? (
        <p
          role={status === 'error' ? 'alert' : 'status'}
          aria-live={status === 'error' ? 'assertive' : 'polite'}
          className={`field-feedback rounded border p-4 font-body text-body-sm ${
            status === 'error'
              ? 'border-error bg-error-container text-on-error-container'
              : 'border-secondary/30 bg-secondary/5 text-on-surface'
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  )
}
