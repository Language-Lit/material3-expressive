import { forwardRef, useEffect, useState, type CSSProperties, type ForwardedRef, type ReactElement } from 'react'
import { useControllableState } from '../../internal/useControllableState'
import { BadgeAnchor } from '../Badge'
import type { NavigationBarProps } from './NavigationBar.types'

interface NavigationBarComponent {
  (props: NavigationBarProps): ReactElement | null
  displayName?: string
}

function NavigationBarRender(
  { items, itemLayout = 'vertical', value, defaultValue, onValueChange, className, style, ...navProps }: NavigationBarProps,
  forwardedRef: ForwardedRef<HTMLElement>,
) {
  const [resolvedValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? items[0]?.value ?? '',
    onChange: onValueChange,
  })
  const [wide, setWide] = useState(false)
  useEffect(() => {
    if (itemLayout !== 'adaptive' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(min-width: 600px)')
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [itemLayout])

  const resolvedLayout = itemLayout === 'adaptive' ? (wide ? 'horizontal' : 'vertical') : itemLayout
  const horizontal = resolvedLayout === 'horizontal'

  return (
    <nav
      {...navProps}
      ref={forwardedRef}
      className={className ? `m3e-navigation-bar ${className}` : 'm3e-navigation-bar'}
      style={style as CSSProperties}
      data-m3e-item-layout={resolvedLayout}
    >
      {items.map((item) => {
        const selected = item.value === resolvedValue
        const handleActivate = () => {
          if (item.disabled) return
          setValue(item.value)
        }
        const sharedProps = {
          className: 'm3e-navigation-bar__item',
          'aria-current': selected ? ('page' as const) : undefined,
          'aria-disabled': item.disabled || undefined,
          'data-m3e-selected': selected,
        }
        const icon = (
          <span className="m3e-navigation-bar__icon" aria-hidden="true">
            {selected && item.selectedIcon != null ? item.selectedIcon : item.icon}
          </span>
        )
        const label = <span className="m3e-navigation-bar__label">{item.label}</span>
        const content = (
          <>
            {/* The icon is hidden separately so the label and badge can carry names. */}
            <span
              className="m3e-navigation-bar__indicator"
              aria-hidden={!horizontal && item.badge == null ? true : undefined}
            >
              {item.badge == null ? (
                icon
              ) : (
                <BadgeAnchor badge={item.badge}>{icon}</BadgeAnchor>
              )}
              {horizontal && label}
            </span>
            {!horizontal && label}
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
    </nav>
  )
}

const ForwardedNavigationBar = forwardRef<HTMLElement, NavigationBarProps>(NavigationBarRender)
ForwardedNavigationBar.displayName = 'NavigationBar'

export const NavigationBar = ForwardedNavigationBar as NavigationBarComponent
