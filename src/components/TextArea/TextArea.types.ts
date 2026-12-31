import type { ComponentPropsWithRef, ReactNode } from 'react'

export type TextAreaVariant = 'filled' | 'outlined'
export type TextAreaAppearance = 'expressive' | 'standard'

interface TextAreaOwnProps {
  /** Native `label` content associated with the control via `htmlFor`. */
  readonly label: ReactNode
  /** `filled` (default) or `outlined`. */
  readonly variant?: TextAreaVariant
  /** `expressive` (default) or `standard` baseline chrome. */
  readonly appearance?: TextAreaAppearance
  /** Static text or symbol before the value (shown once label floats). */
  readonly prefix?: ReactNode
  /** Static text or symbol after the value (shown once label floats). */
  readonly suffix?: ReactNode
  readonly leadingIcon?: ReactNode
  readonly trailingIcon?: ReactNode
  /** Helper or error text below the field, linked via `aria-describedby`. */
  readonly supportingText?: ReactNode
  /** Character/word counter aligned to the trailing edge below the field. */
  readonly counter?: ReactNode
  /** Applies error styling and sets `aria-invalid` unless already specified. */
  readonly error?: boolean
}

type TextAreaNativeProps = Omit<ComponentPropsWithRef<'textarea'>, 'children' | 'prefix'>

/** Props for a native Material multiline text field. */
export type TextAreaProps = TextAreaNativeProps & TextAreaOwnProps
