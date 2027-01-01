# NavigationRail

`NavigationRail` renders a side navigation landmark with an optional `header`
above the items. It starts as a 96px column with the label under the icon.

```tsx
import { FloatingActionButton, Icon, NavigationRail } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationRail
  aria-label="Primary sections"
  defaultExpanded
  header={<FloatingActionButton aria-label="Compose" icon={<Icon source="add" />} size="medium" />}
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## Contract

- `items`, `value`/`defaultValue`/`onValueChange` are identical to
  `NavigationBar`'s own contract (see its documentation for the full
  `NavigationItem` shape and link-safe `href` behavior).
- `header` is a consumer-owned region rendered above the items, typically
  a `FloatingActionButton` or menu button, matching the pinned source's
  own `header` slot.
- `expanded` controls the state. `defaultExpanded` sets the initial uncontrolled
  state and defaults to `false`. The rail exposes `data-m3e-expanded` and
  `data-m3e-variant` on the navigation landmark.
- An expanded rail sizes to its content within 220–360px. It places the icon
  and `labelLarge` label inside a 56px-high pill with 16px inline padding and
  an 8px gap. The header aligns to logical start. Badges stay anchored to the icon.
- `variant="standard"` (default) keeps the expanded rail in flow. Use a
  consumer-owned button to toggle `expanded` for this variant.
- `variant="modal"` opens the expanded rail in a native `<dialog>` at logical
  start. The scrim and Escape request collapse through `onExpandedChange(false)`.
  Set `dismissOnScrimClick={false}` or `dismissOnEscape={false}` to disable the
  respective dismissal path. Provide an accessible name with `aria-label` or
  `aria-labelledby`. The dialog manages modal focus and keeps the background inert.

## Tokens and boundaries

The `--m3e-comp-navigation-rail-*` tokens cover both rail sizes. The expanded
label uses `onSecondaryContainer` in the selected pill. The modal surface uses
`surfaceContainer`, Level 2 elevation, large end corners, and a 32% scrim.
Theme overrides remain scoped
to `Material3Provider`; `NavigationRail` injects no runtime styles. It
imports no Next.js, Vite, router, animation library, or
private application code.
