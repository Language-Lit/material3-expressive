import { createRef } from 'react'
import { Menu } from '../../../src/components/Menu'
import type { MenuAppearance, MenuGroup } from '../../../src'
import type { MenuColorStyle } from '../../../src/components'
import type { MenuItem, MenuProps } from '../../../src/components/Menu'

const menuRef = createRef<HTMLDivElement>()
const anchorRef = createRef<HTMLButtonElement>()

const items: MenuItem[] = [
  { value: 'copy', label: 'Copy', onSelect: () => undefined },
  {
    value: 'wrap',
    label: 'Word wrap',
    supportingText: <span>Wrap at the viewport edge</span>,
    checked: true,
    onCheckedChange: (checked) => checked,
    leadingIcon: <span />,
    trailingIcon: <span />,
    disabled: false,
  },
]

;<Menu
  ref={menuRef}
  anchorRef={anchorRef}
  items={items}
  defaultOpen
  onOpenChange={(open) => open}
/>
;<Menu anchorRef={anchorRef} items={items} open onOpenChange={(open) => open} />

const groups: readonly MenuGroup[] = [{ id: 'editing', label: <strong>Editing</strong>, items }]
const appearance: MenuAppearance = 'standard'
const colorStyle: MenuColorStyle = 'vibrant'
const groupedProps: MenuProps = { anchorRef, groups, appearance, colorStyle }
;<Menu {...groupedProps} ref={menuRef} />

// @ts-expect-error anchorRef is required
;<Menu items={items} />

// @ts-expect-error items or groups is required
;<Menu anchorRef={anchorRef} />

// @ts-expect-error items and groups are mutually exclusive
;<Menu anchorRef={anchorRef} items={items} groups={groups} />

// @ts-expect-error unsupported appearance
;<Menu anchorRef={anchorRef} items={items} appearance="vibrant" />

// @ts-expect-error unsupported color style
;<Menu anchorRef={anchorRef} groups={groups} colorStyle="expressive" />

// @ts-expect-error onOpenChange must accept a boolean, not a string
;<Menu anchorRef={anchorRef} items={items} onOpenChange={(open: string) => open} />

// @ts-expect-error Menu renders no children of its own — items own their content
;<Menu anchorRef={anchorRef} items={items}>
  <span />
</Menu>
