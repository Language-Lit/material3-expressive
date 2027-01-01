# FloatingToolbar

`FloatingToolbar` groups actions in a floating pill or a full-width
docked bar. Its keyboard navigation follows the WAI-ARIA APG toolbar pattern.

```tsx
import { FloatingActionButton, FloatingToolbar, Icon, IconButton } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<FloatingToolbar
  aria-label="Formatting"
  fab={<FloatingActionButton aria-label="Add" icon={<Icon source="add" />} />}
>
  <IconButton aria-label="Bold"><BoldIcon /></IconButton>
  <IconButton aria-label="Italic"><ItalicIcon /></IconButton>
  <IconButton aria-label="Underline"><UnderlineIcon /></IconButton>
</FloatingToolbar>
```

## Contract

- `children` are rendered directly (typically `IconButton`s). Arrow keys
  (`ArrowLeft`/`ArrowRight` for `orientation="horizontal"`, the default;
  `ArrowUp`/`ArrowDown` for `"vertical"`) move focus among them with
  wraparound; `Home`/`End` jump to the first/last. Only the current item
  is in the page's tab sequence (`tabindex="0"`); every other item is
  `tabindex="-1"`.
- `variant` (`'standard' | 'vibrant'`, default `'standard'`) selects the
  container/content color pairing.
- `layout="floating"` is the default. It supports both orientations and an
  optional `fab` at the trailing end, or beneath a vertical pill.
- `layout="docked"` fills the available width with a 64px horizontal bar
  and centered actions. The FAB slot is available in the floating layout.
- `expanded` and `defaultExpanded` set whether the toolbar actions are
  visible. A paired FAB keeps its own focus stop when the pill collapses.
- `scrollBehavior="exitAlways"` slides and fades the toolbar and any paired
  FAB out on downward scroll. Upward scroll or focus inside the group reveals
  it. Set `scrollContainer` to the scrollable element's ref. The window is the
  default scroll source.
- `role="toolbar"` with `aria-orientation`; `aria-label`/
  `aria-labelledby` provide the required accessible name. The forwarded
  ref, `className`, and `style` apply to the toolbar element.
- Use a containing element to position a toolbar and FAB together with
  `position: sticky` or `position: fixed`.

## Tokens and boundaries

`Material3Provider` scopes the `--m3e-comp-floating-toolbar-*` tokens. The
FAB pairing uses an 8px gap and Level 1 elevation on the expanded pill.
`screen-offset` and `vertical-screen-offset` expose the 16px and 24px
placement offsets, respectively. Reduced-motion preferences make the
visibility change immediate.
