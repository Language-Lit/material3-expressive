# ADR 0046: Material 3 Expressive TextField, TextArea, Select, and Chip refresh

Status: accepted
Date: 2026-12-31
Task: T77

## Context

In T14 (2026-07-20) and T38 (2026-07-23), `TextField`/`TextArea` and `Chip`
were pinned to AndroidX Material 3 revision `225f50d4…` (later re-pinned to
`a90df2fc…` in T44). At that time:

- `TextFieldDefaults.roundedShape` and `tonalColors()` carried an unresolved
  `TODO(b/448727879)` and had no published Material 3 Expressive design
  specification, so T14 deliberately excluded them (ADR 0014 Decision 2).
- `Chip` defaulted selectable `filter` and `input` chips to baseline
  `shape="standard"` and used `cornerMedium` (`12px`) for all unselected
  Expressive chips, including input chips with avatars, while keeping legacy
  `primary` for input selected leading icons.

By 2026-12-31, Google published the finalized Material 3 Expressive updates for
both components on `m3.material.io` and updated `androidx-main` (`35c039a5…`,
generated token version `41.1.19`):

- **Text fields** (`m3.material.io/components/text-fields`, accessed
  2026-12-31): Expressive filled removes the bottom active indicator line,
  switches filled surfaces to `surfaceContainer` (`errorContainer` on error,
  `0.1` disabled container opacity), keeps label text `onSurfaceVariant` on
  focus, tightens supporting-text top gap to `2dp`, and introduces a `3dp`
  inset `primary` focus border plus hover/focus state layers. Expressive
  outlined moves the floating label inside the container (matching filled
  layout without a border cutout notch), uses a `transparent` container
  (matching the `androidx-main` fix to `tonalOutlinedTextFieldColors()`), and
  draws a `1dp` `outlineVariant` perimeter border (`3dp` `primary` on focus).
  `m3.material.io/components/text-fields/specs` specifies a **`16dp`
  (`cornerLarge`)** corner radius, whereas `androidx-main`'s
  `TextFieldDefaults.roundedShape` still carries `CornerMedium` (`12dp`) under
  `TODO(b/448727879)`. Both `m3.material.io/guidelines` and
  `ExpressiveConnectedTextFieldsSample` model connected text fields (up to
  three related fields) as a composition rather than a built-in component
  variant.
- **Chips** (`m3.material.io/components/chips`, accessed 2026-12-31;
  `ChipsTokens.kt` `41.1.19`): filter and input chips are the two Expressive
  variants (with assist and suggestion chips retained for baseline
  compatibility and extra-small buttons recommended instead); people chips
  (input chips with a leading avatar) are fully rounded (`cornerFull`) in both
  unselected and selected states; Expressive selected input leading icons use
  `onSecondaryContainer`; and Expressive unselected disabled outlines use `0.1`
  opacity.

The owner explicitly approved shipping the up-to-date Material 3 Expressive
defaults as a breaking visual default change while retaining baseline opt-ins.

## Decision

1. **Add `appearance?: 'expressive' | 'standard'` to `TextField`, `TextArea`,
   and `Select`, defaulting to `'expressive'`.** All three share
   `TextFieldChrome`, so all three receive the same prop and exported
   `TextFieldAppearance` / `TextAreaAppearance` / `SelectAppearance` types.
   `appearance="standard"` preserves the T14 baseline filled indicator and
   outlined cutout-notch chrome intact.
2. **Use `m3.material.io`'s finalized `16px` (`cornerLarge`) radius for
   Expressive text fields.** Because `androidx-main`'s `roundedShape` still
   carries `TODO(b/448727879)` while `m3.material.io/components/text-fields/specs`
   publishes the finalized Expressive measurement table (`16dp` vs. baseline
   `4dp`), `--m3e-comp-text-field-expressive-container-shape` maps to
   `sys.shape.corners.cornerLarge`. Consumers overriding that token (for
   example to `12px` or asymmetric connected-field radii) need no extra API.
3. **Render a single `.m3e-text-field__frame` sibling under
   `appearance="expressive"` and support complete Expressive anatomy.**
   Native-truth `:focus`/`:placeholder-shown`/`:disabled` sibling combinators
   remain unchanged: `.m3e-text-field__frame` draws the inset `0px`/`1px`/`3px`
   perimeter border (using `0.38` disabled outline opacity under Expressive)
   and hosts the container hover/focus state layer (`onSurface` normally,
   `onError` in error), clipped by `overflow: clip` on the Expressive field
   box. Optional `prefix`, `suffix`, and `counter` slots extend the same CSS
   grid and supporting row (`16px` horizontal gap) while keeping the native
   input first in DOM order. Interactive icon controls (such as an `IconButton`
   in `trailingIcon`) opt back into pointer events without removing whole-field
   click-to-focus on decorative icons.
4. **Deliver connected text fields as a documented token-override composition.**
   Matching both `m3.material.io` ("This behavior is not built into the
   component itself") and `ExpressiveConnectedTextFieldsSample`, connected
   fields compose up to three Expressive `TextField`s in a `2px` stack by
   scoping `--m3e-comp-text-field-expressive-container-shape` to `16px 16px
   4px 4px` / `4px` / `4px 4px 16px 16px` (reverting to `16px` on error). No
   new component export is added (per ADR 0033).
5. **Default selectable `Chip` (`kind="filter"` and `kind="input"`) to
   `shape="expressive"`.** Baseline `shape="standard"` remains available on
   filter and input chips; momentary `assist` and `suggestion` chips remain
   `standard` and supported for baseline compatibility, with documentation
   noting M3 Expressive's recommendation to use extra-small `Button` for new
   designs.
6. **Add people-chip full-round geometry and complete Expressive chip tokens.**
   Under `shape="expressive"`, `kind="input"` with an `avatar` uses
   `--m3e-comp-chip-expressive-avatar-unselected-shape` (`cornerFull`) in both
   unselected and selected states (still morphing to `cornerSmall` while
   pressed), `kind="input"` selected leading icons resolve to
   `onSecondaryContainer`, flat unselected disabled outlines and selected
   disabled containers both use `0.1` opacity (`m3.material.io`), keyboard
   focus rings use `3px` width (`2px` offset), dragged chips paint the `0.16`
   dragged state layer alongside Level 4 elevation, and trailing-only
   Expressive filter chips preserve `16px` leading padding (`ChipsTokens`
   `41.1.19`). `Chip.source.test.ts` and `src/tokens/defaults/chip.ts` re-pin
   to `35c039a5…` (`ChipsTokens` `41.1.19`). Multi-action split-target chips
   remain excluded because HTML forbids nested interactive buttons and AndroidX
   `Chip.kt` itself exposes one clickable surface.

## Consequences

- Default `<TextField>`, `<TextArea>`, `<Select>`, and selectable `<Chip>`
  renders now match the current Material 3 Expressive design system out of the
  box. This is an intentional breaking visual-default change for 1.x consumers
  who relied on the prior baseline defaults; callers needing the baseline
  appearance can pass `appearance="standard"` or `shape="standard"`.
- No new package export path or runtime dependency is added; the three new
  exported appearance union types (`TextFieldAppearance`, `TextAreaAppearance`,
  `SelectAppearance`) are recorded in `docs/component-inventory.json`.
- Both `dist/styles.css` and `dist/tokens.css` remain well within existing
  T66 bundle budgets, so no budget ceiling change is required.
