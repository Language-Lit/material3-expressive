# NavigationBar

`NavigationBar` renders a bottom navigation bar with a pill highlight on the
selected destination. It uses native `<nav>` and `aria-current` semantics.

```tsx
import { Icon, NavigationBar } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationBar
  aria-label="Primary sections"
  itemLayout="adaptive"
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## Contract

- `items: readonly NavigationItem[]` describes the bar's content:
  `{ value, label, icon, selectedIcon?, disabled?, href?, badge? }`. This is the
  same `NavigationItem` type `NavigationRail`, `NavigationDrawer`, and
  `NavigationSuite` all reuse.
- `value`/`defaultValue`/`onValueChange` follow the same controlled/
  uncontrolled shape as every other stateful component.
  `defaultValue` falls back to the first item's value when omitted.
- `itemLayout` accepts `'vertical'` (default), `'horizontal'`, or `'adaptive'`.
  Vertical items place the label below the 56×32px pill. Horizontal items place
  the icon at logical start and the label inside the same 40px-high pill. Each
  horizontal control has a minimum 48px hit target on both axes. Adaptive starts
  vertical during SSR and switches to horizontal at viewport widths of 600px or
  more. The nav exposes the resolved layout through `data-m3e-item-layout`.
- An item with `href` renders a real `<a href>` instead of `<button>`, the
  same link-safe pattern `Tabs` already uses — useful for router-driven
  navigation. A disabled `href` item omits `href` (anchors have no native
  disabled state) but keeps `role="link"` so it stays identifiable to
  assistive technology.
- `selectedIcon`, when supplied, replaces `icon` while that item is
  selected (a common outlined-to-filled icon swap); omit it to reuse
  `icon` for both states. Both artworks stay inside the same 24×24px box:
  selection animates the centered indicator background. An optional `badge`
  stays anchored to the icon in both layouts.

## Tokens and boundaries

All color, geometry, and motion values live in one
`--m3e-comp-navigation-bar-*` registration. The selected vertical label uses
`secondary`. `item-horizontal-active-label-color` uses `onSecondaryContainer`
for the selected label inside the pill. Theme overrides remain scoped
to `Material3Provider`; `NavigationBar` injects no runtime styles. It
imports no Next.js, Vite, router, animation library, or
private application code.
