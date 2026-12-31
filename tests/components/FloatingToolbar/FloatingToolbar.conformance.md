# FloatingToolbar conformance

Task: T24, refreshed in T78
Status: conformant
Reviewed: 2026-12-31

## Primary references

- [Material Design toolbar guidance](https://m3.material.io/components/toolbars/overview)
- [AndroidX FloatingToolbar.kt](https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingToolbar.kt)
- [AndroidX generated v41.1.19 toolbar tokens](https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/)
- [WAI-ARIA APG toolbar guidance](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/)

All references were accessed 2026-12-31. ADR 0024 records the original T24
implementation. ADR 0047 records the refresh.

## Anatomy, shape, color, and size

- The primary element carries the toolbar landmark role, orientation, and
  forwarded ref. Direct children are typically `IconButton` controls.
- `layout="floating"` uses a 64px cross-axis size, full shape, 8px padding,
  and 4px action spacing in either orientation. Its optional FAB sits at
  logical end or below the pill with an 8px gap. The expanded pill uses
  Level 1 when paired with a FAB. The FAB owns its own elevation.
- `layout="docked"` uses a 64px full-width bar with 16px inline padding,
  centered horizontal actions, and square corners.
- Standard uses `surfaceContainer`/`onSurface` and vibrant uses
  `primaryContainer`/`onPrimaryContainer`. Plain floating uses Level 0
  per the source's composable default. Level 3 is registered as the
  generated floating elevation token and is available for theme styling.

## Interaction and web adaptations

- The toolbar accepts `aria-label` or `aria-labelledby` and uses one roving
  tab stop for its actions. Arrow keys follow its axis with wraparound.
  Home and End move to the first and last action. The FAB has its own tab
  stop and can be reached with the pill collapsed.
- Collapse uses max-size and opacity transitions and makes the content
  inert. A named scroll container or the window can hide the group on
  downward scroll and reveal it on upward scroll or focus entry.
- A passive listener writes the scroll visibility attribute. Expressive
  FastSpatial and FastEffects supply the slide and fade. Reduced motion
  switches immediately. Forced colors provide a visible container border.
- The widget remains in document flow. Page layouts own its fixed or
  sticky positioning. Focus reveal keeps scrolled-out actions available
  for keyboard users.
