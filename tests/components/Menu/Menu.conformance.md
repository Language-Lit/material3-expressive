# Menu conformance

Task: T17, T78 Batch 4
Status: conformant
Reviewed: 2026-12-31

## Primary references

- [Material Design menus](https://m3.material.io/components/menus/overview)
- AndroidX snapshot `35c039a510f61d107b3d6d3abc110e730960613d`, accessed 2026-12-31.
  [Menu.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt),
  [MenuDefaults.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MenuDefaults.kt),
  [MenuTokens.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt),
  [StandardMenuTokens.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StandardMenuTokens.kt),
  [VibrantMenuTokens.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/VibrantMenuTokens.kt),
  [SegmentedMenuTokens.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SegmentedMenuTokens.kt)
- [WAI-ARIA APG menu button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
- [WCAG 2.2 focus visible and target size](https://www.w3.org/TR/WCAG22/)

## Anatomy and variants

- `items` renders flat rows. `groups` renders semantic sections in the same
  order as the input. A group label names the section through `aria-labelledby`.
  A supporting text slot adds an accessible description to its item's name.
  Icons remain decorative.
- Baseline `appearance="standard"` uses the original Menu container
  (`surfaceContainer`, 4px corners, Level 2 shadow, 8px block padding) and
  square items. Select uses the same baseline rules.
- Default Expressive appearance uses 4px padding and a 16px outer radius.
  A stack has a 2px gap, 8px facing corners, and a Level 2 shadow per group.
  Enabled item corners use 8px at rest, 12px on hover or press, and a 24px
  pill on a 48px checked row. Checked shape takes precedence over hover.
- Items are at least 48px high with 12px inline padding and 24px icon slots.
  Typography uses Label Large for primary text, Body Small for supporting
  text, and Label Medium for group labels.
- Default Expressive colors use `surfaceContainerLow` with
  `tertiaryContainer` and `onTertiaryContainer` for checked rows. Vibrant
  uses `tertiaryContainer` with `onTertiaryContainer` content, switching to
  `tertiary` and `onTertiary` on checked rows. Disabled content is muted at
  0.38 opacity.

## Interaction and web adaptations

- One roving tab stop spans all enabled items in document order. Arrow keys
  wrap, Home and End move to the first and last enabled rows, and typeahead
  matches plain string labels. Enter and Space activate the focused row.
- Action items close on activation. Checkable items expose
  `menuitemcheckbox` and `aria-checked` and stay open. Escape closes and
  returns focus to the anchor, from which Tab and Shift+Tab continue the
  browser's tab order on dismissal. Outside pointer dismissal preserves the
  pointer's natural focus destination.
- The consumer supplies the trigger and its ARIA wiring. The anchored overlay
  positions the portal with 112–280px width bounds and an 8px viewport margin.
  It mounts after hydration, bringing its enclosing provider scope with it.
- State layers share system opacities and inherit the item's shape. The focus
  ring is visible on keyboard focus. Shape morphing uses FastSpatial and
  opening and closing use FastSpatial scale with FastEffects opacity.
  Reduced motion removes transitions. Forced colors use system colors for
  group boundaries, checkable selection and focus.
