# ButtonGroup conformance

Task: T23, refreshed in T78
Status: conformant
Reviewed: 2026-12-31

## Primary references

- Material Design button groups guide, accessed 2026-12-31:
  <https://m3.material.io/components/button-groups/overview>
- AndroidX Material 3 `ButtonGroup.kt`, accessed 2026-12-31:
  <https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ButtonGroup.kt>
- AndroidX generated `StandardButtonGroupSmallTokens` and
  `ConnectedButtonGroupSmallTokens`, accessed 2026-12-31:
  <https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/>
- WAI-ARIA APG menu button guidance, accessed 2026-12-31:
  <https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/>

Supported Material baseline: AndroidX Material 3 revision
`35c039a510f61d107b3d6d3abc110e730960613d`, token version v41.1.19.

## Anatomy, shape, and motion

- The group renders consumer-provided children directly in a flex row. A
  trailing `IconButton` triggers a portaled `Menu` when overflow items exist.
- The standard row uses a 12px gap. CSS reads native press with `:has()` and
  scales the pressed child and its immediate siblings using FastSpatial.
- The connected row uses a 2px gap. Direct `Button` and `IconButton` children
  have full outer corners, size-aware inner corners, and a full selected pill.
  Pressing tightens the inner corners of enabled buttons. A lone button
  retains full corners. The corners are logical and follow RTL automatically.
- Resting/pressed inner corners are 8/4px for extra-small, small, and medium,
  16/12px for large, and 20/16px for extra-large. Each child retains its own
  size, color roles, and 48px minimum interactive target.
- Connected corners use the child controls' shape transitions. The controls
  and standard compression respect reduced motion. Forced colors and disabled
  styling are owned by the children and the portaled menu.

## Accessibility and rendering

- The default `group` role takes `aria-label` or `aria-labelledby`. Children
  retain their native focus order and their own state and naming semantics.
- The overflow button announces its name, menu relationship, and expansion.
  Enter, Space, and Arrow Down open the menu and focus the first enabled
  action. Menu keyboard navigation skips disabled items. Escape and ordinary
  selection restore trigger focus. Tab continues in page order. An outside
  click preserves its natural focus destination.
- Checkable items use `menuitemcheckbox` and stay open while toggling.
- The server renders deterministic trigger markup. The menu attaches to the
  trigger after hydration and carries the provider theme into its portal.

## Web adaptations

Buttons are ordinary React children. Consumers supply explicit overflow actions
through `overflowItems` and can assign them dynamically for responsive layouts.
Standard compression remains a visual CSS transform. Connected shapes cap
the full corner token at half the child's visual height so CSS preserves the
adjacent smaller corners while interpolating. See ADRs 0023 and 0047.
