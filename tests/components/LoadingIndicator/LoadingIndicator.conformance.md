# LoadingIndicator conformance

Task: T22
Status: conformant
Reviewed: 2026-12-31 (T78 Batch 3)

## Primary references

- Material Design loading indicator component guide, accessed 2026-07-20:
  <https://m3.material.io/components/loading-indicator/overview>
- Pinned AndroidX `LoadingIndicator.kt`, accessed 2026-12-31:
  <https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt>
- Pinned `MaterialShapes.kt` (named shape vertex/rounding data), accessed 2026-07-20:
  <https://android.googlesource.com/platform/frameworks/support/+/225f50d42bf0adeb2abf4b6109befb5ab6ce4efc/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt>
- Pinned `graphics/graphics-shapes` module (`RoundedPolygon.kt`, `Cubic.kt`,
  `Morph.kt`, `PolygonMeasure.kt`, `FeatureMapping.kt`, `Features.kt`,
  `Point.kt`, `Utils.kt`, `Shapes.kt`, `CornerRounding.kt`), accessed
  2026-07-20:
  <https://android.googlesource.com/platform/frameworks/support/+/225f50d42bf0adeb2abf4b6109befb5ab6ce4efc/graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes/>
- Pinned generated AndroidX `LoadingIndicatorTokens` v41.1.19, accessed 2026-12-31:
  <https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/LoadingIndicatorTokens.kt>
- WAI-ARIA APG progressbar guidance, accessed 2026-07-20:
  <https://www.w3.org/WAI/ARIA/apg/patterns/meter/>

Supported Material color and layout baseline: AndroidX Material 3 revision
`35c039a510f61d107b3d6d3abc110e730960613d`. The baked polygon geometry
uses the T22 revision `225f50d42bf0adeb2abf4b6109befb5ab6ce4efc`.

## Anatomy and content

- One public component: `value`/`max` determine determinate progress
  (morphs `Circle`→`SoftBurst`); omitting `value` renders indeterminate (a
  continuous, autonomous 7-shape loop). `aria-label`/`aria-labelledby`
  provide the required accessible name.
- An SVG containing either one determinate `<path>` (its `d` recomputed
  from `value` every render) or
  seven stacked indeterminate `<path>` segments, each owning one shape-pair
  of the loop and its own hard-cut visibility window.

## Variants, shape, color, and size

- `uncontained` (default) uses a 48×48 SVG and a `primary`-tinted shape.
  `contained` uses a circular 48×48 `primaryContainer` background
  (`ContainedContainerColor`, `ContainerShape`) and centers a 38×38 SVG
  (`ActiveSize`) with `onPrimaryContainer` fill (`ContainedActiveColor`).
  The contained viewBox compensates for the scale baked into the shared
  paths. Both variants expose `data-m3e-variant` and support both progress modes.
- Determinate morphs between exactly two `RoundedPolygon` shapes (`Circle`,
  rotated 18°, and `SoftBurst`). Indeterminate cycles through seven
  (`SoftBurst`, `Cookie9Sided`, `Pentagon`, `Pill`, `Sunny`, `Cookie4Sided`,
  `Oval`), matching `LoadingIndicatorDefaults`' own default polygon lists.

## States and motion

- Determinate: `transform: rotate(-progress*180deg)` (counterclockwise,
  matching the source), `d` recomputed via the exact per-coordinate `lerp`
  `Morph.forEachCubic` performs every frame against the pre-matched
  `Circle`→`SoftBurst` cubic pairs. Both transition on the shared
  `--m3e-sys-motion-expressive-default-spatial-*` slot on value change.
- Indeterminate: each of the seven segments owns a `650ms` slot within a
  `4550ms` (7×650ms) loop — a spring-eased (`dampingRatio=0.6,
  stiffness=200`) morph into the next shape, settling in `298ms`, then a
  static hold until its slot ends, then a hard cut (`opacity`, `step-end`)
  to the next segment. A separate, always-on `4666ms`/`360deg` linear
  rotation composes additively on top via an outer wrapping `<g>`.

## Accessibility

- `role="progressbar"` with `aria-valuemin="0"`/`aria-valuemax`/
  `aria-valuenow` (determinate) or no `aria-valuenow` at all
  (indeterminate).
- No interactive semantics: the indicator is not focusable and has no
  keyboard model, matching the source.
- Forced colors show the contained variant on `Canvas` with a `CanvasText`
  border and active shape. Reduced motion uses the same static indeterminate
  shape in both variants.

## Web-specific deviations

- **Real `RoundedPolygon`/`Morph` geometry, faithfully ported offline, not
  approximated.** Unlike `WavyProgress` (T21), which substituted a
  documented technique (opacity cross-fade) for the source's
  `RoundedPolygon`-morph radial amplitude ramp — a secondary polish detail
  — this component's entire identity *is* the shape morph, so the full
  `RoundedPolygon` construction (vertex/corner-rounding → cubic Béziers)
  and `Morph`'s curve-matching algorithm were ported to an offline Python
  script from the pinned `graphics-shapes` source files, producing exact
  matched-cubic-pair data for every needed shape transition. Every shape
  was visually verified against the known Material 3 Expressive shape
  gallery. See ADR 0022.
- **Indeterminate ships as seven stacked `<path>` elements, not one
  continuously mutating path.** The CSS `d` property can only animate
  between *structurally identical* path data, and consecutive shape pairs
  in the 7-shape loop have different cubic-segment counts — so one
  continuous `@keyframes d: ...` across all seven is not expressible in
  CSS. Each segment instead owns its own single shape-pair `@keyframes`
  rule (always structurally consistent within that rule) and a hard-cut
  `opacity` window, reproducing the source's visual result exactly without
  `requestAnimationFrame`.
- **Spring easing reproduced via CSS `linear()`, not pre-sampled `d`
  values.** The source's per-segment morph spring
  (`dampingRatio=0.6, stiffness=200, visibilityThreshold=0.1`) is baked as
  a `linear()` timing function using the same spring→`linear()` sampling
  technique `src/tokens/css.ts` already applies to the shared
  `--m3e-sys-motion-expressive-*` spring tokens, applied as the
  `animation-timing-function` for a plain two-keyframe (`d`: start → end)
  segment. Because `linear()` warps *when* progress advances rather than
  the interpolated value itself, only two path endpoints ship per segment,
  and the spring's characteristic slight overshoot-and-settle emerges
  naturally from the eased value legitimately exceeding 1 mid-segment —
  matching the source's own documented use of out-of-range morph progress
  for "bounce or overshoot" effects.
- **No per-frame `path.getBounds()` re-centering.** The source recomputes
  and re-centers the interpolated path's bounding box every frame; this
  project bakes one static scale+recenter transform per shape set directly
  into the precomputed coordinates instead. Measured offline across every
  sampled morph, the true per-frame recentering never drifts more than
  ~0.6% of the container size — sub-pixel at this component's 48px scale —
  making this a verified-negligible simplification, not a guess.
- Reduced motion freezes indeterminate mode on a static shape (the first
  segment's own start shape) rather than whatever frame the animation
  happened to reach, matching every other progress component's
  "static state communicates activity without motion" precedent.

## Source refresh (T44 — 2026-07-24)

On 2026-07-24 `LoadingIndicator.kt` and `LoadingIndicatorTokens.kt` were diffed
against the reference snapshot `a90df2fc27e026b9ad2ed569f203a260c1041fab` and `androidx-main` HEAD, which are equal.
`LoadingIndicator.kt` differs from the pinned
`225f50d42bf0adeb2abf4b6109befb5ab6ce4efc` only by five added
`@material3expressive` KDoc tags — documentation annotations with no code change
— and `LoadingIndicatorTokens` was byte-identical at that review. T78 Batch 3
repins the component tokens to the v41.1.19 revision above and adds the
contained treatment described in ADR 0047.
