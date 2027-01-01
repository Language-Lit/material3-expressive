# NavigationSuite

`NavigationSuite` picks the right navigation layout for the current
viewport width automatically. It uses `NavigationBar` below 600px and a
collapsed `NavigationRail` from 600px up to 840px. At 840px and above it uses
a permanent `NavigationDrawer` by default, with an expanded `NavigationRail`
available through `expandedNavigation="rail"`.

```tsx
import { Icon, NavigationSuite } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationSuite
  aria-label="Primary sections"
  expandedNavigation="rail"
  barItemLayout="horizontal"
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## Contract

- `items`, `value`/`defaultValue`/`onValueChange` reuse `NavigationBar`'s
  own `NavigationItem` shape. Selection carries across viewport changes.
  `header` passes through whenever a rail is active.
- `barItemLayout` is passed to the compact bar. It accepts the same layouts
  as `NavigationBar` and defaults to vertical.
- Registers no component tokens of its own. Whichever of `NavigationBar`,
  `NavigationRail`, or `NavigationDrawer` is currently rendered supplies every
  color, geometry, and motion value.
- Server-rendered and pre-hydration markup always reflects the compact
  tier (`NavigationBar`), since there is no real viewport to measure yet;
  a client effect measures the actual width immediately after mount and
  corrects it.

## Anatomy, variants, states, and accessibility

Exactly one public navigation component is rendered at a time: a bar in the
compact tier, a collapsed rail in the medium tier, or a permanent drawer or
expanded rail in the expanded tier. Selection, disabled items, optional links, icon geometry, and controlled/
uncontrolled value state are delegated to that component's public contract.

Pass an accessible name such as `aria-label` to identify the navigation region.
The rendered bar, rail, or drawer uses native navigation links/buttons and
`aria-current`; it does not adopt tablist arrow-key behavior. Server markup is
fully operable as a compact bar before the viewport-specific enhancement runs.

## Tokens and boundaries

Theme overrides remain scoped to `Material3Provider`; `NavigationSuite`
injects no runtime styles. It imports no Next.js, Vite,
router, animation library, or private application code.
