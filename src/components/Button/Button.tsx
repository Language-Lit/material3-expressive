import {
  Children,
  forwardRef,
  type ForwardedRef,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { composeEventHandlers } from '../../internal/composeEventHandlers'
import { useControllableState } from '../../internal/useControllableState'
import { Text } from '../Text'
import type { ButtonProps } from './Button.types'

interface ButtonComponent {
  (props: ButtonProps): ReactElement | null
  displayName?: string
}

const textVariantBySize = {
  'extra-small': 'labelLarge',
  small: 'labelLarge',
  medium: 'titleMedium',
  large: 'headlineSmall',
  'extra-large': 'headlineLarge',
} as const

function hasVisibleContent(children: ReactNode): boolean {
  let hasContent = false
  Children.forEach(children, (child) => {
    if (hasContent || child === null || child === undefined || typeof child === 'boolean') return
    if (typeof child === 'string') {
      hasContent = child.trim().length > 0
      return
    }
    hasContent = true
  })
  return hasContent
}

function warnForMissingName(
  children: ReactNode,
  ariaLabel: string | undefined,
  ariaLabelledBy: string | undefined,
): void {
  if (
    typeof process !== 'undefined' &&
    process.env.NODE_ENV !== 'production' &&
    !hasVisibleContent(children) &&
    !ariaLabel?.trim() &&
    !ariaLabelledBy?.trim()
  ) {
    console.warn(
      'Button: provide non-empty label content, aria-label, or aria-labelledby so the native button has an accessible name.',
    )
  }
}

function ButtonRender(
  {
    children,
    variant = 'filled',
    size = 'small',
    width = 'fit',
    shape = 'round',
    leadingIcon,
    trailingIcon,
    toggle = false,
    selected,
    defaultSelected = false,
    onSelectedChange,
    selectedLeadingIcon,
    selectedTrailingIcon,
    type = 'button',
    disabled = false,
    className,
    onClick,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-pressed': ariaPressed,
    ...buttonProps
  }: ButtonProps,
  forwardedRef: ForwardedRef<HTMLButtonElement>,
) {
  warnForMissingName(children, ariaLabel, ariaLabelledBy)
  if (
    typeof process !== 'undefined' && process.env.NODE_ENV !== 'production' &&
    toggle && variant === 'text'
  ) {
    console.warn('Button: variant="text" has no Material toggle treatment. Use filled, tonal, elevated, or outlined.')
  }

  const [resolvedSelected, setSelected] = useControllableState({
    value: selected,
    defaultValue: defaultSelected,
    onChange: onSelectedChange,
  })
  const showSelected = toggle && resolvedSelected
  const leading = showSelected ? selectedLeadingIcon ?? leadingIcon : leadingIcon
  const trailing = showSelected ? selectedTrailingIcon ?? trailingIcon : trailingIcon
  const handleClick = toggle
    ? composeEventHandlers<MouseEvent<HTMLButtonElement>>(onClick, () => setSelected(!resolvedSelected))
    : onClick
  const mergedClassName = className ? `m3e-button ${className}` : 'm3e-button'

  return (
    <button
      {...buttonProps}
      ref={forwardedRef}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-pressed={toggle ? resolvedSelected : ariaPressed}
      className={mergedClassName}
      onClick={handleClick}
      data-m3e-variant={variant}
      data-m3e-size={size}
      data-m3e-width={width}
      data-m3e-shape={shape}
      data-m3e-toggle={toggle}
      data-m3e-selected={toggle ? resolvedSelected : undefined}
      data-m3e-disabled={disabled}
    >
      <span className="m3e-button__container">
        {leading != null ? (
          <span className="m3e-button__icon" data-m3e-position="leading" aria-hidden="true">
            {leading}
          </span>
        ) : null}
        <Text
          as="span"
          variant={textVariantBySize[size]}
          className="m3e-button__label"
        >
          {children}
        </Text>
        {trailing != null ? (
          <span className="m3e-button__icon" data-m3e-position="trailing" aria-hidden="true">
            {trailing}
          </span>
        ) : null}
      </span>
    </button>
  )
}

const ForwardedButton = forwardRef<HTMLButtonElement, ButtonProps>(ButtonRender)
ForwardedButton.displayName = 'Button'

export const Button = ForwardedButton as ButtonComponent
