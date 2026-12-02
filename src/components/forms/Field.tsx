import { useId, type ReactNode } from 'react'

const control =
  'mt-1.5 block w-full rounded-xl border border-line bg-card px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20'

interface BaseProps {
  label: string
  name: string
  required?: boolean
  hint?: ReactNode
  className?: string
}

export function TextField({
  label,
  name,
  required,
  hint,
  className = '',
  type = 'text',
  autoComplete,
  pattern,
  placeholder,
  defaultValue,
  inputMode,
}: BaseProps & {
  type?: 'text' | 'tel' | 'email'
  autoComplete?: string
  pattern?: string
  placeholder?: string
  defaultValue?: string
  inputMode?: 'text' | 'tel' | 'email' | 'numeric'
}) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
        {required ? (
          <span aria-hidden="true"> *</span>
        ) : (
          <span className="text-muted"> (optional)</span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        pattern={pattern}
        placeholder={placeholder}
        defaultValue={defaultValue}
        inputMode={inputMode}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={control}
      />
      {hint && (
        <p id={`${id}-hint`} className="text-muted mt-1 text-xs">
          {hint}
        </p>
      )}
    </div>
  )
}

export function TextArea({
  label,
  name,
  required,
  className = '',
  placeholder,
  defaultValue,
  rows = 4,
}: BaseProps & { placeholder?: string; defaultValue?: string; rows?: number }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
        {!required && <span className="text-muted"> (optional)</span>}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={rows}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={`${control} resize-y`}
      />
    </div>
  )
}

export function SelectField({
  label,
  name,
  options,
  defaultValue,
  className = '',
}: BaseProps & { options: string[]; defaultValue?: string }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className={`${control} appearance-auto`}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  )
}
