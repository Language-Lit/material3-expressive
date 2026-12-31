import {
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type ReactElement,
} from 'react'
import { useControllableState } from '../../internal/useControllableState'
import { NavigationBar } from '../NavigationBar'
import { NavigationDrawer } from '../NavigationDrawer'
import { NavigationRail } from '../NavigationRail'
import type { NavigationSuiteProps } from './NavigationSuite.types'

interface NavigationSuiteComponent {
  (props: NavigationSuiteProps): ReactElement | null
  displayName?: string
}

type WidthTier = 'compact' | 'medium' | 'expanded'

// The pinned source's own real Compact/Medium/Expanded width breakpoints
// (WindowSizeClassHelper.kt: 0 / 600 / 840dp).
const MEDIUM_BREAKPOINT_PX = 600
const EXPANDED_BREAKPOINT_PX = 840

// SSR/pre-hydration has no real viewport to measure, so this renders the
// 'compact' tier (NavigationBar) until a client effect corrects it — the
// same "renders a reasonable default before a real measurement is
// available" category Tabs' indicator and Snackbar's auto-dismiss timing
// both already established in different forms.
function useWidthTier(): WidthTier {
  const [tier, setTier] = useState<WidthTier>('compact')

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mediumQuery = window.matchMedia(`(min-width: ${MEDIUM_BREAKPOINT_PX}px)`)
    const expandedQuery = window.matchMedia(`(min-width: ${EXPANDED_BREAKPOINT_PX}px)`)
    const update = () => {
      setTier(expandedQuery.matches ? 'expanded' : mediumQuery.matches ? 'medium' : 'compact')
    }
    update()
    mediumQuery.addEventListener('change', update)
    expandedQuery.addEventListener('change', update)
    return () => {
      mediumQuery.removeEventListener('change', update)
      expandedQuery.removeEventListener('change', update)
    }
  }, [])

  return tier
}

function NavigationSuiteRender(
  {
    items, value, defaultValue, onValueChange, header, expandedNavigation = 'drawer',
    barItemLayout, className, style, id: idProp,
    'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...divProps
  }: NavigationSuiteProps,
  forwardedRef: ForwardedRef<HTMLDivElement>,
) {
  const tier = useWidthTier()
  const [resolvedValue, setValue] = useControllableState({
    value,
    defaultValue: defaultValue ?? items[0]?.value ?? '',
    onChange: onValueChange,
  })
  const navigationProps = {
    items, value: resolvedValue, onValueChange: setValue,
    'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy,
  }

  return (
    <div
      {...divProps}
      ref={forwardedRef}
      id={idProp}
      className={className ? `m3e-navigation-suite ${className}` : 'm3e-navigation-suite'}
      style={style as CSSProperties}
      data-m3e-tier={tier}
    >
      {tier === 'compact' && (
        <NavigationBar {...navigationProps} itemLayout={barItemLayout} />
      )}
      {(tier === 'medium' || (tier === 'expanded' && expandedNavigation === 'rail')) && (
        <NavigationRail {...navigationProps} header={header} expanded={tier === 'expanded'} />
      )}
      {tier === 'expanded' && expandedNavigation === 'drawer' && (
        <NavigationDrawer {...navigationProps} variant="permanent" />
      )}
    </div>
  )
}

const ForwardedNavigationSuite = forwardRef<HTMLDivElement, NavigationSuiteProps>(NavigationSuiteRender)
ForwardedNavigationSuite.displayName = 'NavigationSuite'

export const NavigationSuite = ForwardedNavigationSuite as NavigationSuiteComponent
