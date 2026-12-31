import {
  forwardRef, useCallback, useEffect, useMemo, useRef, useState,
  type CSSProperties, type ForwardedRef, type ReactElement,
} from 'react'
import { composeRefs } from '../../internal/composeRefs'
import { useControllableState } from '../../internal/useControllableState'
import { BadgeAnchor } from '../Badge'
import type { NavigationRailProps } from './NavigationRail.types'

interface NavigationRailComponent {
  (props: NavigationRailProps): ReactElement | null
  displayName?: string
}

function NavigationRailRender(
  {
    items, value, defaultValue, onValueChange, header, expanded, defaultExpanded = false,
    onExpandedChange, variant = 'standard', dismissOnEscape = true, dismissOnScrimClick = true,
    className, style, ...navProps
  }: NavigationRailProps,
  forwardedRef: ForwardedRef<HTMLElement>,
) {
  const [resolvedValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? items[0]?.value ?? '',
    onChange: onValueChange,
  })
  const [resolvedExpanded, setExpanded] = useControllableState({
    value: expanded,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange,
  })
  const modal = variant === 'modal' && resolvedExpanded
  const navRef = useRef<HTMLElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const returnFocusIndex = useRef(-1)
  const [nativeCloseCount, setNativeCloseCount] = useState(0)
  const attachDialog = useCallback((dialog: HTMLDialogElement | null) => {
    const previous = dialogRef.current
    dialogRef.current = dialog
    // Close while connected so the browser can return focus to the opener.
    if (!dialog && previous?.open) previous.close()
  }, [])
  const attachNav = useMemo(() => composeRefs<HTMLElement>((nav) => {
    const previous = navRef.current
    if (!nav && previous?.dataset.m3eVariant === 'modal' && previous.dataset.m3eExpanded === 'false') {
      const focused = previous.ownerDocument.activeElement
      if (focused && previous.contains(focused)) {
        returnFocusIndex.current = Array.from(previous.querySelectorAll('*')).indexOf(focused)
      }
    }
    navRef.current = nav
  }, forwardedRef), [forwardedRef])

  useEffect(() => {
    const dialog = dialogRef.current
    if (modal && dialog && !dialog.open) dialog.showModal()
    if (!modal && returnFocusIndex.current >= 0) {
      const nav = navRef.current
      // An opener in the collapsed rail is recreated when the rail returns inline.
      if (nav && nav.ownerDocument.activeElement === nav.ownerDocument.body) {
        nav.querySelectorAll<HTMLElement>('*')[returnFocusIndex.current]?.focus?.()
      }
      returnFocusIndex.current = -1
    }
  }, [modal, nativeCloseCount])

  const nav = (
    <nav
      {...navProps}
      ref={attachNav}
      className={className ? `m3e-navigation-rail ${className}` : 'm3e-navigation-rail'}
      style={style as CSSProperties}
      data-m3e-expanded={resolvedExpanded}
      data-m3e-variant={variant}
    >
      {header != null && <div className="m3e-navigation-rail__header">{header}</div>}
      <div className="m3e-navigation-rail__items">
        {items.map((item) => {
          const selected = item.value === resolvedValue
          const handleActivate = () => {
            if (item.disabled) return
            setValue(item.value)
          }
          const sharedProps = {
            className: 'm3e-navigation-rail__item',
            'aria-current': selected ? ('page' as const) : undefined,
            'aria-disabled': item.disabled || undefined,
            'data-m3e-selected': selected,
          }
          const icon = (
            <span className="m3e-navigation-rail__icon" aria-hidden="true">
              {selected && item.selectedIcon != null ? item.selectedIcon : item.icon}
            </span>
          )
          const label = <span className="m3e-navigation-rail__label">{item.label}</span>
          const content = (
            <>
              {/* The icon is hidden separately so the label and badge can carry names. */}
              <span
                className="m3e-navigation-rail__indicator"
                aria-hidden={!resolvedExpanded && item.badge == null ? true : undefined}
              >
                {item.badge == null ? (
                  icon
                ) : (
                  <BadgeAnchor badge={item.badge}>{icon}</BadgeAnchor>
                )}
                {resolvedExpanded && label}
              </span>
              {!resolvedExpanded && label}
            </>
          )
          return item.href != null ? (
            // A disabled link omits `href` (anchors have no native disabled
            // state), which also strips the implicit link role — `role="link"`
            // keeps it identifiable to assistive technology as a (disabled)
            // link rather than generic content.
            <a
              {...sharedProps}
              key={item.value}
              role="link"
              href={item.disabled ? undefined : item.href}
              onClick={handleActivate}
            >
              {content}
            </a>
          ) : (
            <button
              {...sharedProps}
              key={item.value}
              type="button"
              disabled={item.disabled}
              onClick={handleActivate}
            >
              {content}
            </button>
          )
        })}
      </div>
    </nav>
  )

  if (!modal) return nav

  return (
    <>
      <div className="m3e-navigation-rail__placeholder" aria-hidden="true" />
      <dialog
        ref={attachDialog}
        className="m3e-navigation-rail__dialog"
        dir={navProps.dir}
        aria-label={navProps['aria-label']}
        aria-labelledby={navProps['aria-labelledby']}
        onCancel={(event) => {
          if (event.target !== event.currentTarget || event.defaultPrevented) return
          event.preventDefault()
          if (dismissOnEscape) setExpanded(false)
        }}
        onClose={(event) => {
          if (event.target !== dialogRef.current || event.currentTarget.open) return
          setExpanded(false)
          // A native close, such as a dialog form submission, may be declined by a controlled rail.
          setNativeCloseCount((count) => count + 1)
        }}
        onClick={(event) => {
          if (!dismissOnScrimClick || event.defaultPrevented || event.target !== event.currentTarget) return
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
          const { clientX, clientY } = event
          if (clientX < left || clientX > right || clientY < top || clientY > bottom) setExpanded(false)
        }}
      >
        {nav}
      </dialog>
    </>
  )
}

const ForwardedNavigationRail = forwardRef<HTMLElement, NavigationRailProps>(NavigationRailRender)
ForwardedNavigationRail.displayName = 'NavigationRail'

export const NavigationRail = ForwardedNavigationRail as NavigationRailComponent
