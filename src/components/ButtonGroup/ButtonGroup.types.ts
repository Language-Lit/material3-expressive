import type { ComponentPropsWithRef, ReactNode } from 'react'

export type ButtonGroupVariant = 'standard' | 'connected'
export type ButtonGroupSize = 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'

export interface ButtonGroupOverflowItem {
  readonly value: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly disabled?: boolean
  readonly onSelect?: () => void
  /** Providing a boolean makes this a checkable item that stays in the open menu. */
  readonly checked?: boolean
  readonly onCheckedChange?: (checked: boolean) => void
}

interface ButtonGroupOwnProps {
  /**
   * Buttons or other interactive elements to arrange in a row. Connected
   * shapes apply to direct Button and IconButton children.
   */
  readonly children: ReactNode
  /** Row treatment. Defaults to `standard`. */
  readonly variant?: ButtonGroupVariant
  /** Connected inner corner scale and overflow trigger size. Defaults to `small`. */
  readonly size?: ButtonGroupSize
  /** Actions assigned to the trailing overflow menu. */
  readonly overflowItems?: readonly ButtonGroupOverflowItem[]
  /** Accessible name for the overflow trigger and menu. Defaults to `More options`. */
  readonly overflowLabel?: string
  /** Decorative visual for the overflow trigger. Defaults to a three-dot icon. */
  readonly overflowIcon?: ReactNode
  readonly overflowExpanded?: boolean
  readonly defaultOverflowExpanded?: boolean
  readonly onOverflowExpandedChange?: (expanded: boolean) => void
}

type ButtonGroupNativeProps = Omit<ComponentPropsWithRef<'div'>, keyof ButtonGroupOwnProps>

export type ButtonGroupProps = ButtonGroupOwnProps & ButtonGroupNativeProps
