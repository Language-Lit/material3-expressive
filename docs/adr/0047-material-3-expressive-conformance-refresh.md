# ADR 0047 — Material 3 Expressive conformance refresh

Status: accepted

Date: 2026-12-31

Task: T78, Batches 1–6

## Source and public contract

Button, SplitButton, and FabMenu use the AndroidX Material 3 v41.1.19
token snapshot pinned at
[`35c039a510f61d107b3d6d3abc110e730960613d`](https://github.com/androidx/androidx/tree/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3).
Button's text variant uses `primary`. Disabled Button and SplitButton
content uses `onSurface` at the existing token opacity.

FabMenu adds optional `size` and `colorStyle` props. Their defaults are
`standard` and `primary`. The standard trigger retains its existing
56px `trigger-size` token. All sizes share the 56px expanded close button
token. The trigger's fast spatial motion interpolates its dimensions and
corners. Its colors and icons use fast effects motion. Items use the public
`Text` component for `TitleMedium` and the baseline Level 0 elevation.
Rounded state layers stay inside both button shapes, and the trigger's
shadow extends beyond its border box.

## Web behavior

- SplitButton puts each visual shape inside its native 48px minimum hit
  target. The trailing width fits the icon and logical padding, with the
  container height as a minimum. An inset outline preserves the border-box
  dimensions of the outlined variant.
- Switch keeps native checkbox activation. After horizontal slop, a pointer
  drag tracks logical travel and activates that same checkbox once if the
  release passes the midpoint. The compatibility click from the gesture is
  suppressed. Press and release use FastSpatial, following
  [`fe454c7f8a`](https://github.com/androidx/androidx/commit/fe454c7f8a).
- RangeSlider defers selecting a thumb when both are within pointer slop.
  The first movement across slop selects by logical direction, following
  [`255418d18b`](https://github.com/androidx/androidx/commit/255418d18b).
  Taps still use the existing nearest-thumb rule.
- A partially expanded modal BottomSheet measures an uncapped content box
  and the drag handle, then reveals half the sheet height, capped at half the
  viewport. The measurement adapts
  [`02b1dbcaeb`](https://github.com/androidx/androidx/commit/02b1dbcaeb).
  The initial CSS cap is 50%, including in server-rendered markup.
- WavyProgress keeps both mode layers mounted. CSS crossfades the layers
  while the departing determinate layer retains its last progress geometry.
  Reduced motion swaps the layers immediately. This adapts
  [`acea2f5c1f`](https://github.com/androidx/androidx/commit/acea2f5c1f).
- DatePicker's year-menu label and decorative chevron share
  `navigation-content-color`, sourced from `DatePickerDefaults.colors`
  (`onSurfaceVariant`) and applied following
  [`14e9207a22`](https://github.com/androidx/androidx/commit/14e9207a22).

## Button and ButtonGroup in Batch 2

`Button` implements the four AndroidX `ToggleButton` treatments through
`toggle={true}` and the controlled or uncontrolled selection API established
by `IconButton` in ADR 0008. It owns `aria-pressed` in toggle mode and forwards
explicit consumer-managed ARIA when toggle mode is absent. Its selected visual
slots are decorative. Pressed shapes take precedence during native activation,
and selected pill radii use the size's half-height as in
[`3dba9d2e51`](https://github.com/androidx/androidx/commit/3dba9d2e51).

`ButtonGroup` extends ADR 0023 with a connected layout. CSS logical corners
shape direct `Button` and `IconButton` children, including the overflow trigger.
The full corner token is capped at each child's tokenized half-height so the
asymmetric corners retain their independent sizes and interpolate on press and
selection. Standard groups keep visual press compression.

Consumers assign overflow actions explicitly through `overflowItems`. The
group composes a trailing `IconButton` and the public anchored `Menu`. Focus
resumes from the trigger on Tab so the portal preserves the document's logical
tab order. Checkable items inherit `Menu`'s behavior and keep it open. The
group preserves the children's individual sizes, variants and selection state.

Batch 2 adds 41 token variables, connected shape and toggle state selectors,
and the declarations for the new props and types. The five ceilings below
increase to accommodate the measured output. The T66 baseline and the other
ceilings retain their existing values.

| Artifact | Before Batch 2 | With Batch 2 | New ceiling |
| --- | ---: | ---: | ---: |
| Declaration closure | 124,239 B | 126,389 B | 127,000 B |
| Full CSS | 517,729 B | 528,373 B | 530,000 B |
| Full CSS gzip | 56,512 B | 57,406 B | 57,600 B |
| Token CSS | 143,817 B | 147,362 B | 148,000 B |
| Token CSS gzip | 12,886 B | 13,139 B | 13,200 B |

## FloatingActionButton and LoadingIndicator in Batch 3

`FloatingActionButton` applies the six v41.1.19 FAB and extended-FAB color
treatments through `colorStyle`. The default `primaryContainer` uses the
original component token names. Toggle selection uses the vibrant pair in the
same color family, with separate tokens so themes can customize the collapsed
and selected treatments independently.

`LoadingIndicator` adds `variant="contained"` for both progress modes. The
circular 48px background uses `primaryContainer` and the centered 38px SVG uses
`onPrimaryContainer`. The contained viewBox compensates for the active-size
ratio baked into the shared polygon coordinates so the paths keep their
intended size and rotation center. Forced colors use Canvas and CanvasText.

The 18 new token variables and the variant selectors exceed four Batch 2
ceilings. These increases retain approximately the same proportional headroom.

| Artifact | Before Batch 3 | With Batch 3 | New ceiling |
| --- | ---: | ---: | ---: |
| Full CSS | 528,373 B | 532,963 B | 534,600 B |
| Full CSS gzip | 57,406 B | 57,709 B | 57,900 B |
| Token CSS | 147,362 B | 149,089 B | 149,750 B |
| Token CSS gzip | 13,139 B | 13,255 B | 13,320 B |

## Menu in Batch 4

`Menu` accepts flat `items` or named or unnamed `groups` through an exclusive
props union. Both layouts share one roving focus sequence. Supporting text
is the item's accessible description. Tab and Shift+Tab dismiss the portal
and resume native tab order from the anchor.

Expressive appearance defaults to the standard palette. The segmented tokens
set popup and group corners, group padding, and the item shape targets.
Stacked groups have a 2px gap and each group casts the existing Level 2
shadow. Pressed shape takes precedence during activation. The selected
corner is capped at half the source row height for a finite FastSpatial
interpolation. Standard appearance uses the original surface geometry. The
vibrant palette is an independent option. Select continues to read the
baseline tokens and the shared selectors without Menu's appearance attributes.

`MenuTokens.kt` is v41.1.19 at the pinned revision. The three additional menu
token files carry their own v24.1.2 headers in the same snapshot.

The 17 new token variables, scoped Menu styles, and public declarations
exceed the six ceilings below. The new ceilings preserve approximately
the proportional headroom measured before this batch.

| Artifact | Before Batch 4 | With Batch 4 | New ceiling |
| --- | ---: | ---: | ---: |
| Declaration closure | 126,930 B | 127,570 B | 127,650 B |
| Declaration closure gzip | 29,104 B | 29,225 B | 29,325 B |
| Full CSS | 532,963 B | 540,098 B | 541,650 B |
| Full CSS gzip | 57,709 B | 58,442 B | 58,650 B |
| Token CSS | 149,089 B | 150,399 B | 151,100 B |
| Token CSS gzip | 13,255 B | 13,362 B | 13,430 B |

## Navigation bar, rail, and suite in Batch 5

`NavigationBar` defaults to the original vertical layout. Horizontal items
place the icon and label inside a 40px pill, with a 48px minimum hit target
and the badge still anchored to the icon. Adaptive items start vertical and
switch at 600px via `matchMedia`. The selected label uses `secondary` outside
the pill and `onSecondaryContainer` inside it, following the AndroidX
[start-icon contrast fix](https://github.com/androidx/androidx/commit/9ca726f7dec2c493099dd7397af451f09061ef74).

`NavigationRail` maps `WideNavigationRail` to expansion of the existing
96px rail. The standard rail widens to its content within 220–360px, keeping
the navigation controls and header mounted in the same landmark. A modal rail
reserves the collapsed rail's space and opens a native dialog at logical start.
The dialog enters with FastSpatial and uses the Level 2 `surfaceContainer`
surface. The web maps the source's large modal shape to `cornerLargeEnd`
and mirrors the painted corners in RTL. A 32% backdrop, native modality,
and the same bounding-box scrim hit test as `NavigationDrawer` cover light
dismiss. Escape and scrim clicks request collapse through the expansion state.
The modal closes after the request is accepted by a controlled owner or applied
by uncontrolled state. The dialog and its content mount together when the rail
expands. The inline rail restores focus to its corresponding control when it
contained the opener.

`NavigationSuite` keeps the compact bar, medium collapsed rail, and expanded
permanent drawer as defaults. `expandedNavigation="rail"` lets the medium rail
stay mounted and widen at 840px. `barItemLayout` configures the compact bar.
The suite forwards its accessible name to the active landmark.

Batch 5 adds 16 component token variables, styles for the horizontal and
expanded states, and three public types. Six ceilings increase with roughly
the same proportional headroom as Batch 4. The T66 baselines remain in place.

| Artifact | Before Batch 5 | With Batch 5 | New ceiling |
| --- | ---: | ---: | ---: |
| Declaration closure | 127,570 B | 128,824 B | 128,910 B |
| Declaration closure gzip | 29,225 B | 29,499 B | 29,605 B |
| Full CSS | 540,098 B | 546,224 B | 547,800 B |
| Full CSS gzip | 58,442 B | 59,018 B | 59,230 B |
| Token CSS | 150,399 B | 151,600 B | 152,310 B |
| Token CSS gzip | 13,362 B | 13,454 B | 13,525 B |

## FloatingToolbar and TimePicker in Batch 6

`FloatingToolbar` adds `layout="docked"` (`DockedToolbarTokens`: full-width
64px horizontal bar with 16px inline padding and zero corner radius), an
integrated `fab` slot for floating toolbars (`FloatingToolbarFabTokens` 8px
gap and Level 1 expanded elevation, keeping the FAB visible when the toolbar
collapses), `scrollBehavior="exitAlways"` with optional `scrollContainer`
(imperatively toggling `data-m3e-scroll-hidden` on scroll without per-frame
re-renders and revealing on upward scroll or `focusin`), plus the `v41.1.19`
`vertical-screen-offset` (24px) and `container-elevation` (Level 3) tokens.

`TimePicker` groups the hour and minute selectors in a named `radiogroup` with
roving focus (following
[`5e7904ae97`](https://github.com/androidx/androidx/commit/5e7904ae97)) and
adds `mode="scroll"` for Material 3 Expressive uncontained scrollable time
selection (`120px` scroll viewport, `16px` visual gap, `40px` selected pill in
`primaryContainer`/`onPrimaryContainer`, `48px` hit targets, native CSS scroll
snap plus full click and keyboard navigation, honoring `min`/`max`, `hour12`,
`locale`, `disabled`, `readOnly`, and modal staging).

Batch 6 adds 13 component token variables, docked/FAB/scroll styles, and
updated public declarations. Five ceilings increase with proportional headroom
while JavaScript and packed-package budgets remain below their T66 ceilings.

| Artifact | Before Batch 6 | With Batch 6 | New ceiling |
| --- | ---: | ---: | ---: |
| Declaration closure | 128,824 B | 129,406 B | 130,000 B |
| Declaration closure gzip | 29,499 B | 29,587 B | 29,800 B |
| Full CSS | 546,224 B | 550,730 B | 552,400 B |
| Full CSS gzip | 59,018 B | 59,553 B | 59,800 B |
| Token CSS | 151,600 B | 152,477 B | 153,200 B |
| Token CSS gzip | 13,454 B | 13,541 B | 13,620 B |
