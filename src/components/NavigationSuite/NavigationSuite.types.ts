import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { NavigationBarItemLayout, NavigationItem } from '../NavigationBar'

export type { NavigationItem }

export type NavigationSuiteExpandedNavigation = 'drawer' | 'rail'

interface NavigationSuiteOwnProps {
  readonly items: readonly NavigationItem[]
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  /** Navigation at 840px and wider. Defaults to drawer. */
  readonly expandedNavigation?: NavigationSuiteExpandedNavigation
  /** Item layout passed to the compact navigation bar. */
  readonly barItemLayout?: NavigationBarItemLayout
  /** Passed to `NavigationRail` when that layout is active; ignored otherwise. */
  readonly header?: ReactNode
}

type NavigationSuiteNativeProps = Omit<
  ComponentPropsWithRef<'div'>,
  keyof NavigationSuiteOwnProps | 'children'
>

export type NavigationSuiteProps = NavigationSuiteOwnProps & NavigationSuiteNativeProps
