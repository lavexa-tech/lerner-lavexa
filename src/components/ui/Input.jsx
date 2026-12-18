const fieldClass =
  'w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-body-md text-charcoal placeholder:text-on-surface-variant/70 transition-colors duration-state-change focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary disabled:cursor-not-allowed disabled:opacity-60'

function FieldFeedback({ description, error, descriptionId, errorId }) {
  return (
    <>
      {description ? (
        <p id={descriptionId} className="font-body text-body-sm text-on-surface-variant">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="field-feedback font-body text-body-sm text-error">
          {error}
        </p>
      ) : null}
    </>
  )
}

function getDescriptionIds(props, description, error, descriptionId, errorId) {
  return [
    props['aria-describedby'],
    description ? descriptionId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined
}

export function Input({ label, id, description, error, className = '', ...props }) {
  const inputId = id || props.name
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const describedBy = getDescriptionIds(props, description, error, descriptionId, errorId)
  const stateClass = error ? 'border-error focus:border-error focus:ring-error' : ''

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label className="font-label text-label-md text-charcoal" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={`${fieldClass} ${stateClass} ${className}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      <FieldFeedback
        description={description}
        error={error}
        descriptionId={descriptionId}
        errorId={errorId}
      />
    </div>
  )
}

export function InputWithIcon({ label, id, icon, description, error, className = '', ...props }) {
  const inputId = id || props.name
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const describedBy = getDescriptionIds(props, description, error, descriptionId, errorId)
  const stateClass = error ? 'border-error focus:border-error focus:ring-error' : ''

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label className="font-label text-label-md text-charcoal" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <div className="relative flex items-center">
        <span
          className="material-symbols-outlined pointer-events-none absolute left-4 text-[18px] text-on-surface-variant"
          aria-hidden="true"
        >
          {icon}
        </span>
        <input
          id={inputId}
          className={`${fieldClass} ${stateClass} pl-11 ${className}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...props}
        />
      </div>
      <FieldFeedback
        description={description}
        error={error}
        descriptionId={descriptionId}
        errorId={errorId}
      />
    </div>
  )
}

export function Textarea({ label, id, description, error, className = '', ...props }) {
  const inputId = id || props.name
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const describedBy = getDescriptionIds(props, description, error, descriptionId, errorId)
  const stateClass = error ? 'border-error focus:border-error focus:ring-error' : ''

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label className="font-label text-label-md text-charcoal" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <textarea
        id={inputId}
        className={`${fieldClass} resize-y ${stateClass} ${className}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      <FieldFeedback
        description={description}
        error={error}
        descriptionId={descriptionId}
        errorId={errorId}
      />
    </div>
  )
}

export function CheckboxTile({
  label,
  checked,
  onChange,
  name,
  value,
  errorId,
  invalid,
  disabled,
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded border border-outline-variant bg-surface-container-lowest p-3 transition-colors hover:border-secondary has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-secondary">
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={errorId}
        className="h-4 w-4 rounded-sm border-outline-variant text-secondary focus:ring-secondary"
      />
      <span className="font-body text-body-sm text-charcoal">{label}</span>
    </label>
  )
}
