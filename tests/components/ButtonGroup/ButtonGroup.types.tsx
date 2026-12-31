import { createRef } from 'react'
import type { ButtonGroupOverflowItem, ButtonGroupSize, ButtonGroupVariant } from '../../../src'
import { Button } from '../../../src/components/Button'
import { ButtonGroup, type ButtonGroupProps } from '../../../src/components/ButtonGroup'

const ref = createRef<HTMLDivElement>()

;<ButtonGroup ref={ref} aria-label="Actions">
  <Button>One</Button>
</ButtonGroup>

;<ButtonGroup aria-label="Actions" role="toolbar">
  <Button>One</Button>
  <Button>Two</Button>
</ButtonGroup>

// @ts-expect-error ButtonGroup requires children
;<ButtonGroup aria-label="Actions" />

const variant: ButtonGroupVariant = 'connected'
const size: ButtonGroupSize = 'extra-large'
const overflowItems: readonly ButtonGroupOverflowItem[] = [
  { value: 'copy', label: <span>Copy</span>, icon: <svg />, onSelect: () => {} },
  { value: 'wrap', label: 'Wrap', checked: false, onCheckedChange: (checked: boolean) => void checked },
]

const props: ButtonGroupProps = {
  variant,
  size,
  overflowItems,
  overflowLabel: 'Other actions',
  overflowIcon: <svg />,
  overflowExpanded: false,
  onOverflowExpandedChange: (expanded: boolean) => void expanded,
  children: <Button toggle>One</Button>,
}

;<ButtonGroup {...props} />

// @ts-expect-error ButtonGroup variant has a bounded set of values
;<ButtonGroup variant="filled">Actions</ButtonGroup>

// @ts-expect-error ButtonGroup supports the five named size tiers
;<ButtonGroup size="tiny">Actions</ButtonGroup>

// @ts-expect-error an overflow item requires a stable string value
;<ButtonGroup overflowItems={[{ label: 'Copy' }]}>Actions</ButtonGroup>
