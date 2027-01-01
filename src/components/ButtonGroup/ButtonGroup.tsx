import { forwardRef, useId, useMemo, useRef, type ForwardedRef, type ReactElement } from 'react'
import { useControllableState } from '../../internal/useControllableState'
import { IconButton } from '../IconButton'
import { Menu } from '../Menu'
import type { ButtonGroupProps } from './ButtonGroup.types'

interface ButtonGroupComponent {
  (props: ButtonGroupProps): ReactElement | null
  displayName?: string
}

function ButtonGroupRender(
  {
    children,
    className,
    role = 'group',
    variant = 'standard',
    size = 'small',
    overflowItems,
    overflowLabel = 'More options',
    overflowIcon,
    overflowExpanded,
    defaultOverflowExpanded = false,
    onOverflowExpandedChange,
    ...divProps
  }: ButtonGroupProps,
  forwardedRef: ForwardedRef<HTMLDivElement>,
) {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const triggerId = `${menuId}-trigger`
  const [expanded, setExpanded] = useControllableState({
    value: overflowExpanded,
    defaultValue: defaultOverflowExpanded,
    onChange: onOverflowExpandedChange,
  })
  const items = useMemo(
    () => overflowItems?.map(({ icon, ...item }) => ({ ...item, leadingIcon: icon })),
    [overflowItems],
  )

  return (
    <div
      {...divProps}
      ref={forwardedRef}
      role={role}
      className={className ? `m3e-button-group ${className}` : 'm3e-button-group'}
      data-m3e-variant={variant}
      data-m3e-size={size}
    >
      {children}
      {items && items.length > 0 && (
        <>
          <IconButton
            ref={anchorRef}
            id={triggerId}
            variant="filled"
            size={size}
            aria-label={overflowLabel}
            aria-haspopup="menu"
            aria-expanded={expanded}
            aria-controls={expanded ? menuId : undefined}
            onClick={() => setExpanded(!expanded)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' && !expanded) {
                event.preventDefault()
                setExpanded(true)
              }
              if (event.key === 'Tab' && expanded) setExpanded(false)
            }}
          >
            {overflowIcon ?? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            )}
          </IconButton>
          <Menu
            id={menuId}
            aria-labelledby={triggerId}
            anchorRef={anchorRef}
            items={items}
            open={expanded}
            onOpenChange={setExpanded}
            onKeyDownCapture={(event) => {
              // Resume native Tab order at the trigger, even though Menu is portaled.
              if (event.key === 'Tab') anchorRef.current?.focus()
            }}
          />
        </>
      )}
    </div>
  )
}

const ForwardedButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(ButtonGroupRender)
ForwardedButtonGroup.displayName = 'ButtonGroup'

export const ButtonGroup = ForwardedButtonGroup as ButtonGroupComponent
