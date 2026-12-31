import type { CSSProperties, ReactNode } from 'react'

export type TextFieldChromeVariant = 'filled' | 'outlined'
export type TextFieldChromeAppearance = 'expressive' | 'standard'

export interface TextFieldChromeProps {
  readonly variant: TextFieldChromeVariant
  readonly appearance?: TextFieldChromeAppearance
  readonly label: ReactNode
  readonly prefix?: ReactNode
  readonly suffix?: ReactNode
  readonly leadingIcon?: ReactNode
  readonly trailingIcon?: ReactNode
  readonly supportingText?: ReactNode
  readonly supportingTextId?: string
  readonly counter?: ReactNode
  readonly counterId?: string
  readonly error?: boolean
  readonly disabled?: boolean
  readonly multiline?: boolean
  readonly fieldId: string
  readonly className?: string
  readonly style?: CSSProperties
  /** The native `input`/`textarea` this chrome decorates, rendered first so
   * every other part can read its `:focus`/`:placeholder-shown`/`:disabled`
   * state through a plain CSS sibling combinator. */
  readonly children: ReactNode
}

/**
 * Shared label, indicator/outline, affix, icon, and supporting-text decoration
 * for `TextField`, `TextArea`, and `Select`.
 */
export function TextFieldChrome({
  variant,
  appearance = 'expressive',
  label,
  prefix,
  suffix,
  leadingIcon,
  trailingIcon,
  supportingText,
  supportingTextId,
  counter,
  counterId,
  error = false,
  disabled = false,
  multiline = false,
  fieldId,
  className,
  style,
  children,
}: TextFieldChromeProps) {
  const rootClassName = className ? `m3e-text-field ${className}` : 'm3e-text-field'
  const hasAffix = prefix != null || suffix != null

  return (
    <span
      className={rootClassName}
      style={style}
      data-m3e-variant={variant}
      data-m3e-appearance={appearance}
      data-m3e-error={error}
      data-m3e-disabled={disabled}
      data-m3e-multiline={multiline}
    >
      <span
        className="m3e-text-field__field"
        data-m3e-has-leading-icon={leadingIcon != null}
        data-m3e-has-trailing-icon={trailingIcon != null}
        data-m3e-has-affix={hasAffix}
      >
        {children}
        {prefix != null ? (
          <span className="m3e-text-field__affix" data-m3e-position="prefix">
            {prefix}
          </span>
        ) : null}
        {suffix != null ? (
          <span className="m3e-text-field__affix" data-m3e-position="suffix">
            {suffix}
          </span>
        ) : null}
        <label className="m3e-text-field__label" htmlFor={fieldId}>
          {label}
        </label>
        {appearance === 'expressive' ? (
          <span className="m3e-text-field__frame" aria-hidden="true" />
        ) : variant === 'outlined' ? (
          <span className="m3e-text-field__outline" aria-hidden="true">
            <span className="m3e-text-field__outline-start" />
            <span className="m3e-text-field__notch">
              <span>{label}</span>
            </span>
            <span className="m3e-text-field__outline-end" />
          </span>
        ) : (
          <span className="m3e-text-field__indicator" aria-hidden="true" />
        )}
        {leadingIcon != null ? (
          <span className="m3e-text-field__icon" data-m3e-position="leading">
            {leadingIcon}
          </span>
        ) : null}
        {trailingIcon != null ? (
          <span className="m3e-text-field__icon" data-m3e-position="trailing">
            {trailingIcon}
          </span>
        ) : null}
        <label
          className="m3e-text-field__hit-target"
          htmlFor={fieldId}
          aria-hidden="true"
        />
      </span>
      {supportingText != null || counter != null ? (
        <span className="m3e-text-field__supporting-row">
          {supportingText != null ? (
            <span className="m3e-text-field__supporting-text" id={supportingTextId}>
              {supportingText}
            </span>
          ) : null}
          {counter != null ? (
            <span className="m3e-text-field__counter" id={counterId}>
              {counter}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  )
}
