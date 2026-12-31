import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { NavigationItem } from '../NavigationBar'

export type { NavigationItem }

export type NavigationRailVariant = 'standard' | 'modal'

interface NavigationRailOwnProps {
  readonly items: readonly NavigationItem[]
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  /** Controlled expansion. */
  readonly expanded?: boolean
  /** Initially expanded when uncontrolled. Defaults to false. */
  readonly defaultExpanded?: boolean
  readonly onExpandedChange?: (expanded: boolean) => void
  /** Defaults to standard. The modal variant overlays the page when expanded. */
  readonly variant?: NavigationRailVariant
  /** Allow Escape to collapse the modal rail. Defaults to true. */
  readonly dismissOnEscape?: boolean
  /** Allow clicking the scrim to collapse the modal rail. Defaults to true. */
  readonly dismissOnScrimClick?: boolean
  /** A consumer-owned region above the items, typically a FAB or menu button, matching the pinned source's own `header` slot. */
  readonly header?: ReactNode
}

type NavigationRailNativeProps = Omit<ComponentPropsWithRef<'nav'>, keyof NavigationRailOwnProps | 'children'>

export type NavigationRailProps = NavigationRailOwnProps & NavigationRailNativeProps
