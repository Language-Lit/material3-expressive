import type { ComponentTokenRegistration } from '../schema'

/**
 * `LoadingIndicatorTokens` values, plus sourced motion constants
 * `LoadingIndicator.kt` itself defines outside any token file. Both visual
 * variants share the determinate and indeterminate morphs.
 *
 * `container-width`/`container-height` are `ContainerWidth`/
 * `ContainerHeight` (`48dp` each). `active-indicator-color` is
 * `ActiveIndicatorColor`. The shape geometry itself (a `RoundedPolygon`
 * corner-rounded from vertex data, then `Morph`-matched between shape
 * pairs) is not expressible as CSS custom properties — it is precomputed
 * offline and baked into `loadingIndicatorMorphs.ts` (the determinate
 * `Circle`→`SoftBurst` morph, sampled at runtime from the continuous
 * `value` prop) and `loadingIndicatorKeyframes.css` (the indeterminate
 * 7-shape loop's `d`/`transform`/`opacity` `@keyframes`, one per segment,
 * generated statically since the timeline is fixed and autonomous, not
 * prop-driven). See ADR 0022 for the full geometry/motion port.
 *
 * `indeterminate-cycle-duration` (`4550ms`) is 7 × `MorphIntervalMillis`
 * (`650ms`) — one full loop through all seven indeterminate shapes.
 * `global-rotation-duration` (`4666ms`) is `GlobalRotationDurationMillis`,
 * the continuous outer rotation composed additively with each segment's own
 * step+spring local rotation (the same nested-`<g>` composition technique
 * `CircularProgress`/`WavyProgress` already use for their own indeterminate
 * rotation layers). The per-segment spring easing itself
 * (`spring(dampingRatio=0.6, stiffness=200, visibilityThreshold=0.1)`,
 * settling in `298ms` of each `650ms` segment) is baked directly as a CSS
 * `linear()` easing function into `loadingIndicatorKeyframes.css`, using
 * the same spring→`linear()` sampling technique `src/tokens/css.ts`
 * already applies to the shared `--m3e-sys-motion-expressive-*` spring
 * tokens — not registered as a component token itself, since (unlike those
 * shared tokens) it is baked directly into the generated keyframe text, not
 * referenced live via `var()`.
 *
 * Determinate value-change transitions reuse
 * `--m3e-sys-motion-expressive-default-spatial-*` directly in CSS, matching
 * every other progress component's own convention for ordinary discrete
 * state changes.
 */
export const defaultLoadingIndicatorTokens = {
  component: 'loading-indicator',
  task: 'T22',
  source: {
    id: 'androidx-material3-loading-indicator',
    url: 'https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt',
    revision: '35c039a510f61d107b3d6d3abc110e730960613d',
    accessed: '2026-12-31',
  },
  tokens: {
    'active-indicator-color': { kind: 'color', value: { $ref: 'sys.color.primary' } },
    'contained-container-color': { kind: 'color', value: { $ref: 'sys.color.primaryContainer' } },
    'contained-active-indicator-color': { kind: 'color', value: { $ref: 'sys.color.onPrimaryContainer' } },
    'container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'container-width': { kind: 'dimension', value: '48px' },
    'container-height': { kind: 'dimension', value: '48px' },
    'active-size': { kind: 'dimension', value: '38px' },

    'indeterminate-cycle-duration': { kind: 'string', value: '4550ms' },
    'global-rotation-duration': { kind: 'string', value: '4666ms' },
  },
} as const satisfies ComponentTokenRegistration
