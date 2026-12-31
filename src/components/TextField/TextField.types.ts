import type { ComponentPropsWithRef, ReactNode } from 'react'

export type TextFieldVariant = 'filled' | 'outlined'
export type TextFieldAppearance = 'expressive' | 'standard'

/** Native text-like `input` types supported by `TextField`. */
export type TextFieldInputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'

interface TextFieldOwnProps {
  /** Native `label` content associated with the input via `htmlFor`. */
  readonly label: ReactNode
  /** `filled` (default) or `outlined`. */
  readonly variant?: TextFieldVariant
  /** `expressive` (default) or `standard` baseline chrome. */
  readonly appearance?: TextFieldAppearance
  /** Static text or symbol before the input value (shown once label floats). */
  readonly prefix?: ReactNode
  /** Static text or symbol after the input value (shown once label floats). */
  readonly suffix?: ReactNode
  readonly leadingIcon?: ReactNode
  readonly trailingIcon?: ReactNode
  /** Helper or error text below the field, linked via `aria-describedby`. */
  readonly supportingText?: ReactNode
  /** Character/word counter aligned to the trailing edge below the field. */
  readonly counter?: ReactNode
  /** Applies error styling and sets `aria-invalid` unless already specified. */
  readonly error?: boolean
  readonly type?: TextFieldInputType
}

type TextFieldNativeProps = Omit<
  ComponentPropsWithRef<'input'>,
  'children' | 'prefix' | 'size' | 'type'
>

/** Props for a native Material text field. */
export type TextFieldProps = TextFieldNativeProps & TextFieldOwnProps
