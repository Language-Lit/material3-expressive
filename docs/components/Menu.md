# Menu

`Menu` renders a portaled action menu anchored to a trigger you render.
Use a flat list of items or organize related actions into groups.

```tsx
import { useRef, useState } from 'react'
import { Button, Icon, Menu } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

const anchorRef = useRef<HTMLButtonElement>(null)
const [open, setOpen] = useState(false)

<Button id="document-actions" ref={anchorRef} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(true)}>
  Actions
</Button>
<Menu
  anchorRef={anchorRef}
  aria-labelledby="document-actions"
  open={open}
  onOpenChange={setOpen}
  colorStyle="vibrant"
  groups={[
    {
      id: 'editing',
      label: 'Editing',
      items: [
        { value: 'copy', label: 'Copy', leadingIcon: <Icon source="content_copy" />, onSelect: handleCopy },
        { value: 'paste', label: 'Paste', supportingText: 'From the clipboard', onSelect: handlePaste },
      ],
    },
    { id: 'sharing', label: 'Sharing', items: [{ value: 'share', label: 'Share', onSelect: handleShare }] },
  ]}
/>
```

## Contract

- `open`/`defaultOpen`/`onOpenChange` follow the same controlled/
  uncontrolled shape as every other stateful component.
- `anchorRef` points at a trigger you render and own completely; `Menu`
  renders no trigger of its own. Your trigger is responsible for its own
  `aria-haspopup="menu"`/`aria-expanded`/click wiring, the same
  trigger-agnostic contract `Dialog` already uses for its own open state.
- Pass `items: readonly MenuItem[]` for a flat menu or
  `groups: readonly MenuGroup[]` for sections. A group contains `items`, an
  optional stable `id`, and an optional `label` that names its `role="group"`.
- Items have a stable `value`, a `label`, and optional `supportingText`, icons,
  and `disabled` state. Supporting text is announced as the item's
  accessible description. `onSelect` runs on activation and closes the menu.
  Setting `checked` renders a `menuitemcheckbox` and activation calls
  `onCheckedChange` while the menu stays open.

## Appearance and color

- `appearance="expressive"` is the default. A flat menu is a rounded surface.
  Groups form separate elevated cards, with larger corners at the top and
  bottom of the stack. Items change shape on hover, press, and selection.
- `appearance="standard"` uses baseline geometry, including 4px popup
  corners and 8px block padding. Groups retain their accessible labels.
- `colorStyle="standard"` is the default. Expressive surfaces use
  `surfaceContainerLow`. Choose `colorStyle="vibrant"` for a
  `tertiaryContainer` surface with `tertiary` checked items.

## Keyboard

| Key | Behavior |
| --- | --- |
| Opening | Moves real focus to the first enabled item |
| ArrowDown / ArrowUp | Move focus across enabled items in all groups, wrapping |
| Home / End | Jump to the first/last enabled item |
| Typing | Typeahead: jumps to the next item whose (string) label starts with that character |
| Enter / Space | Activates the focused item |
| Escape | Closes and restores focus to the anchor |
| Tab / Shift+Tab | Closes and continues the browser's tab order from the anchor |

Disabled items are skipped by keyboard navigation and inert to click. There
is no focus trap and no inert background, matching the APG menu-button
pattern rather than Dialog's modal pattern.

## Positioning

The popup tries to align its start edge with the anchor's, then its end
edge, then clamps inside the viewport. The same applies on the vertical axis,
preferring below the anchor, then above, then clamped. Width stays within
112–280px regardless of anchor width. It repositions on scroll and window
resize while open.

## Tokens and boundaries

Customize the `--m3e-comp-menu-expressive-*` and `--m3e-comp-menu-vibrant-*`
roles through `Material3Provider`. Baseline `--m3e-comp-menu-*` roles also
style the Select popup. Items use Label Large, supporting text uses Body
Small, and group labels use Label Medium. Reduced motion removes shape and
popup transitions. Forced colors provide system-colored boundaries and states.
