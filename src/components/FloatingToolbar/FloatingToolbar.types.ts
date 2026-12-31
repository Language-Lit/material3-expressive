import type { ComponentPropsWithRef, ReactNode, RefObject } from 'react'

export type FloatingToolbarLayout = 'floating' | 'docked'
export type FloatingToolbarOrientation = 'horizontal' | 'vertical'
export type FloatingToolbarScrollBehavior = 'none' | 'exitAlways'
export type FloatingToolbarVariant = 'standard' | 'vibrant'

interface FloatingToolbarOwnProps {
  /** The toolbar's items, typically `IconButton`s. */
  readonly children: ReactNode
  /** Main-axis direction. Defaults to `'horizontal'`. */
  readonly orientation?: FloatingToolbarOrientation
  /** A floating pill or a full-width horizontal docked bar. Defaults to `'floating'`. */
  readonly layout?: FloatingToolbarLayout
  /** Optional action at the end of the floating pill, visible when the pill collapses. */
  readonly fab?: ReactNode
  /** Hide on downward scroll and reveal on upward scroll or focus. Defaults to `'none'`. */
  readonly scrollBehavior?: FloatingToolbarScrollBehavior
  /** Scroll source for exitAlways. Defaults to the window. */
  readonly scrollContainer?: RefObject<HTMLElement | null>
  /** Container/content color pairing. Defaults to `'standard'`. */
  readonly variant?: FloatingToolbarVariant
  /** Controlled expanded state of the toolbar's action container. */
  readonly expanded?: boolean
  /** Initial expanded state when uncontrolled. Defaults to `true`. */
  readonly defaultExpanded?: boolean
  readonly onExpandedChange?: (expanded: boolean) => void
}

type FloatingToolbarNativeProps = Omit<
  ComponentPropsWithRef<'div'>,
  keyof FloatingToolbarOwnProps | 'role'
>

export type FloatingToolbarProps = FloatingToolbarOwnProps & FloatingToolbarNativeProps
