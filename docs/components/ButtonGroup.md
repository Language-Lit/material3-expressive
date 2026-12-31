# ButtonGroup

`ButtonGroup` arranges `Button`/`IconButton` (or other interactive)
children in a horizontal row with standard or connected Material 3
Expressive styling and an optional overflow menu.

```tsx
import { Button, ButtonGroup } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<ButtonGroup aria-label="Text formatting">
  <Button variant="tonal">Bold</Button>
  <Button variant="tonal">Italic</Button>
  <Button variant="tonal">Underline</Button>
</ButtonGroup>
```

## Contract

- The flex row renders its children directly and forwards its ref to the group
  element. Use `aria-label` or `aria-labelledby` to name the row. The default
  role is `group`, and each child keeps its native tab position and accessible name.
- `variant="standard"` is the default. It uses a 12px gap and pressing a
  child visually expands it while compressing its immediate neighbors.
- `variant="connected"` uses a 2px gap. Direct `Button` and `IconButton`
  children use pill-shaped outer corners, smaller inner corners, and a full
  pill when selected. The inner corners tighten during a press. Logical
  corners follow the row's reading direction.
- `size` defaults to `small`. It controls connected inner corner radii and
  the overflow trigger size. Set each child's size independently.

| Size | Inner corner | Pressed inner corner |
| --- | ---: | ---: |
| `extra-small`, `small`, `medium` | 8px | 4px |
| `large` | 16px | 12px |
| `extra-large` | 20px | 16px |

## Overflow actions

```tsx
<ButtonGroup
  variant="connected"
  aria-label="View options"
  overflowItems={[
    { value: 'reset', label: 'Reset view', onSelect: resetView },
    { value: 'grid', label: 'Grid lines', checked: gridVisible, onCheckedChange: setGridVisible },
  ]}
>
  <Button toggle>Labels</Button>
  <Button toggle defaultSelected>Details</Button>
</ButtonGroup>
```

Assign actions to `overflowItems` based on the layout needs of your
application. A non-empty list adds a trailing menu button. `overflowLabel`
defaults to “More options”, and `overflowIcon` can replace the three-dot icon.
Each item may have an icon and a disabled state. Providing `checked` turns it
into a checkable item that stays open on activation.

Use `overflowExpanded` with `onOverflowExpandedChange` to control menu
visibility, or `defaultOverflowExpanded` to set its initial state. Enter,
Space, and Arrow Down open the menu. The arrow keys navigate the menu,
Escape restores focus to the trigger, and Tab continues through the page's
tab order. Outside clicks dismiss the menu.

## Tokens and boundaries

Spacing, press compression, and connected corner roles use
`--m3e-comp-button-group-*` variables scoped by `Material3Provider`.
Standard press motion uses the Expressive fast spatial spring. Connected
shapes use the child controls' corner transitions. Both respect reduced
motion, and the children supply forced-colors styling.
