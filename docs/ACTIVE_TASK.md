# Active v1 task

## T84 — Humanize published documentation and remove em dashes

Status: complete
Approved: 2027-01-01 (owner selected `blader/humanizer@humanizer` and approved published user-facing docs scope: `README.md`, site guides, `docs/components/*.md`, and `docs/ja/**`)
Completed: 2027-01-01

### Scope and acceptance

Apply the `blader/humanizer@humanizer` skill guidelines across all published
user-facing documentation to remove em dashes and AI-sounding phrasing while
preserving technical accuracy, code blocks, API/token names, `{#id}` heading
anchors (ADR 0045), and link targets:

- Root `README.md` and `docs/README.md`
- Published English guides (`docs/GETTING_STARTED.md`, `docs/THEMING.md`,
  `docs/SSR.md`, `docs/WEB_DEVIATIONS.md`, `docs/MIGRATION.md`,
  `docs/RELEASE_NOTES.md`, `docs/A2UI_GETTING_STARTED.md`,
  `docs/A2UI_COMPONENTS.md`, `docs/AG_UI_GETTING_STARTED.md`,
  `docs/AG_UI_COMPONENTS.md`, `docs/AG_UI_COPILOTKIT.md`,
  `docs/MCP_APPS_GETTING_STARTED.md`, `docs/MCP_APPS_HOSTING.md`)
- English component docs (`docs/components/*.md`)
- Japanese guides and component docs (`docs/ja/*.md`, `docs/ja/components/*.md`)

Expected files: `README.md`, `docs/README.md`, published guide Markdown files
under `docs/`, `docs/components/*.md`, `docs/ja/*.md`,
`docs/ja/components/*.md`, and `docs/ACTIVE_TASK.md`.

Acceptance checks:
1. `npm run check:docs` and `npm run check:site` pass.
2. `npm --prefix site run typecheck` and `npm run site:build` succeed.
3. `npm run verify` passes all aggregate gates.
4. Zero stray prose em dashes remain across the scoped documentation files.

### Verification record

- Installed `blader/humanizer@humanizer` globally (`~/.agents/skills/humanizer/SKILL.md`)
  and reviewed all scoped published documentation files.
- Rewrote AI-style phrasing and replaced em dashes across 36 published
  documentation files (`README.md`, `docs/THEMING.md`, `docs/MIGRATION.md`,
  `docs/RELEASE_NOTES.md`, 28 files under `docs/components/`, and 4 files under
  `docs/ja/`), preserving all code blocks, links, API/token names, and `{#id}`
  heading anchors.
- Confirmed zero remaining em dashes across the entire scoped documentation set.
- `npm run check:docs`, `npm run check:site`, `npm --prefix site run typecheck`,
  `npm run site:build` (134/134 static pages), and `npm run verify` (all 14
  gates, 241 test files / 1,841 tests) all passed.

## T83 — Persist site sidebar scroll position and sync Japanese 1.3.x release notes

Status: complete
Approved: 2027-01-01 (owner: "yes" to promoting `DocsShell` to shared layouts, adding `Sidebar` scroll persistence/reveal, and syncing Japanese `1.3.x` release notes)
Completed: 2027-01-01

### Scope and acceptance

Improve documentation-site navigation ergonomics and sync Japanese release notes:

- Promote `DocsShell` into shared section `layout.tsx` files for `/components`
  and `/docs` in both `en` and `ja` trees so `<Sidebar>` stays mounted across
  sibling page transitions instead of resetting scroll to the top.
- Add scroll-position persistence across `/components` ↔ `/docs` transitions
  and out-of-view active-link reveal in `site/ui/Sidebar.tsx`.
- Sync `docs/ja/RELEASE_NOTES.md` with the `1.3.1` and `1.3.0` release notes
  from `docs/RELEASE_NOTES.md`, preserving `{#id}` heading anchors per ADR 0045.

Expected files: `site/app/(en)/{components,docs}/layout.tsx`,
`site/app/(ja)/ja/{components,docs}/layout.tsx`,
`site/views/{ComponentPage,ComponentsPage,DocPage,DocsIndexPage}.tsx`,
`site/ui/Sidebar.tsx`, `docs/ja/RELEASE_NOTES.md`, and `docs/ACTIVE_TASK.md`.

Acceptance checks:
1. `npm run check:site` passes.
2. `npm --prefix site run typecheck` and `npm run site:build` succeed.
3. `npm run verify` passes all aggregate gates.

### Verification record

- `npm run check:site` passed (41 conformant + 3 experimental components, 43 site demos, export map respected).
- `npm --prefix site run typecheck` and `npm run site:build` passed (134/134 static pages exported).
- All `npm run verify` gates passed (241 test files / 1,841 tests, build, playground, architecture, docs, browsers, styles, tokens, release, bundle-size, consumer-fixtures, and site checks).

## T82 — Prepare and publish 1.3.1 patch release

Status: complete
Approved: 2027-01-01 (owner: "Let's commit, also update the npm packages." + selected "Publish @language-lit/material3-expressive@1.3.1 to npm")
Completed: 2027-01-01

### Scope and acceptance

Promote `@language-lit/material3-expressive` to `1.3.1` on npm's `latest` tag:

- Bump `package.json`, `package-lock.json`, `site/package-lock.json`, and
  `scripts/check-release.mjs` to `1.3.1`.
- Update `docs/RELEASE_NOTES.md`, `docs/RELEASE_READINESS.md`, and site
  companion core version references in `site/content/{a2ui,mcp-apps}.ts`.
- Run `npm run verify` (all 14 gates), `npm --prefix site run typecheck`,
  `npm run site:build`, and `npm run audit:rendering`.
- Commit, tag `v1.3.1`, push `main` and `v1.3.1` to `origin`, and publish
  `@language-lit/material3-expressive@1.3.1` to npm (`latest`).

Expected files: `package.json`, `package-lock.json`, `site/package-lock.json`,
`scripts/check-release.mjs`, `docs/RELEASE_NOTES.md`,
`docs/RELEASE_READINESS.md`, `docs/ACTIVE_TASK.md`, `site/content/a2ui.ts`,
and `site/content/mcp-apps.ts`.

Acceptance checks:
1. `npm run verify` passes all 14 gates (including `check:release` for `1.3.1` and `check:docs`).
2. `npm --prefix site run typecheck` and `npm run site:build` succeed.
3. `npm run audit:rendering` passes in headless Chrome with zero defects.
4. `git push origin main v1.3.1` and `npm publish` succeed.

### Verification record

- `npm run verify` passed all 14 gates at `1.3.1` (241 test files / 1,841 tests,
  bundle budgets, packed 593,579-byte tarball, Vite/Next consumer fixtures, and
  site checks).
- `npm --prefix site run typecheck` and `npm run site:build` passed (134/134
  static pages exported).
- Headless Chrome `npm run audit:rendering` passed with zero defects.

## T81 — Built-in icon conformance, centering, and token wiring fixes

Status: complete
Approved: 2027-01-01 (owner: "Let's fix them all. We need all the components to be conformant to the original implementation.")
Completed: 2027-01-01

### Scope and acceptance

Fix built-in icon geometry, centering, sizing, and token wiring across
`TimePicker`, `DatePicker`, `IconButton`, and `ButtonGroup`:

- `TimePicker`: replace the raw Unicode `<span aria-hidden="true">◷</span>`
  modal trigger glyph with a centered `24×24` SVG clock icon (`ClockGlyph`).
- `DatePicker`: re-center `EditGlyph` and `CalendarGlyph` on `(12, 12)` in
  `viewBox="0 0 24 24"`, align header mode-toggle and month-navigation
  `IconButton`s to standard `size="small"` (`40px` container / `24px` icon,
  matching AndroidX `DatePicker.kt`), and wire
  `--m3e-comp-icon-button-standard-content-color` to
  `--m3e-comp-date-picker-navigation-content-color` and
  `--m3e-comp-date-picker-header-supporting-color`.
- `IconButton`: set `line-height: 1` on `.m3e-icon-button__icon` so fallback
  non-SVG children never inherit `line-height: 0` from the button root.
- `ButtonGroup`: add `aria-hidden="true"` and `focusable="false"` to the
  fallback overflow `<svg>`.
- Sync `IconButton`'s recorded AndroidX revision SHA in
  `docs/TOKEN_PROVENANCE.md` with `src/tokens/defaults/icon-button.ts`.

Expected files: `src/components/TimePicker/TimePicker.tsx`,
`src/components/DatePicker/{DatePickerShared.tsx,DatePickerCalendar.tsx,DatePicker.css}`,
`src/components/IconButton/IconButton.css`,
`src/components/ButtonGroup/ButtonGroup.tsx`,
`tests/components/{TimePicker,DatePicker,IconButton}/*`,
`docs/TOKEN_PROVENANCE.md`, and `docs/ACTIVE_TASK.md`.

Acceptance checks:
1. Unit, a11y, and CSS tests pass for `TimePicker`, `DatePicker`, `IconButton`,
   and `ButtonGroup`, including new regressions for the SVG clock icon, centered
   glyphs, and navigation icon-button token wiring.
2. `npm run verify` passes all 14 aggregate gates.
3. `npm run build && npm run playground:build` and
   `M3E_CHROMIUM_PATH=... npm run audit:rendering` pass in Chromium with zero
   defects, plus visual hover inspection confirming dead-center icons in
   `TimePicker` and `DatePicker`.

### Verification record

- Replaced `TimePicker`'s raw Unicode `◷` trigger glyph with a centered `24×24`
  `ClockGlyph` SVG, re-centered `DatePicker`'s `EditGlyph` and `CalendarGlyph`
  on `(12, 12)`, aligned `DatePicker` mode-toggle and month-navigation
  `IconButton`s to `size="small"` (`40px` / `24px`) wired to
  `navigation-content-color` and `header-supporting-color`, set `line-height: 1`
  on `.m3e-icon-button__icon`, added `aria-hidden="true"` / `focusable="false"`
  to `ButtonGroup`'s fallback overflow SVG, and synced `IconButton`'s T44
  revision SHA in `docs/TOKEN_PROVENANCE.md`.
- `npm run verify` passed all 14 gates (241 test files / 1,841 tests, bundle
  budgets, packed Vite/Next consumer fixtures, and site checks).
- Headless Chrome `npm run audit:rendering` passed with zero defects, and dark-
  mode hover inspection confirmed `dx = 0`, `dy = 0` dead-center alignment for
  both `TimePicker` (`40×40` / `24×24` `ClockGlyph`) and `DatePicker`
  (`40×40` / `24×24` `EditGlyph`).

## T80 — Prepare and publish 1.3.0 release

Status: complete
Approved: 2027-01-01 (owner: "Ok. Let's push, and publish on npm. If there's even anything missing, let's do it too." + selected `1.3.0` on `latest`)
Completed: 2027-01-01

### Scope and acceptance

Promote `@language-lit/material3-expressive` to `1.3.0` on npm's `latest` tag:

- Bump `package.json`, `package-lock.json`, `site/package-lock.json`, and
  `scripts/check-release.mjs` to `1.3.0`.
- Update `docs/RELEASE_NOTES.md`, `docs/RELEASE_READINESS.md`, `README.md`
  bundle-size summary, and site companion version references in
  `site/content/{a2ui,mcp-apps}.ts` and `site/i18n/messages/a2ui.ts`.
- Run `npm run verify` (all 14 gates), `npm run playground:build`,
  `npm run audit:rendering`, `M3E_SITE_OFFLINE=1 npm run generate:site-symbols`,
  and `npm run site:build`.
- Commit, tag `v1.3.0`, push `main` and `v1.3.0` to `origin`, and publish
  `@language-lit/material3-expressive@1.3.0` to npm (`latest`).

Expected files: `package.json`, `package-lock.json`, `site/package-lock.json`,
`scripts/check-release.mjs`, `docs/RELEASE_NOTES.md`,
`docs/RELEASE_READINESS.md`, `docs/ACTIVE_TASK.md`, `README.md`,
`site/content/a2ui.ts`, `site/content/mcp-apps.ts`, and
`site/i18n/messages/a2ui.ts`.

Acceptance checks:
1. `npm run verify` passes all 14 gates (including `check:release` for `1.3.0` and `check:docs`).
2. `M3E_SITE_OFFLINE=1 npm run generate:site-symbols` passes.
3. `npm run audit:rendering` passes in headless Chrome with zero defects.
4. `npm --prefix site run typecheck` and `npm run site:build` succeed.

## T79 — Surface experimental components on the documentation site with Experimental tags

Status: complete
Approved: 2027-01-01 (owner: "You sure we shouldn't display experiemental ones too? Maybe under an experimental tag? ... Yes, let's do that.")
Completed: 2027-01-01

### Scope and acceptance

Expose `experimental` inventory components (`DatePicker`, `TimePicker`,
`DateTimePicker`, and any future `experimental` entries) on the documentation
site (`m3e.language-lit.com`, EN and `/ja/`) with explicit visual and
machine-readable `Experimental` labeling so visitors and evaluators can test
them live without mistaking them for `conformant` stability claims:

- Amend `docs/SPEC.md` §12 and `docs/adr/0028-in-repository-documentation-site.md`
  to permit `experimental` inventory entries on the site when prominently
  tagged as `Experimental` in navigation, catalog cards, page header/callout,
  and `llms.txt`/`llms-full.txt`.
- Update `scripts/generate-site-demos.mjs` and `scripts/check-site.mjs` so
  both `conformant` and `experimental` components generate live demos and are
  checked for English/Japanese docs and playground examples, while keeping
  `planned` and `deprecated` components excluded.
- Update `site/content/{inventory,navigation,search,site}.ts`,
  `site/views/{ComponentsPage,ComponentPage}.tsx`, `site/ui/{Sidebar,MobileNav}.tsx`,
  `site/i18n/messages/shell.ts`, `site/app/globals.css`, and
  `site/app/{llms.txt,llms-full.txt}/route.ts`.
- Add Japanese translations for `DatePicker`, `TimePicker`, and
  `DateTimePicker` under `docs/ja/components/`.

Expected files: `docs/ACTIVE_TASK.md`, `docs/SPEC.md`,
`docs/adr/0028-in-repository-documentation-site.md`,
`scripts/generate-site-demos.mjs`, `scripts/check-site.mjs`,
`site/demos/registry.tsx`, `site/content/{inventory,navigation,search,site}.ts`,
`site/views/{ComponentsPage,ComponentPage}.tsx`, `site/ui/{Sidebar,MobileNav}.tsx`,
`site/i18n/messages/shell.ts`, `site/app/globals.css`,
`site/app/{llms.txt,llms-full.txt}/route.ts`, and
`docs/ja/components/{DatePicker,TimePicker,DateTimePicker}.md`.

Acceptance checks:
1. `npm run generate:site-demos` generates all 43 demos (40 conformant + 3 experimental).
2. `npm run verify` passes all 14 gates (including `check:site`, `check:docs`, and unchanged core bundle budgets).
3. `npm --prefix site run typecheck` and `npm run site:build` export all 134 static pages (including EN + JA routes for `DatePicker`, `TimePicker`, `DateTimePicker`).
4. Chromium visual review confirms the `Experimental` badge and callout render cleanly in light and dark modes (EN + JA).

### Verification record

- Amended `docs/SPEC.md` §12 and `docs/adr/0028-in-repository-documentation-site.md`
  Decision #4 to permit `experimental` inventory entries on the documentation
  site when prominently tagged as `Experimental` in navigation, catalog cards,
  page header/callout, search, and `llms.txt`/`llms-full.txt`, while keeping
  `conformant` counts separate and `planned` components excluded.
- Updated `scripts/generate-site-demos.mjs` and `scripts/check-site.mjs` and
  regenerated `site/demos/registry.tsx` with all 43 demos (40 conformant + 3
  experimental).
- Updated `site/content/{inventory,navigation,search,site}.ts`,
  `site/views/{ComponentsPage,ComponentPage}.tsx`, `site/ui/{Sidebar,MobileNav}.tsx`,
  `site/i18n/messages/shell.ts`, `site/app/globals.css`, and
  `site/app/{llms.txt,llms-full.txt}/route.ts`, and added Japanese translations
  in `docs/ja/components/{DatePicker,TimePicker,DateTimePicker}.md`.
- `npm --prefix site run typecheck`, `npm run verify` (all 14 gates, 241 test
  files / 1,839 tests, `41 conformant + 3 experimental components, 43 site
  demos`), and `npm run site:build` (134/134 static pages exported) all passed.
- Chromium visual inspection confirmed `/components/`, `/components/TimePicker/`,
  and `/ja/components/TimePicker/` render the `Experimental` badge and notice
  cleanly in light and dark modes.

## T78 — Material 3 Expressive conformance sweep for older components

Status: complete
Approved: 2026-12-31 (owner: "let's fix these problems, all of them, in sequence.")
Completed: 2026-12-31

### Scope and acceptance

Bring every older component family outside T77 (`TextField`, `TextArea`,
`Select`, `Chip`) into full conformance with `androidx-main` HEAD
(`8c90393d7a`, token version `41.1.19`) and the published Material 3
Expressive specifications (`m3.material.io`), executed sequentially:

1. **Core bug fixes and upstream drift repairs**:
   - `Button`: fix `variant="text"` content color (`onSurfaceVariant` →
     `primary`) and `v41.1.19` disabled content color (`onSurface`).
   - `SplitButton`: fix leading icon-to-label `gap` across all five sizes,
     separate the 48px touch target from the visual container so `extra-small`
     (`32px`) and `small` (`40px`) paint at sourced heights, fix trailing
     button `border-box` width/padding geometry, and align disabled content
     colors (`onSurface`).
   - `FabMenu`: fix `item-elevation` (`level3` → `level0`), apply `TitleMedium`
     typography to `FabMenuItem` labels, add hover/focus/pressed state layers
     to trigger and items, and add trigger `size` (`standard` / `medium` /
     `large`) and `colorStyle` (`primary` / `secondary` / `tertiary`).
   - `Switch`: animate thumb press with `FastSpatial` (removing `0s`
     `SnapSpec` override per `fe454c7f8a`) and add pointer drag-to-toggle.
   - `RangeSlider`: resolve overlapping-thumb drag by drag direction once slop
     is crossed (respecting RTL, per `255418d18b`).
   - `BottomSheet`: modal `partiallyExpanded` uses `min(50vh, sheetHeight / 2)`
     (per `02b1dbcaeb`).
   - `WavyProgress`: smooth indeterminate-to-determinate transition (per
     `acea2f5c1f`).
   - `DatePicker`: apply `navigationContentColor` to the year-menu dropdown
     icon (per `14e9207a22`).
2. **Expressive `Button` toggle (`ToggleButton`) and `ButtonGroup` connected/overflow**:
   - Add discriminated toggle support to `Button` (`toggle`, `selected`,
     `defaultSelected`, `onSelectedChange`, `aria-pressed`, round↔square
     selected shapes across XS–XL per `3dba9d2e51`, and selected/unselected
     variant color roles).
   - Add `variant="connected"` (`2px` gap, asymmetric outer/inner corner
     morphing on active/selected across XS–XL) and overflow handling to
     `ButtonGroup`.
3. **Expressive `FloatingActionButton` color styles & `LoadingIndicator` contained variant**:
   - Add `colorStyle` (`primaryContainer`, `secondaryContainer`,
     `tertiaryContainer`, `primary`, `secondary`, `tertiary`) to
     `FloatingActionButton`.
   - Add `variant="contained"` (`ContainedLoadingIndicator`) to
     `LoadingIndicator`.
4. **Expressive `Menu` (grouped, vibrant, shaped)**:
   - Add M3E grouped menus (`groups`), `colorStyle` (`standard` / `vibrant`),
     `appearance` (`expressive` / `standard`), and item shape morphing while
     preserving `Menu`'s existing flat `items` API and `Select`'s popup reuse.
5. **Expressive `NavigationBar`, `NavigationRail`, and `NavigationSuite`**:
   - Add horizontal item layout (`itemLayout`: `'vertical' | 'horizontal' |
     'adaptive'`) to `NavigationBar` with `9ca726f7de` active-label contrast
     split (`secondary` top vs. `onSecondaryContainer` start).
   - Add expandable `WideNavigationRail` support (`expanded`, `defaultExpanded`,
     `onExpandedChange`, `modal`) to `NavigationRail`.
   - Add `expandedNavigation?: 'rail' | 'drawer'` support to `NavigationSuite`.
6. **Expressive `FloatingToolbar` & `TimePicker`**:
   - Add integrated `fab` slot, `docked` mode, `scrollBehavior="exitAlways"` +
     `scrollContainer`, and `vertical-screen-offset` (`24px`) / container
     elevation tokens to `FloatingToolbar`.
   - Add selectable-group semantics (`5e7904ae97`) and M3E `mode="scroll"`
     scrollable selection to `TimePicker`.
7. **Governance, docs, ADR, and full verification**:
   - Record decisions (and any bundle-budget rebasing if needed) in ADR 0047,
     update `docs/component-inventory.json`, `docs/TOKEN_PROVENANCE.md`,
     `docs/MATERIAL_CATALOG_ROADMAP.md`, conformance records, EN/JA component
     docs, playground examples, and regenerated docs/site demos.

Expected files: touched component directories under `src/components/`,
`src/tokens/defaults/`, `src/tokens/schema.ts`, `src/index.ts`, `tests/`,
`playground/examples/`, `docs/`, `site/demos/registry.tsx`, and this record.
Must not overwrite or revert T77 changes (`TextField`, `TextArea`, `Select`,
`Chip`).

Acceptance checks:
1. All component unit, interaction, keyboard, a11y, SSR/hydration, theme, CSS,
   and type tests pass.
2. `npm run verify` passes all 14 aggregate gates.
3. `npm run build && npm run playground:build` and
   `M3E_CHROMIUM_PATH=... npm run audit:rendering` pass in Chromium with
   visual review.
4. `npm --prefix site run typecheck` and `npm run site:build` pass.

### Verification record

- Executed all six implementation batches sequentially while keeping all 62
  T77 files (`TextField`, `TextArea`, `Select`, `Chip`, `TextFieldChrome`,
  `text-field.ts`, `chip.ts`, ADR 0046) untouched, preserving the exact four
  public exports (`.`, `./theme`, `./tokens`, `./styles.css`) and zero runtime
  dependencies:
  - **Batch 1**: Fixed `Button` text variant color (`primary`) and `v41.1.19`
    disabled content colors (`onSurface`), `SplitButton` leading icon gap /
    48px target separation / trailing width geometry, `FabMenu` Level 0 item
    elevation / `TitleMedium` labels / state layers / `size` & `colorStyle`,
    `Switch` animated press (`FastSpatial`) + RTL pointer drag-to-toggle,
    `RangeSlider` overlapping-thumb drag-direction tie-breaker, `BottomSheet`
    half-content-height modal `partiallyExpanded`, `WavyProgress`
    indeterminate↔determinate crossfade, and `DatePicker` year-toggle
    `navigationContentColor`.
  - **Batch 2**: Added `Button` discriminated toggle mode (`toggle`,
    `selected`, `defaultSelected`, `onSelectedChange`, selected icons,
    round↔square selected shapes per `3dba9d2e51`, variant toggle colors) and
    `ButtonGroup` `variant="connected"` across XS–XL plus `overflowItems` menu.
  - **Batch 3**: Added all six M3E `FloatingActionButton` `colorStyle`
    palettes and `LoadingIndicator` `variant="contained"` (`48px`
    `primaryContainer` circle + `38px` `onPrimaryContainer` active shape).
  - **Batch 4**: Upgraded `Menu` to Expressive default (`appearance`,
    `colorStyle="standard" | "vibrant"`, `groups`, `supportingText`, shaped
    hover/press/selected items) while preserving bare `.m3e-menu` compatibility
    for `Select`.
  - **Batch 5**: Added `NavigationBar` `itemLayout="vertical" | "horizontal" |
    "adaptive"` with `9ca726f7de` active-label contrast split, `NavigationRail`
    expandable standard/modal `WideNavigationRail`, and `NavigationSuite`
    `expandedNavigation="rail"` + `barItemLayout`.
  - **Batch 6**: Added `FloatingToolbar` `layout="docked"`, integrated `fab`
    slot, `scrollBehavior="exitAlways"` + `scrollContainer`, and `v41.1.19`
    tokens; added `TimePicker` selectable-group semantics (`5e7904ae97`) and
    M3E `mode="scroll"` scrollable selection.
- Real Chromium light/dark screenshot review caught an SVG rotation-origin
  offset on determinate `LoadingIndicator variant="contained"` caused by
  `transform-origin: center` resolving against the non-zero `CONTAINED_VIEW_BOX`
  origin; restored `transform-origin: 50px 50px` (removing `transform-box:
  view-box` on the global-rotate layer), added a CSS regression test, and
  re-verified dead-center rendering in both light and dark modes.
- Recorded all cross-component decisions and proportional bundle-budget
  updates in ADR 0047, updated `docs/component-inventory.json`,
  `docs/TOKEN_PROVENANCE.md`, `docs/MATERIAL_CATALOG_ROADMAP.md`, conformance
  records, EN/JA component docs, playground examples, and regenerated
  `docs/SUPPORTED_COMPONENTS.md` and `site/demos/registry.tsx`.
- Final `npm run verify` (all 14 gates: 241 test files / 1,839 tests, 2,043
  generated custom properties, packed Vite/Next consumer fixtures, bundle
  budgets), Chromium `npm run audit:rendering`, `npm --prefix site run
  typecheck`, and `npm run site:build` (128/128 static pages) all passed.

## T77 — Material 3 Expressive TextField, TextArea, Select, and Chip refresh

Status: complete
Approved: 2026-12-31 (owner: "It's not a problem to introduce breaking changes, as long we correctly have an implementation of the up to date version.")
Completed: 2026-12-31

### Scope and acceptance

Bring `TextField`, `TextArea`, `Select`, and `Chip` up to date with the latest
Material 3 Expressive specifications (`m3.material.io`, accessed 2026-12-31)
and `androidx-main` HEAD (`35c039a510f61d107b3d6d3abc110e730960613d`, token
version `41.1.19`), making the Expressive visual style the default while
retaining baseline `standard` opt-ins where Material keeps baseline available:

- `TextField`, `TextArea`, and `Select` (via shared `TextFieldChrome`):
  - Add `appearance?: 'expressive' | 'standard'` (exported as
    `TextFieldAppearance`, `TextAreaAppearance`, `SelectAppearance`),
    defaulting to `'expressive'`.
  - Expressive filled: `16px` (`cornerLarge`) container shape, `surfaceContainer`
    fill (`errorContainer` on error, `0.1` opacity when disabled), no bottom
    active indicator line, `onSurfaceVariant` label in rest and focus, `3px`
    inset `primary`/`error` focus outline, hover/focus state layers, and `2px`
    supporting-text gap.
  - Expressive outlined: `16px` (`cornerLarge`) container shape, `transparent`
    container, inside floating label matching filled row layout (no border
    cutout notch or `8px` top margin), `1px` `outlineVariant` border (`error`
    on error), `3px` inset `primary`/`error` focus outline, hover/focus state
    layers, and `2px` supporting-text gap.
  - Retain `appearance="standard"` for M3 baseline filled (bottom indicator) and
    outlined (cutout notch) fields.
  - Document and demonstrate connected text fields as a composition recipe
    using scoped container-shape tokens (`16px` outer / `4px` inner corners,
    `2px` gap, reverting to `16px` on error), matching M3 guidance.
- `Chip`:
  - Default `shape` for selectable (`filter` and `input`) chips to
    `'expressive'` while retaining `shape="standard"` for baseline.
  - Make people chips (`kind="input"` with `avatar` under `shape="expressive"`)
    fully rounded (`cornerFull`) in both unselected and selected states.
  - Resolve Expressive `input` selected leading icon color to
    `onSecondaryContainer` and Expressive disabled unselected outline opacity
    to `0.1` (`ChipsTokens` `41.1.19` / `m3.material.io`).
  - Re-pin `Chip` tokens, conformance record, and executable source ledger to
    `35c039a5…` (`41.1.19`), and update docs/examples to lead with Expressive
    filter/input/people chips and note the M3 Expressive XS-button guidance for
    assist and suggestion chips.
- Record cross-component API, source-discrepancy (`m3.material.io` `16dp` vs.
  AndroidX `TODO(b/448727879)` `12dp`), and breaking-default decisions in ADR
  0046; update `docs/component-inventory.json`, `docs/TOKEN_PROVENANCE.md`,
  conformance records, EN/JA docs, playground examples, and generated site
  demos.

Expected files: `src/internal/TextFieldChrome.tsx`,
`src/components/TextField/{TextField.tsx,TextField.types.ts,TextField.css,index.ts}`,
`src/components/TextArea/{TextArea.tsx,TextArea.types.ts,index.ts}`,
`src/components/Select/{Select.tsx,Select.types.ts,index.ts}`,
`src/components/Chip/{Chip.tsx,Chip.css}`,
`src/tokens/defaults/{text-field.ts,chip.ts}`,
`tests/components/{TextField,TextArea,Select,Chip}/*`,
`playground/examples/{TextField,TextArea,Chip}.example.tsx`,
`playground/styles.css`, `docs/component-inventory.json`,
`docs/TOKEN_PROVENANCE.md`, `docs/adr/0046-expressive-text-field-and-chip-refresh.md`,
`docs/components/{TextField,TextArea,Select,Chip}.md`,
`docs/ja/components/{TextField,TextArea,Select,Chip}.md`, regenerated site
demos, and this record.

Acceptance checks:
1. Unit, interaction, a11y, SSR/hydration, theme, CSS, type, and source-ledger
   tests pass for `TextField`, `TextArea`, `Select`, and `Chip`.
2. `npm run verify` passes all 14 aggregate gates (including bundle budgets,
   CSS validation, docs, consumer fixtures, and site checks).
3. `npm run build && npm run playground:build` and
   `M3E_CHROMIUM_PATH=... npm run audit:rendering` pass in Chromium with visual
   inspection in light/dark modes.
4. `npm --prefix site run typecheck` and `npm run site:build` pass.

### Verification record

- Audited live `androidx-main` HEAD (`35c039a510f61d107b3d6d3abc110e730960613d`,
  token version `41.1.19`) and rendered `m3.material.io/components/text-fields`
  and `m3.material.io/components/chips` specifications (accessed 2026-12-31).
- Added `appearance?: 'expressive' | 'standard'` (default `'expressive'`) to
  `TextField`, `TextArea`, and `Select` via `TextFieldChrome`, plus optional
  `prefix`, `suffix`, `counter`, and clickable icon-button support in
  `leadingIcon`/`trailingIcon`, registering fourteen Expressive/anatomy
  text-field tokens (`16px` `cornerLarge`, `surfaceContainer`,
  `errorContainer`, `0.1` disabled container opacity over `onSurface`, `0.38`
  Expressive disabled outline opacity, `outlineVariant`, `3px` inset `primary`
  focus outline, `onSurface`/`onError` state layers, `onSurface`/
  `onSurfaceVariant` affix colors, `2px` supporting-text top gap, and `16px`
  supporting/counter gap). Documented connected text fields as a token-override
  composition.
- Defaulted selectable `Chip` (`filter` and `input`) to `shape="expressive"`,
  added full-round (`cornerFull`) unselected people-chip geometry for `input`
  chips with `avatar`, switched Expressive `input` selected leading icon color
  to `onSecondaryContainer`, applied `0.1` opacity to Expressive flat
  unselected disabled outlines and selected disabled containers, set Expressive
  focus rings to `3px`, added the `0.16` dragged state layer alongside Level 4
  elevation, aligned trailing-only Expressive filter leading padding to `16px`,
  and updated the frozen `ChipsTokens` `41.1.19` ledger (40 declarations: 4
  read / 36 unread).
- Recorded ADR 0046, updated `docs/component-inventory.json`,
  `docs/TOKEN_PROVENANCE.md`, conformance records, EN/JA component docs,
  playground examples, and regenerated `site/demos/registry.tsx`.
- Visual Chromium review (light/dark) caught a low-contrast disabled filled
  Expressive container when mixing `surfaceContainer` at `0.1` over
  `surface-container-low`; updated it to `onSurface` at `0.1` (matching
  `FilledTextFieldTokens.DisabledContainerColor` and `m3.material.io`) and
  re-verified both themes including prefix/suffix, counter, and interactive
  clear `IconButton`.
- Final `npm run verify` (all 14 gates, 241 test files / 1,738 tests, 1,912
  generated custom properties, all bundle budgets passing without ceiling
  changes), `npm run audit:rendering`, `npm --prefix site run typecheck`, and
  `npm run site:build` (128/128 static pages) passed.

## T76 — Public README, npm metadata, and landing-site discoverability upgrades

Status: complete
Approved: 2026-12-15 (owner: "approve")
Completed: 2026-12-15

### Scope and acceptance

Upgrade public discoverability and conversion across the core repository
without modifying runtime code, public exports, component APIs, or
dependencies:

- Rewrite root `README.md` with badges, AndroidX Jetpack Compose token and
  spring provenance positioning, signature Material 3 Expressive components,
  measured bundle budgets, and a companion table linking the A2UI, AG-UI, and
  MCP Apps packages and zero-API-key browser demos.
- Expand `package.json` `keywords` for npm and AI search discovery.
- Add an EN/JA "Agent UI companions" section (`A2UI v1.0`, `AG-UI`,
  `MCP Apps`) to `site/views/HomePage.tsx` and `site/i18n/messages/home.ts`,
  plus `.claim__value--protocol` styling in `site/app/globals.css`.
- Update `HomePage` JSON-LD `StructuredData` keywords,
  `site/app/opengraph-image.tsx`, and `site/app/llms.txt/route.ts` to reflect
  Jetpack Compose token provenance and the three AI protocol companions.

Expected files: `README.md`, `docs/assets/m3e-preview.webp`, `package.json`,
`site/views/HomePage.tsx`, `site/i18n/messages/home.ts`, `site/app/globals.css`,
`site/app/opengraph-image.tsx`, `site/app/llms.txt/route.ts`, and this record.

Acceptance checks:
1. `npm run verify` passes all 14 aggregate gates (including `check:docs`,
   `check:release`, `check:bundle-size`, `check:consumer-fixtures`, and
   `check:site`).
2. `npm --prefix site run typecheck` and `npm run site:build` pass with all
   128 static pages exported.

### Verification record

- Captured `docs/assets/m3e-preview.webp` (`1120×710`, 47 kB) from the built
  site in Chrome and embedded it in `README.md`.
- `npm run verify` passed all 14 gates: 241 test files / 1,735 tests, package
  build, playground build and typecheck, architecture, docs, browser support,
  CSS boundary, tokens, release contract (`1.3.0-rc.1`), bundle budgets
  (`559,751` byte packed tarball), Vite/Next consumer fixtures, and site checks.
- `npm --prefix site run typecheck` and `npm run site:build` passed (128/128
  static routes exported, including `/opengraph-image`, `/llms.txt`, `/`, and
  `/ja/`).

## T75 — Upgrade A2UI companion demo, hosted catalog, and guides to A2UI v1.0

Status: complete
Approved: 2026-11-27 (owner: "Yes, let's update it then. If necessary change
the material3-expressive repo and the landing as well, go ahead.")
Completed: 2026-11-27

### Scope and acceptance

Upgrade the `/a2ui/` landing page, `/ja/a2ui/`, scripted scenarios, hosted
Material catalog artifact, and English/Japanese A2UI guides to A2UI v1.0
(`@language-lit/material3-expressive-a2ui@0.3.0` on `@a2ui/web_core@0.16.1`),
without modifying the core library source, export map, or inventory.

Expected files: `site/package.json`, `site/package-lock.json`,
`site/vendor/language-lit-material3-expressive-a2ui-0.3.0.tgz` (pre-publish
tarball per ADR 0042), `site/public/a2ui/catalogs/material3/catalog.json`,
`site/public/a2ui/catalogs/material3/catalog.provenance.json`,
`site/ui/a2ui/{A2uiDemo.tsx,scenarios.ts}`, `site/content/a2ui.ts`,
`site/i18n/messages/a2ui.ts`, `site/scripts/audit-a2ui.mjs`, `site/README.md`,
`docs/{A2UI_GETTING_STARTED,A2UI_COMPONENTS}.md`,
`docs/ja/{A2UI_GETTING_STARTED,A2UI_COMPONENTS}.md`,
`docs/adr/0042-published-a2ui-companion-demo.md`, and this record.

Acceptance checks:
1. `npm run check:site`, `npm run check:docs`, `npm --prefix site run typecheck`,
   and `npm run site:build` pass.
2. `site/out/a2ui/catalogs/material3/catalog.json` matches the committed
   `material3-expressive-a2ui` v1.0 catalog artifact byte-for-byte with verified
   provenance.
3. Production Chromium audit (`npm --prefix site run test:a2ui`) passes offline
   across all four scenarios, responsive viewports (320–1440px) in light and
   dark modes, reduced motion, and guide links/metadata with zero browser errors.

### Verification record

- Synced v1.0 Material catalog (`55,818` bytes, SHA-256
  `3272350935d31c5a8111f33542aa0f3a4f2109a78a988cdae015897e239a67dd`) from
  `material3-expressive-a2ui` commit `fc5523551e6884c8f0879e6a816397bb12fb57ad`;
  exported `site/out/a2ui/catalogs/material3/catalog.json` verified byte-identical.
- Migrated all four EN/JA demo scenarios in `site/ui/a2ui/scenarios.ts` to A2UI
  v1.0 (`version: '1.0'`, UAX #31 component IDs, `@path`, `@call`, `@checks`,
  `@accessibility.live`, Markdown headings, single-message `createSurface`, and
  `web_core@0.16.1` `formatDate` pattern `E, MMM d, h:mm a`).
- `npm run check:site`, `npm run check:docs`, `npm --prefix site run typecheck`,
  and `npm run site:build` (128/128 static pages) all pass.
- `M3E_CHROMIUM_PATH=... npm --prefix site run test:a2ui` passes offline with
  zero console/page errors, zero external requests, zero em dashes, and visual
  screenshot verification in light and dark modes.
- Switched `site/package.json` from the vendored tarball to registry
  `@language-lit/material3-expressive-a2ui@0.3.0` (shasum
  `1d19108ae127b751152217b3040c4b6f2447d139`), removed
  `site/vendor/language-lit-material3-expressive-a2ui-0.3.0.tgz`, and re-verified
  `check:site`, `check:docs`, `site/typecheck`, `site:build`, and `test:a2ui`.

## T74 — Japanese website translation

Status: active
Approved: 2026-09-30 (owner requested i18n starting with Japanese, the whole
site including all published guides and component documents, under a `/ja/`
prefix, with Markdown for long documents and a typed module for UI strings.)

### Scope and acceptance

English stays at `/`; Japanese is published at `/ja/` for every indexable
route. UI strings live in `site/i18n/`, typed so a missing Japanese key fails
the site typecheck. Translated Markdown mirrors published sources under
`docs/ja/`. Pages emit the correct `<html lang>`, hreflang alternates, and
sitemap entries; the site bar offers a language switch. Code, API names,
component names, `llms.txt`, and `llms-full.txt` stay English; `llms.txt`
points at `/ja/`. Visitors in Japan get Japanese by default unless they
have picked a language.
Expected files: `site/app/**`, `site/i18n/**`, `site/content/**`, `site/ui/**`,
`docs/ja/**`, `scripts/check-site.mjs`, `vercel.json`, a new ADR, and this
record.
Check: `npm run check:site` fails on a missing translation; site typecheck and
build pass; `npm run verify` passes; Japanese pages are spot-checked for
quality and inspected in a browser in light and dark at desktop and 320px.

### Verification record

- 128 static pages export: every English route plus its `/ja/` twin, a framed
  404, and a sitemap listing both languages with hreflang alternates. Pages
  carry `<html lang>`, canonical, hreflang, and `og:locale` for their language.
- English output is unchanged: the visible text and labelled attributes of all
  English pages match the pre-translation build exactly.
- All 13 guides and 41 component documents are translated. Their code blocks
  and link targets match the English sources, and every heading keeps its
  English anchor id. A separate review found the Japanese natural and
  accurate. Its wording fixes and glossary unification (連携パッケージ, 仕様,
  コンテナー, 使い始める) are applied.
- Live component demos and their shown source stay English. They are the
  library's playground examples.
- Chromium at 320–1440px, light and dark: no horizontal overflow, no top-bar
  wrapping or overlap, and no console errors. Bar links no longer wrap. The
  wordmark and version hide from 60 to 75rem, where the added language switch
  left no room for them.
- Site typecheck, site build, `npm run check:site`, and all 14
  `npm run verify` gates pass. `test:ag-ui` and `test:a2ui` pass.
  `test:mcp-apps` passes intermittently; the pre-task build shows the same
  intermittent timeout. `test:theme-picker` still expects the RGB sliders
  that T73 replaced.
- SEO follow-up: Japanese titles use `%s · React向けMaterial 3 Expressive`
  and that site name; every page names its other language in
  `og:locale:alternate`; Japanese component descriptions stop near 110
  characters at a sentence end; `llms.txt` points at `/ja/`. All 60 Japanese
  pages have unique titles; one description is 130 characters, a third of
  them narrow Latin letters. English visible text is still unchanged; its head
  gains only `og:locale:alternate`.
- Japan default: `vercel.json` redirects page URLs to `/ja/` for
  `x-vercel-ip-country: JP` unless the `m3e-locale` cookie exists. The
  patterns were tested with Next's path-to-regexp in strict mode: every page
  URL matches; assets, RSC payloads, `llms.txt`, the A2UI catalog, and the
  MCP sandbox do not. In Chrome the switch sets `m3e-locale=en` and
  `m3e-locale=ja`. `check:site` fails when a redirect stops skipping that
  cookie (confirmed by renaming it). The redirect itself runs only on Vercel
  and is checked after deploy.

## T72 — Restore custom color selection without the eyedropper

Status: complete
Completed: 2026-09-16
Approved: 2026-09-16 (owner clarified that only the screen-sampling eyedropper
causes the freeze and confirmed that normal color selection should remain.)

### Scope and acceptance

Restore a custom-color control alongside the six presets in both locations.
Use an in-page dialog with RGB sliders, a preview, hex entry, and Apply/Cancel
so the browser-owned eyedropper cannot open. Draft edits stay local until Apply.
Expected files: `site/ui/SourceColorSwatches.tsx`, `site/app/globals.css`,
`site/scripts/audit-theme-picker.mjs`, and this record.
Check valid/invalid hex, slider pointer/keyboard behavior, draft isolation,
Apply/Cancel/Escape, nested-dialog focus, presets, Reset, persistence, and narrow
light/dark layouts in Chromium. Run site typecheck/build, `npm run verify`, and
the rendering audit for the added control geometry.

### Verification record

- Both source-color rows retain six presets and now open an in-page custom
  color dialog using public `Dialog`, `Slider`, and `TextField` components.
  RGB channels and validated six-digit hex entry update only a local preview;
  Apply saves once, while Cancel and Escape discard drafts. No native color
  input or screen-sampling API is used.
- The native input's UI is browser/platform-owned, as documented by
  [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color)
  (accessed 2026-09-16). Page-owned controls avoid exposing that panel's
  eyedropper while retaining arbitrary color selection.
- The production Chromium audit passed for both locations: actual pointer
  drags, one-unit keyboard channel changes, valid/invalid hex, unchanged theme
  tokens during edits, single Apply persistence, Cancel/Escape, reopening,
  nested-dialog focus restoration, presets, Reset, modes, and stored preferences.
  A guarded EyeDropper constructor was never invoked, and no native color
  input exists in the rendered page.
- Desktop and 320px light/dark screenshots were inspected. The hex field uses
  a scoped public minimum-width token override so it fits narrow dialogs.
- Site typecheck, final site production build, all 14 `npm run verify` gates
  (241 files / 1,735 tests), and `npm run audit:rendering` passed.

## T71 — Remove the native website color picker

Status: complete
Completed: 2026-09-16
Approved: 2026-09-16 (owner reported another computer freeze after T70 and
requested removal of the color picker.)

### Scope and acceptance

Remove the native custom-color input from both website locations and its unused
styles. Keep preset colors, Reset, color modes, and saved preferences. Expected
files: `site/ui/SourceColorSwatches.tsx`, `site/app/globals.css`, a comment in
`site/app/providers.tsx`, `site/scripts/audit-theme-picker.mjs`, and this record.
Regenerate `site/public/fonts/` with `npm run generate:site-symbols` to remove
the unused picker icon, as required by the site gate.
The production-site browser audit must confirm no native color input exists and
exercise both preset rows, keyboard selection, Reset, modes, and persistence.
Run site typecheck/build and `npm run verify`.

### Verification record

- Superseded by T72: the owner clarified that removing custom color selection
  was too broad; only the screen-sampling eyedropper should be removed.
- Removed the native color input, its listeners, and its dedicated styles from
  the shared control; both locations now render only six preset buttons.
- The production Chromium audit passed: no native color input exists, both rows
  synchronize through all presets, keyboard activation works, and Reset,
  light/dark mode, reload persistence, and previously saved custom colors work.
- Site typecheck and the final production build passed. `npm run verify` passed
  its first 13 gates (241 test files / 1,735 tests) and caught an unused
  `colorize` glyph at the final site gate. After regenerating all three icon-font
  subsets with the documented generator, `npm run check:site` passed as well.

## T70 — Documentation color picker responsiveness

Status: complete
Completed: 2026-09-16
Approved: 2026-09-16 (owner requested a fix for the website color picker freezing
the computer.)

### Scope and expected files

Keep native color-picker drafts local and apply the site theme only on a
committed selection. Preserve both shared picker locations, presets, Reset,
color modes, and persisted preferences. Expected files:
`site/ui/SourceColorSwatches.tsx`, comments in `site/app/providers.tsx`,
`site/scripts/audit-theme-picker.mjs`, `site/package.json`, and this record.

### Acceptance checks

1. A sustained burst of native color `input` events causes no site-theme writes;
   native `change` applies and persists the final value once.
2. Both picker locations synchronize; presets, Reset, repeated selection,
   cancelled drafts, light/dark mode, and persisted reloads still work.
3. The production-site browser regression audit, site typecheck, site build,
   and `npm run verify` pass.

### Verification record

- Follow-up: the owner still experienced a computer freeze. The DOM-event
  checks below did not establish that the native OS panel was safe; T71 removes
  that control rather than relying on these checks as proof of a fix.
- Removed the shared swatch control's 60 ms throttle and React `onChange`
  subscription. A native `change` listener commits the selection, ignores
  duplicates, and cleans up on unmount. The uncontrolled input owns drafts;
  source changes synchronize both copies and reopening starts from the applied
  color. There is no delayed work left to overwrite presets or Reset.
- This follows the distinction between React's immediate
  [input `onChange`](https://react.dev/reference/react-dom/components/input)
  and the browser's committed
  [color `change` event](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color)
  (accessed 2026-09-16).
- `npm --prefix site run test:theme-picker` passed against the production
  export in Chromium: 80 draft events per location produced zero preference
  writes and no provider-style changes. Each final selection persisted once;
  duplicate commits, synchronized inputs, cancelled drafts, presets, Reset,
  light/dark mode, and reload persistence passed. The audit dispatches native
  DOM events; it does not automate the operating system's color panel.
- `npm --prefix site run typecheck` and `npm run site:build` passed.
  `npm run verify` passed all 14 gates, including 241 test files / 1,735 tests
  and both packed consumer builds. The site build required font-fetch access;
  aggregate verification required npm package/cache write access.

## T69 — Clean-runner playground self-reference

Status: complete
Approved: 2026-09-12 (owner requested that discovered sibling and delivery
mistakes be corrected completely.)
Completed: 2026-09-12

### Scope and acceptance

Make the playground typecheck create the repository's documented public-package
self-link before resolving examples. While validating that repair, also make the
clean CI checkout fetch the rollback tag required by the existing release audit
and keep lifecycle output out of its `npm pack --json` channel. Expected files:
`package.json`, `.github/workflows/ci.yml`, `scripts/check-release.mjs`, and this
task record. A clean checkout must run `npm run typecheck:playground` without a
pre-existing local link, the release audit must pass with colored output enabled,
and the pushed CI workflow must pass.

All three package-inspection gates treat the final JSON array as npm's
machine-readable result because npm 10 may forward `prepare` output before it
despite `--ignore-scripts --silent`.

### Verification record

- After removing the generated self-link, `npm run typecheck:playground`
  recreated it and passed.
- The release, bundle-size, and packed-consumer gates passed locally with
  foreground lifecycle scripts and forced ANSI output.
- GitHub Actions run `34681162083` passed on clean Linux: the full build/test
  job completed in 7m12s and the documentation-site job in 1m38s.


## T68 — Deploy current documentation site

Status: complete
Approved: 2026-09-12 (owner: "update it")
Completed: 2026-09-12

### Scope and expected files

Update the documentation site's three published protocol companions to releases
whose core-library peer ranges include `1.3.0-rc.1`, regenerate the site lockfile,
and deploy the current static export through the existing Vercel Git integration.
Record the deployment evidence here. Expected files: `site/package.json`,
`site/package-lock.json`, and this task record.

### Acceptance checks

1. A clean site installation resolves without peer-dependency errors.
2. `npm run site:build` succeeds and preserves the byte-verified A2UI catalog.
3. The production deployment succeeds and serves the catalog as JSON.

### Verification record

- Published peer-only compatibility patches
  `@language-lit/material3-expressive-ag-ui@0.2.2` and
  `@language-lit/material3-expressive-mcp-apps@0.2.1`; together with A2UI
  `0.2.1`, a clean site `npm ci` resolves core `1.3.0-rc.1` without peer errors.
- `npm run verify` passed all 14 core gates (241 files / 1,735 tests), and the
  site typecheck, production export, A2UI, AG-UI, and two-origin MCP Apps
  browser audits passed. The MCP audit covers the fixed demo proxy, nested CSP,
  explicit tool authorization, modes, themes, callbacks, and mobile layout.
- Vercel production deployment `6407080461` completed successfully from commit
  `681cb49`. A live Chromium run on `m3e.language-lit.com` initialized the
  nested MCP app, rendered a forecast, and authorized its typed refresh call.
- The live catalog responds `200` as `application/json`; its SHA-256 is
  `fdc8fad8fac7d65169275698e3c1a1c60ca0f1105f4bb54137b76b82ae78faf3`,
  exactly matching the committed and locally exported artifacts.


## T67 — 1.3.0 release candidate

Status: complete
Approved: 2026-09-12 (owner: "ok, do it.")
Completed: 2026-09-12

### Scope and expected files

Publish the completed T66 picker work as the additive prerelease
`@language-lit/material3-expressive@1.3.0-rc.1` under npm's `next` tag. Keep
`latest` at `1.2.2`. Record the release version in the package and lockfile,
release gate, notes, readiness audit, and this task; create and push the
matching `v1.3.0-rc.1` tag only after registry installation verifies the exact
published artifact. The picker inventory remains experimental, so this is a
test channel rather than a stable-support promotion.

### Acceptance checks

1. `npm run verify` and `npm run audit:rendering` pass at `1.3.0-rc.1`.
2. `npm publish --tag next` creates exactly `1.3.0-rc.1` without moving
   `latest`.
3. A clean installation from npm imports the picker exports and passes a
   minimal rendered-picker check.
4. The pushed `v1.3.0-rc.1` tag points at the published commit.

### Verification record

- `npm run verify` passed all 14 gates at `1.3.0-rc.1`: 241 test files / 1,735
  tests, release audit, bundle budgets, and packed Vite/Next consumers.
- `npm run audit:rendering` passed against the production build.
- npm published `@language-lit/material3-expressive@1.3.0-rc.1` under `next`.
  Registry metadata confirms `next` resolves to this candidate while `latest`
  remains `1.2.2`.
- A clean registry installation imported `DatePicker`, `DateRangePicker`,
  `TimePicker`, and `DateTimePicker` successfully.
- Annotated tag `v1.3.0-rc.1` points at published commit `319e9cd` and is
  pushed to `origin`.

## T66 — Date/time picker families and public A2UI catalog hosting

Status: complete
Completed: 2026-09-12
Approved: 2026-09-12 (owner requested implementation of the prepared upstream
scopes and explicitly authorized edits to this peer repository, with concurrent
work preserved through an isolated checkout.)

### Scope and expected files

Implement the general-purpose Material date and time picker families, including
single/range date selection, docked/modal and text entry, time dial/input modes,
and a date-time composition. Use public typed APIs, ISO civil values, locale-aware
presentation, bounds, validation, keyboard/focus behavior, and sourced tokens.
Freeze primary-source coverage and record web adaptations in a new ADR and the
component conformance records. Update the component inventory, token registry,
public root, documentation, examples, and tests. Preserve the four public entry
points and zero runtime dependencies.

Publish the A2UI package's generated catalog JSON in the documentation site's
static output at `/a2ui/catalogs/material3/catalog.json`, with reproducible
provenance and byte-integrity verification. This task prepares release/deployment;
registry publication and production deployment require their normal final steps.

Expected files: new picker component directories, supporting internal modules,
token registry/domain files, `src/index.ts`, component tests and examples,
`docs/components/`, inventory/roadmap/provenance/ADR records, site public catalog
artifact and generation/verification scripts, and build verification wiring.

### Acceptance checks

1. Calendar single/range, input, dial, date-only/time-only/combined modes support
   controlled and uncontrolled state, bounds, accessible names, forms, and ISO
   civil values without accidental time-zone conversion.
2. Interaction, keyboard, focus, accessibility, SSR/hydration and theme tests pass;
   light/dark, RTL, density and reduced-motion browser checks cover the new UI.
3. Source ledgers classify the family variants and web adaptations honestly;
   conformance is claimed only after the required evidence passes.
4. `npm run verify`, playground production build/rendering audit, and site build
   pass; the static catalog has the exact bytes of the renderer artifact and no
   new runtime dependency or package export is introduced.
5. Integrate against the peer's current head without overwriting concurrent work.

### Verification evidence

- `DatePicker`/`DateRangePicker`, `TimePicker`, and their public
  `DateTimePicker` composition now cover calendar/range, localized date input,
  time dial/input, docked/modal, controlled/uncontrolled, native form/reset,
  external-form, bounds, SSR/hydration, keyboard, focus, theme, forced-color,
  and reduced-motion paths. Civil values remain strict `YYYY-MM-DD`, `HH:mm`,
  and `YYYY-MM-DDTHH:mm` strings with no implicit time-zone conversion.
- Executable source ledgers pin AndroidX date revision
  `e8cac06846dd0164454bd44b77ed1c4e95ec7591` and its 92 behavior / 27
  screenshot cases, AndroidX time revision
  `8a0ee86845b2fb7c56fc5786971ecb687ad85527` and its 37 behavior / 8
  screenshot cases, and the CLDR 48 first-weekday fallback. Generated-role
  partitions freeze all 45 date-picker, 12 date-input, 53 time-picker, and 36
  time-input declarations. The three picker inventory entries remain
  experimental pending final promotion review.
- Final `npm run verify` passed all 14 gates: 241 test files / 1,735 tests,
  package and playground builds, 44 inventory entries, 47 stylesheets, 1,893
  generated custom properties, packed Vite/Next consumers, release checks, and
  site checks. The production Chromium rendering audit also passed after the
  picker paint and geometry changes.
- Real-browser review covered 390px and 320px light/dark picker layouts, modal
  and docked containment, 48px ordinary and non-overlapping 40px compact date
  targets, disabled bounds, RTL date-key movement, time input geometry, and
  modal focus. Range selection traversed September through November in the
  recentering vertical month window with one roving tab stop and valid start/end
  form data; its centered 40px band extends beneath endpoint circles to their
  logical centers. A required modal date-time flow selected a date and 09:30,
  then submitted `appointment=2026-09-12T09:30` through native validity.
- Final measured artifacts are 590,642 bytes imported JavaScript (107,133
  gzip), 124,267 declaration bytes (28,790 gzip), 501,362 full CSS bytes
  (55,061 gzip), 140,442 token CSS bytes (12,582 gzip), and a 557,983-byte
  packed package. ADR 0044 rebases only the breached JavaScript, token CSS, and
  packed-package budgets with their existing proportional headroom; declaration
  and full-CSS ceilings remain unchanged.
- The documentation-site production build and byte-level HTTP check passed: the
  hosted catalog at `/a2ui/catalogs/material3/catalog.json` exactly matches the
  generated renderer artifact.
- Conflict-safe integration proceeded through commits `f72bb92`, `9c61c73`,
  and `58039ae`; the final commit was fast-forwarded into the original peer
  checkout without overwriting concurrent work.
- T66 implementation is complete. Picker inventory entries remain experimental;
  stable conformance promotion requires the separate full visual matrix review.
  Registry publication and production deployment also remain separate,
  explicitly authorized release and deployment steps.

## T65 — MCP Apps companion demonstration and guides

Status: complete
Completed: 2026-09-12
Approved: 2026-09-12 (owner requested MCP Apps, authorized a sibling companion,
and asked Codex to continue the existing implementation)

### Scope

Complete the separately developed MCP Apps companion and add a public
`/mcp-apps/` demonstration and two local guides using its public exports.
The demo uses an in-memory MCP server and a bundled, sandboxed Material app.
Label it "Scripted demo. No LLM or API key required." Keep the core package,
component inventory, and public API unchanged. Publication is a separate step.

### Expected files

- `site/app/mcp-apps/`, `site/ui/mcp-apps/`, `site/content/mcp-apps.ts`.
- `site/scripts/build-mcp-app.mjs`, `site/scripts/audit-mcp-apps.mjs`,
  site package metadata/lockfile, README, and generated-output ignore rules.
- `docs/MCP_APPS_GETTING_STARTED.md`, `docs/MCP_APPS_HOSTING.md`, ADR 0043.
- Guide registry, navigation, search, site routes, SiteBar, docs index and
  guide metadata, llms.txt (llms-full.txt derives from the guide registry).
- `scripts/check-site.mjs` for the companion and MCP SDK site dependencies.
- Scope the existing AG-UI browser audit navigation assertion to its own
  route now that multiple companion sections have an Interactive demo link.
- Companion source corrections, tests, playground, docs and build scripts
  remain in its own repository and are recorded by its T01.

### Acceptance checks

- Companion aggregate verification, production playground build and browser
  checks pass; packed package consumes only its declared public peers.
- Site typecheck, `npm run check:site`, `npm run verify`, and
  `npm run site:build` pass.
- Production browser audit: handshake, tool input/result, app-to-server tool
  calls, model-context updates, chat messages, theme changes, display modes,
  reset/replay, keyboard controls, and error handling. Desktop/mobile and
  light/dark layouts have no horizontal overflow or unexpected browser errors.
- Scripted interactions work offline after loading; no backend, credential,
  model, external, or mutating requests. Guide links, canonicals, metadata,
  search, sitemap, and machine-readable listings include the new pages.

### Verification evidence

- Companion T01 completed in its own repository. Its aggregate checks passed
  at 6 files / 42 tests; production playground and real-browser checks passed.
  Direct resource CSP now precedes app content, and a browser policy-violation
  event proves undeclared connections are blocked. The playground builds a
  self-contained app and has a usable narrow-screen layout.
- Added the `/mcp-apps/` route, two guides, navigation/search/docs-index entries,
  companion metadata, sitemap and machine-readable discovery. The preview is
  explicitly unpublished and the core inventory/API remain unchanged.
- The site consumes a generated 13-file companion tarball under `site/vendor/`.
  Its final lockfile integrity matches the packed artifact. React and the MCP
  peers are shared by the companion; the standalone app explicitly aliases
  React to the site's instance because the linked core otherwise resolved the
  root repository's separate development copy. The browser audit caught and
  verified this fix.
- `npm --prefix site run typecheck` and `npm run check:site` passed.
  `npm run verify` passed all 14 gates and 1,632 tests. `npm run site:build`
  exported 68 routes. The initial sandboxed attempts could not access npm's
  cache or the existing Google Fonts build fetch; authorized reruns passed.
- The final production MCP Apps audit passed handshake, opaque-origin isolation,
  tool results, refresh, model-context/chat/link callbacks, state-preserving
  display modes, reset/replay, failed tool results, keyboard actions, reduced
  motion, guide canonicals/links/metadata, and 320–1440px light/dark layouts.
  All scripted interactions ran offline, with no external/mutating requests
  or unexpected browser errors. Desktop/mobile screenshots were reviewed.
- Existing A2UI and AG-UI production audits also passed after installing the
  MCP SDK. The AG-UI drawer check now identifies its own route instead of an
  ambiguous Interactive demo label shared by all three companion sections.
- Package installation reports existing Next.js/transitive advisories and an
  esbuild advisory affecting its Windows development server (not used by this
  build-only integration). Dependency-wide remediation is outside T65; the
  production output is static. No MCP SDK advisory was reported.
- No core source, public export, peer, component inventory or token changed.
  No commit, publication or deployment was performed.

---

## T64 — Site consumes the published A2UI companion

Status: complete
Approved: 2026-09-11 (owner: "Let's publish then? Guide me.")
Completed: 2026-09-12

### Scope

Replace the packed-tarball interim recorded in T63 with the companion's
registry release. Pin `@language-lit/material3-expressive-a2ui` 0.1.0 from
npm in `site/package.json`, refresh the lockfile so it resolves to the
registry with an integrity hash, and update the site README and ADR 0042 to
describe the switch. No page, guide, or core change.

### Expected files

- `site/package.json` and `site/package-lock.json`.
- `site/README.md` and `docs/adr/0042-published-a2ui-companion-demo.md`.

### Acceptance checks

- The lockfile entry for the companion resolves to the npm registry, and the
  site installs it with no nested copy of React or the core.
- Site typecheck, `npm run check:site`, `npm run verify`, and
  `npm run site:build` pass, and the production audit passes against the
  export.

### Completion evidence

- The owner published `@language-lit/material3-expressive-a2ui@0.1.0` from
  their own terminal on 2026-09-12. The companion's task T02 records the
  registry, tarball, consumer, tag, and release checks.
- `site/package.json` pins `0.1.0`. A plain `npm install` after editing
  the version kept the lockfile's old `file:` resolution because the
  installed copy already matched, so the package was uninstalled and
  reinstalled with `--save-exact`; the lockfile now resolves to the registry
  tarball with its integrity hash. The companion installs with no nested
  dependencies, and React, ReactDOM, `@a2ui/web_core` 0.10.7, and the core
  resolve once at the top level.
- `site/README.md` and ADR 0042 now describe the tarball as the pre-release
  interim.
- `npm --prefix site run typecheck` and `npm run check:site` passed.
  `npm run verify` passed all 14 gates (225 test files, 1632 tests).
  `npm run site:build` exported 65 routes including `/a2ui/` and both
  guides. `npm --prefix site run test:a2ui` passed against the export with
  Chromium.
- No core public API, component, inventory, or library dependency changed.

---

## T63 — Public A2UI demo page and guides

Status: complete
Approved: 2026-09-11 (owner decided to add Google A2UI support and asked for the sibling package and site documentation)
Completed: 2026-09-11

### Scope

Add `/a2ui/` to the static documentation site: a hero that states the
positioning ("a React renderer for Google's A2UI protocol that maps every
basic-catalog component to Material 3 Expressive"), package and release
links, a scripted interactive demo, an architecture walkthrough, the
supported-component table, compatibility and limits, installation with a
code sample, and guide cards. Consume the separately built
`@language-lit/material3-expressive-a2ui` companion and Google's
`@a2ui/web_core` runtime. Label the simulation clearly. Use existing site
components, theme tokens, navigation, and accessibility conventions, with no
em dashes in page or guide copy.

Add two local A2UI guides through the existing Markdown pipeline and group
them in navigation, the docs index, search, sitemap, llms.txt, and
llms-full.txt.

### Expected files

- New `site/app/a2ui/` page and styles, `site/ui/a2ui/` demo modules,
  `site/content/a2ui.ts`, and `site/scripts/audit-a2ui.mjs`.
- `docs/A2UI_GETTING_STARTED.md` and `docs/A2UI_COMPONENTS.md`.
- Site dependencies and lockfile, docs registry, navigation, search, route
  discovery, site bar, docs index, and guide metadata.
- `scripts/check-site.mjs` to recognize the companion's public entries and
  the two new site dependencies.
- ADR 0042 for the companion-library exception to ADR 0028.
- No core public API, component inventory, or library dependency change.

### Acceptance checks

- Site TypeScript check, `npm run check:site`, `npm run verify`, and
  `npm run site:build` pass.
- All four scenarios work offline with no backend, credentials, or LLM:
  streaming placeholders, bindings and formatting functions, path updates,
  validation gating a button, actions with resolved context, tabs, a modal,
  a template list, a second surface, and its deletion. Stop and reset work,
  and a replay after reset starts from the scripted data.
- Desktop/mobile light/dark production rendering, keyboard controls, no
  horizontal overflow, no browser errors, no external or mutating requests.
- Guides render with working internal links, canonical URLs, companion
  metadata, and no em dashes.

### Completion evidence

- Added the static `/a2ui/` route with hero positioning, npm/GitHub/release
  and specification links, the four-scenario demo, a four-step architecture
  walkthrough, an 18-row component table, a versions table with known
  limits, install command, stylesheet order, a hook-and-surface code sample,
  a note for hosts already on Google's `@a2ui/react` surface, and guide
  cards. Demo label: "Scripted demo. No LLM or API key required."
- The demo plays site-authored A2UI v0.9.1 message streams one step at a
  time into the published `useA2ui` hook and `A2uiSurface`. It lists every
  action a surface dispatches with its resolved context and shows the JSON
  lines streamed so far. The only image is an inline SVG.
- Installed `@a2ui/web_core` 0.10.7 and the companion from a packed
  tarball of the sibling repository, because the companion is not yet on
  npm. The dependency line switches to the published `0.1.0` in the task
  that publishes it; the site checks recognize the package by name.
- Added the "A2UI" navigation group, docs-index section, search entry,
  route/sitemap entry, llms.txt lines, site-bar link, and section-aware
  guide eyebrow and structured-data package name. ADR 0042 and the site
  import and dependency checks record the approved integration.
- The demo's browser audit found a companion defect: `@a2ui/web_core`
  keeps `updateDataModel` values by reference and writes user input into
  them, so replaying a form after a reset showed the previously typed name.
  The companion's `processMessages` now copies its input, with a regression
  test; its verification passed at 79 tests. The site consumes the rebuilt
  tarball.
- `npm run verify` passed all 14 gates. `npm --prefix site run typecheck`,
  `npm run check:site`, and `npm run site:build` passed; the export includes
  `/a2ui/index.html` and both guide routes.
- `M3E_CHROMIUM_PATH=... npm --prefix site run test:a2ui` passed on
  production assets with the browser offline: placeholder before content,
  bound and formatted values, the path update, agent attribution, the
  message viewer, stop and reset, validation messages and button gating,
  exclusive chips, the dispatched action's context, replay from scripted
  data after reset, keyboard tabs, the modal and its action, Escape, live
  metric updates, template rows, a second surface and its deletion, and a
  clean stage after switching scenarios mid-stream. Layout checks covered
  320 through 1440px in light and dark modes with no horizontal overflow.
  Both guides passed canonical, link, metadata, and copy checks. No browser
  errors, external requests, or mutating requests occurred.
- Visual review covered the hero, demo, walkthrough, component table,
  compatibility, and install sections on desktop in dark mode, and the
  audit's light and dark screenshots of each scenario at 1440, 390, and 320px.
- No core public API, component implementation, inventory, or library
  dependency changed. No deployment or publication was performed.

---

## T62 — Public AG-UI demo page

Status: complete
Approved: 2026-09-10 (owner approved the proposed scope and requested plain copy and existing M3E patterns)
Refinement requested: 2026-09-10 (owner requested richer scripted UI, removal of em dashes, and local AG-UI documentation)
Completed: 2026-09-10

### Scope

Add `/ag-ui/` to the static documentation site with a concise hero, release
links, native installation example, and six interactive scripted scenarios:
streaming and reasoning, tool calls, weather UI, project planning, approval,
and failed runs.
Consume the published AG-UI package. Label the simulation clearly and
describe CopilotKit support as 1.71.x v1 only. Use existing site components,
theme tokens, navigation, and accessibility conventions.

The refinement adds an interactive forecast, a project checklist with shared
state and progress, and an invitation preview before approval. Add three local
AG-UI guides through the existing Markdown documentation pipeline and group
them in navigation. Replace the original demo label with two plain sentences.

### Expected files

- New `site/app/ag-ui/` page, styles, and `site/ui/ag-ui/` demo modules.
- Site dependencies and lockfile, navigation, search, and route discovery.
- `scripts/check-site.mjs` to recognize the companion package's public entries.
- Site browser acceptance checks and supporting documentation.
- ADR 0041 for the companion-library exception to ADR 0028.
- No core public API, component inventory, or library dependency change.
- Refinement: `docs/AG_UI_*.md`, guide grouping and metadata, updated renderers,
  scenario events, scoped styles, and the production browser audit.

### Acceptance checks

- Site TypeScript check, `npm run check:site`, `npm run verify`, and
  `npm run site:build` pass.
- All six scenarios work with no backend, credentials, or LLM requests, including
  partial tool arguments, approval/resume, failure, stop, and replay.
- Desktop/mobile light/dark production rendering, keyboard controls, focus,
  reduced motion, no horizontal overflow, and no browser errors.
- `npm run build && npm run playground:build` and `audit:rendering` pass.
- Copy names the published package and supported adapter version accurately.
- Forecast unit/day controls and project checklist/progress work by keyboard.
  Local AG-UI guides render with working internal links, search, and sitemap
  entries. Published API types remain the basis for all documentation examples.

### Initial completion evidence

- Added the static `/ag-ui/` route with package/release links, native install
  command, stylesheet order, and CopilotKit 1.71.x v1-only guidance. Copy uses
  direct descriptions; the requested scripted-demo label is retained verbatim.
- Installed the published companion with AG-UI 0.0.59, the SDK version used by
  that release. RxJS matches the SDK's 7.8.1 dependency. The companion remains
  a site dependency and the core package contract is unchanged.
- Five independently selectable scenarios use the SDK's event pipeline and
  published AgentProvider, MessageThread, and RunStatus. The weather card uses
  the public tool-renderer API. No package implementation was copied.
- Added desktop/mobile navigation, search, canonical/social metadata, sitemap,
  and llms.txt discovery. ADR 0041 and the site dependency/import checks record
  the approved companion integration.
- `npm run verify` passed all 14 gates, including 225 test files / 1,632 tests,
  package and playground builds, and packed Next.js/Vite consumer fixtures.
  `npm --prefix site run typecheck`, `npm run check:site`, and
  `npm run site:build` passed; the export includes `/ag-ui/index.html`.
- `M3E_CHROMIUM_PATH=... npm --prefix site run test:ag-ui` passed on production
  assets. Every scenario ran with the browser offline, including partial tool
  arguments, progressive weather rendering, approval and cancellation through
  SDK resume, deliberate failure and replay, stop, and switching mid-run.
- Browser checks passed at 320, 390, 768, 1024, and 1440px in light and dark
  modes with no horizontal overflow. Visual review covered desktop/mobile
  light/dark screenshots. Keyboard play, approval focus restoration, reset
  focus, reduced motion, mobile navigation, canonical URL, sitemap, and llms.txt
  passed. No browser errors, external requests, or mutating requests occurred;
  Next.js made only local GET/HEAD asset and link requests.
- The component `audit:rendering` passed against the production playground.
  No core component geometry, token, inventory, or public API changed.
- The site README documents the repeatable AG-UI browser audit, which saves
  screenshots in a temporary directory. No deployment or publication was run.

### Refinement completion evidence

- The forecast now has Celsius/Fahrenheit controls, a three-day tab selector,
  and high/low/rain details. The day selector mounts with the complete argument
  list so its indicator measures the final tab widths.
- Added a sixth scenario with a project plan, keyboard-operable checkboxes,
  progress, and a schedule. All views read the same local AG-UI state. Resetting
  the demo restores the scripted initial state.
- Approval now includes an invitation preview. Its details arrive through tool
  arguments, and SDK resume updates the preview after approval or cancellation.
- Rich tool cards grow with their content to keep controls visible on mobile.
  All new UI uses public Material components and tokens. Regenerated the three
  icon-font subsets with `generate:site-symbols` for the sun and calendar icons.
- Replaced the original demo label with “Scripted demo. No LLM or API key
  required.” The AG-UI page and new guides contain no em dashes.
- Added getting-started, component/tool-renderer, and CopilotKit guides at
  `/docs/ag-ui-getting-started/`, `/docs/ag-ui-components/`, and
  `/docs/ag-ui-copilotkit/`. They use the existing Markdown pipeline and appear
  in a dedicated navigation section, the docs index, search, sitemap, llms.txt,
  and llms-full.txt. Article metadata identifies the companion package.
- `npm run verify` passed all 14 gates and 1,632 tests. Site typecheck,
  production build, `check:site`, and the component rendering audit passed.
- The extended production AG-UI audit passed all six scenarios offline,
  including unit conversion, keyboard day selection, checklist state across
  tabs, progress values, reset, and both approval decisions. Layout checks
  cover 320 through 1440px in light/dark modes and detect tabs clipped by cards.
- All three guide routes, their internal document links, canonical URLs, and
  companion metadata passed browser checks. Visual review covered the larger
  cards and guides on desktop/mobile in light/dark modes. No unexpected browser
  errors or external/mutating requests occurred. No deployment was performed.

---

## T31 — Expressive redesign of the documentation site's marketing surfaces

Status: complete
Approved: 2026-07-22
Completed: 2026-07-22

### Scope

The site renders the library correctly but does not look like the design system
it documents. Three defects are measurable rather than matters of taste:

1. `next/font/google` fetches Roboto Flex with only the `wght` axis. A browser
   probe measured `"wdth" 25`, `"wdth" 100`, and `"wdth" 151` rendering at an
   identical 652.81px, so the `wdth`, `GRAD`, and `opsz` values the typescale
   tokens emit are inert. The library ships expressive type machinery and the
   site discards it.
2. Every homepage section is painted `surface` or `surface-container-low`,
   which differ by roughly two percent lightness. Four sections read as one
   flat slab, and no expressive color role (`primary-container`,
   `tertiary-container`, inverse) appears anywhere.
3. The site has no imagery. Its one graphic device, the tonal ramp, is a
   40px-tall swatch table that reads as data rather than as an image, and the
   components index is 32 identically shaped grey cards.

This task addresses the home page and the components index, plus the shared
chrome both draw from. Guide pages keep their current prose treatment: they
are readable, and styling them harder would trade that away for decoration.

- Load Roboto Flex with its `wdth` axis so the typescale's existing axis tokens
  resolve against a font that has it. `opsz` and `GRAD` stay unrequested: the
  latin subset measures 34kB at weight only, 60kB with `wdth`, 196kB once
  `opsz` joins it, and 241kB with `GRAD` too — and `GRAD` cannot render
  anything, because every role in the scale sets it to 0. Only the 25kB that
  buys the width axis is worth spending on a site that advertises a 50kB
  bundle.
- Give site chrome a display voice by overriding the public
  `--m3e-sys-typescale-*` custom properties on site classes only. Nothing under
  a demo or showcase stage is retuned: a demo must keep rendering the library's
  documented defaults.
- Add `site/theme/shapes.ts`, a dependency-free generator producing SVG path
  data for the Material 3 Expressive shape vocabulary, and `site/ui/ShapeField.tsx`,
  which composes those shapes filled from the live tonal palette. This becomes
  the site's imagery: it is generated from the current source color, so it
  recomposes with the theme and ships no static asset.
- Rebalance the home page onto expressive color fields and a varied shape
  scale, and rebuild the components index so each card carries color and shape
  rather than repeating one grey rectangle.
- Keep the precise tonal-ramp readout, relocated to the theming section where
  palette generation is the subject.

The shape compositions are site brand, not a component claim. They stay out of
the component catalogue and out of the inventory, so the site continues to
advertise exactly the conformant surface.

### Expected files

- Modified: `site/app/layout.tsx`, `site/app/page.tsx`, `site/app/globals.css`,
  `site/app/components/page.tsx`, `site/ui/SiteBar.tsx`.
- Added: `site/theme/shapes.ts`, `site/ui/ShapeField.tsx`.
- No file under `src/`, `tests/`, or `playground/` changes. This task alters no
  published surface.

`site/ui/Ramp.tsx` and `site/ui/ThemeShowcase.tsx` were expected to change and
did not. Relocating the tonal readout turned out to be a composition change on
the page that hosts it, not a change to either component, so both were left
alone.

`site/ui/SiteBar.tsx` was not expected and did change; see the app-bar note
under completion evidence.

### Acceptance checks

- A browser probe reports the `wdth` axis moving: `"wdth" 25` and `"wdth" 151`
  must render at measurably different widths.
- Rendered demos are unaffected — computed `font-variation-settings` inside a
  `.demo__stage` and `.showcase__stage` still read `"wdth" 100`, and the type
  overrides do not leak past site chrome.
- `npm run check:site` passes, including the icon-subset equality gate.
- `npm run site:build` completes and the static export renders.
- Light and dark mode both hold, and every non-default source color in
  `presetSources` produces a legible page.
- No public export, prop type, or token value changes.

### Completion evidence

- The width axis is live. The same browser probe that measured `wdth` 25 / 100
  / 151 at an identical 652.81px before now measures 580 / 652.81 / 751.72 on
  the production build, and the generated `@font-face` carries
  `font-stretch: 25% 151%`, so the chrome's 118–134 working range is not
  clamped.
- The retune does not leak. Computed `font-variation-settings` reads `wdth`
  132 on `.hero__title`, 128 on `.section__title`, and 130 on
  `.page-head__title`, while a `Text` inside `.showcase__stage` and one inside
  `.demo__stage` both still read `wdth` 100 / `wght` 500 — the library's
  documented defaults. A demo renders what the package ships.
- Font cost was measured rather than assumed, and the axis list narrowed to
  `wdth` alone as a result: 34kB weight-only, 60kB with `wdth`, 196kB with
  `opsz`, 241kB with `GRAD`. The shipped latin subset is 59,696 bytes. `GRAD`
  was dropped because every role sets it to 0 and it therefore cannot render
  anything at any size.
- `site/theme/shapes.ts` generates nineteen shapes from three primitives — a
  rounded polygon, an arc-lobed disc, and a per-corner rounded rectangle. Both
  the lobe radius and the polygon fit are solved rather than eyeballed, so a
  shape fills its box at any lobe depth. Verified against a rendered contact
  sheet; a first pass using quadratic lobes drew clovers as thin spikes and was
  replaced with circular arcs and the large-arc flag.
- Artwork tones are per color mode. Fixed tones left the `primary-20` anchor
  invisible on a dark surface, so each placement now carries a light and a dark
  stop, both drawn from the standard tone ladder.
- Checked at 1440px and at 390px, in light and dark, and against the Viridian
  and Crimson source colors. The composition and every claim card recolor with
  the theme.
- The two places this design dims text over a validated role pair — the claim
  card bodies and the inverted band's lede — were measured rather than assumed.
  Compositing each color over its real backdrop gives 5.22, 5.14, 9.06, 8.39,
  and 8.88 in light and 5.82, 5.81, 6.95, 6.21, and 10.91 in dark. The lowest
  is 5.14 against a 4.5 floor for text at this size, so the dimming does not
  spend the contrast the library guarantees.
- The app bar was fixed beyond the planned scope. `SiteBar.tsx` set
  `display: contents` as an inline style on the group holding the Components
  and Guides links, which outranked the media query meant to hide it below
  60rem; those links overlapped the wordmark and pushed `documentScrollWidth`
  to 423px inside a 390px viewport. The declaration moved to the stylesheet and
  the wordmark now truncates rather than running under the controls; scroll
  width equals the viewport at 320, 390, and 480px. The defect predates this
  task — `git show HEAD:site/ui/SiteBar.tsx` carries the inline style — but it
  sits in chrome this task restyles, so it was repaired here.
- `npm run verify` passes in full: 13 gates, including `check:site` at 32
  conformant components and 31 demos with the export map respected.
  `npm run site:build` generates all 44 routes.


---

## T32 — Machine-readable discovery for the documentation site

Status: complete
Approved: 2026-07-22 (owner request: assistant crawlers could not reach the site)

### Scope

The reported symptom was that an assistant crawler could not read the site.
The site itself answers: every crawler user agent tested — `GPTBot`,
`OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Googlebot` — receives 200 and
the full prerendered HTML, because the export is static and carries its prose
in the markup. There is no user-agent block and no JavaScript gate to remove.

What the site had none of was the layer a crawler reads *first*. Four defects,
each measurable:

1. `/robots.txt` and `/sitemap.xml` both 404. The export has no `robots.ts` or
   `sitemap.ts`, so both requests fall through to the 404 page — which answers
   with `Content-Type: text/html` and a body carrying
   `<meta name="robots" content="noindex">`. A fetcher's first request returns
   an error document where a policy should be, and nothing points at the other
   forty routes.
2. No `llms.txt`. The site's navigation is a client component, so the route
   list is reachable only after several kilobytes of drawer and theme-panel
   markup.
3. Twenty-one navigation headings preceded the `<h1>` on every docs route —
   nine `h2` from `Sidebar`, nine `h3` from `MobileNav`, three `h3` from the
   theme panel. A reader building an outline from headings met
   "Guides, Overview, Foundations…" twice before it met the page's subject.
4. No canonical URLs, no structured data, and no Open Graph image.

This task adds the discovery layer and repairs the outline. No page's prose,
layout, or color changes, and the published package is untouched.

### Expected files

- Added: `site/content/site.ts`, `site/app/robots.ts`, `site/app/sitemap.ts`,
  `site/app/llms.txt/route.ts`, `site/app/llms-full.txt/route.ts`,
  `site/app/opengraph-image.tsx`, `site/ui/StructuredData.tsx`.
- Modified: `site/app/layout.tsx`, `site/app/page.tsx`,
  `site/app/components/page.tsx`, `site/app/components/[component]/page.tsx`,
  `site/app/docs/page.tsx`, `site/app/docs/[slug]/page.tsx`,
  `site/ui/Sidebar.tsx`, `site/ui/MobileNav.tsx`, `site/ui/ThemeControls.tsx`,
  `vercel.json`.
- No file under `src/`, `tests/`, or `playground/` changes.

The route enumeration lives in `site/content/site.ts` and reads the inventory
and the guide list, so the sitemap and `llms.txt` cannot drift from the routes
the export actually produces.

### Acceptance checks

- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt` each return 200
  with a correct content type.
- The sitemap lists every route the export emits except the two error pages.
- Every page's first heading is its own `<h1>`.
- Every route emits a canonical URL matching its trailing-slash path.
- All JSON-LD parses and is typed.
- `npm run verify` passes.

### Completion evidence

- All four discovery files serve from the built export: `robots.txt` 447B
  `text/plain`, `sitemap.xml` 5520B `application/xml`, `llms.txt` 7607B and
  `llms-full.txt` 127574B both `text/plain`.
- The sitemap carries 41 `<loc>` entries. The export emits 43 `index.html`
  files; the two absent from the sitemap are `/_not-found/` and `/404/`.
- Heading outlines start at `h1` on every route checked — `/`, `/components/`,
  `/components/Button/`, `/docs/theming/`. The nav group labels became `p`
  elements with the name carried on the list via `aria-label`, and the three
  theme-panel rows became `role="group"` with `aria-label`, so both keep their
  accessible names without entering the outline.
- Eleven JSON-LD blocks across the four page types parse, typed `WebSite`,
  `SoftwareSourceCode`, `TechArticle`, `ItemList`, and `BreadcrumbList`.
- The Open Graph card renders at 1200x630 and reads its figures from the
  inventory, so "32 components · 0 dependencies" is generated rather than
  typed. Next emits it without a file extension, which static hosting serves
  with an empty content type; `vercel.json` sets `image/png` for that path.
- `npm run verify` passes in full: 13 gates, `check:site` at 32 conformant
  components and 31 demos with the export map respected.

### Not done

- The reported symptom could not be reproduced from this vantage: every crawler
  user agent already received 200. The robots.txt 404 is the most plausible
  cause and is now fixed, but if an assistant still reports a failure the next
  thing to check is Vercel's firewall and bot-protection settings, which are
  project configuration rather than repository state.


---

## T33 — Modal NavigationDrawer scrim dismissal

Status: complete
Approved: 2026-07-22 (owner report: the modal drawer on
`/components/NavigationDrawer/` cannot be closed once opened)
Completed: 2026-07-22

### Scope

The modal `NavigationDrawer` had exactly one dismissal path — Escape — and
nothing on screen said so. `NavigationDrawer.tsx` wired `showModal()`/`close()`
and a native `close` listener, but no outside-click handling, so a click on the
scrim did nothing, and the component renders no close affordance of its own.
A pointer user who opened it was stuck.

This is a defect against two records that already specified the behavior, not a
new feature:

1. `docs/components/NavigationDrawer.md` documents the modal variant's contract
   as "`showModal()`/`close()`, Escape/outside-click dismissal". The
   outside-click half never existed.
2. The pinned source's scrim is itself clickable whenever the drawer is open —
   `Scrim(onClick = if (drawerState.isOpen) onDismissRequest else null)` in
   `ModalNavigationDrawer` — so the omission is also a conformance gap.

The repair ports `Dialog`'s existing manual light-dismiss hit test: native
`<dialog>` has no automatic outside-click close at this library's browser floor,
so a click landing on the dialog element itself (never a descendant) with
coordinates outside its own rendered box is a scrim click and calls `close()`.

Dismissal is unconditional. `Dialog` gates the equivalent behind
`dismissOnOutsideClick`/`dismissOnEscape` because a dialog may pose a forced
choice; a navigation drawer never does, and adding a prop would make a
`NavigationDrawerProps` surface change out of a repair — a minor release and an
ADR for an escape hatch nothing needs. A consumer that must suppress the
dismissal already can: `onClick` runs before the library handler and
`preventDefault()` cancels it, the documented `composeEventHandlers` contract.

Auto-closing on item selection is deliberately not added — the source leaves
that to the caller's own `onClick`, which is free to set `open` to `false`.

### Expected files

- Modified: `src/components/NavigationDrawer/NavigationDrawer.tsx`,
  `tests/components/NavigationDrawer/NavigationDrawer.test.tsx`,
  `tests/components/NavigationDrawer/NavigationDrawer.conformance.md`,
  `docs/adr/0020-web-native-navigation-semantics-and-composed-adaptive-suite.md`,
  `docs/SPEC.md`.
- No CSS, token, example, or site file changes: the scrim already paints, and
  the site renders the library, so the site is repaired by the library fix.
- No export, prop type, or token value changes — `docs/component-inventory.json`
  is unchanged because the public surface is unchanged.

### Acceptance checks

- A click on the scrim closes the modal drawer and reports `onOpenChange(false)`.
- A click inside the sheet — on the dialog's own box and on a descendant item —
  does not close it.
- A consumer `onClick` calling `preventDefault()` suppresses the dismissal.
- The scrim test fails against the unrepaired component, proving it is not
  vacuous.
- `npm run verify` passes.

### Completion evidence

- The scrim test was run against the unrepaired component before the fix
  landed and failed with `expected "vi.fn()" to be called with arguments:
  [ false ] / Number of calls: 0`, then passed after. The two negative tests
  hold in both states by design — they are regression guards, not the proof.
- 35 `NavigationDrawer` tests pass across its five files (32 before, 3 added).
- `npm run verify` passes in full: 13 gates, `check:site` at 32 conformant
  components and 31 demos with the export map respected. The packed tarball is
  306,970 bytes, within budget.
- The built `dist/index.js` carries the hit test, so the site — which consumes
  the package through its `file:..` link — is repaired by the library fix with
  no site-side change.
- The defect predates `1.0.0`: the outside-click claim in
  `docs/components/NavigationDrawer.md` and in ADR 0020 has never matched the
  shipped component. Every published version to date has a modal drawer that
  only Escape can close.

### Not done

- No release. This ships to consumers only once a patch is cut, the same
  separation T29 and T30 used; the version is still `1.0.1`. **Superseded by
  T34**, which cuts that patch.
- The rendering audit was not re-run. It needs a real Chromium and this change
  alters no geometry, elevation, or state layer — only an event handler.


---

## T34 — 1.0.2 patch release

Status: complete
Approved: 2026-07-22 (owner request: publish the fix to npm)
Completed: 2026-07-22 (status flipped under T36; the evidence below already
recorded the publication)

### Scope

Prepare the T33 `NavigationDrawer` repair for the registry.

The audit that motivated the version number: `npm view
@language-lit/material3-expressive versions` reports `1.0.0-next.0` and `1.0.0`
only. `1.0.1` was prepared under T30, recorded "Registry publication: not
performed", and no publish ever followed — but its `v1.0.1` tag *was* pushed to
`origin` at `55619c1`. So the registry is a full patch behind what the
repository believes it shipped, and the T29 `FabMenu` repair has never reached a
consumer either.

Republishing the current tree as `1.0.1` would place content in the registry
that the already-pushed tag does not describe. The release moves to `1.0.2`
instead; `1.0.1` stays a version that never existed on npm, and `1.0.2` carries
both patches. A consumer upgrading from `1.0.0` gets the `FabMenu` elevation
repair as well as the drawer one.

No export, prop, token, or dependency changes.

### Expected files

- Modified: `package.json`, `scripts/check-release.mjs` (its `releaseVersion`
  constant gates the version and must move in step), `docs/RELEASE_NOTES.md`,
  `docs/RELEASE_READINESS.md`, `docs/ACTIVE_TASK.md`, `docs/SPEC.md`.
- No file under `src/`, `tests/`, `playground/`, or `site/` changes. This task
  alters no behavior.

### Acceptance checks

- `npm run verify` passes at `1.0.2`, including `check:release`.
- The readiness report carries the three strings the release gate matches for
  `1.0.2`.
- The release notes state plainly that `1.0.1` was never published and that
  `1.0.2` carries both patches, so the gap in the registry's version sequence
  is explained rather than silent.
- Publication and the `v1.0.2` tag are performed by the owner, not from here.

### Completion evidence

- `npm run verify` passes in full at `1.0.2`: 13 gates, 165 test files, 946
  tests, `check:release` green against the new constant, packed tarball 306,961
  of 342,900 budgeted bytes, `check:site` at 32 conformant components.
- Re-verified after `3190d26`, which changed the `repository.url` field —
  a `package.json` edit lands in the published tarball, so the audit figures
  above are measured against that commit, not the release-prep commit.

- Published 2026-07-22 from commit `3190d26`. `npm view` confirms the registry
  holds `1.0.0-next.0`, `1.0.0`, and `1.0.2`, with `latest` at `1.0.2`. Tagged
  `v1.0.2`. The `FabMenu` repair reached consumers here too, a full patch late.
- The account's 2FA mode is `auth-and-writes`, so the publish went through a
  granular access token with npm's bypass-2FA flag, authorized under the
  package's "Require two-factor authentication or a granular access token with
  bypass 2fa enabled" publishing-access setting.

### Not done

- The rendering audit was not re-run for the release, for the same reason T33
  did not run it: no geometry, elevation, or state layer changed.
- **Follow-up, security:** the publishing token was transmitted in
  conversation, so it must be treated as disclosed and revoked. See the note
  below.


---

## T35 — Repair the documentation site's Vercel deployment

Status: complete
Approved: 2026-07-22 (owner report: production build failing)
Completed: 2026-07-22

### Scope

Every production deployment since `5140acb` has failed schema validation:

```
The `vercel.json` schema validation failed with the following message:
`headers[0]` should NOT have additional property `comment`
```

`5140acb` annotated both `headers` entries with a `comment` field explaining
why each exists. JSON has no comment syntax, and Vercel's schema is closed:
`headers.items` declares `additionalProperties: false` and allows exactly
`source`, `headers`, `has`, and `missing` — checked against the live schema at
`https://openapi.vercel.sh/vercel.json` rather than inferred from the error.

So the site has been undeployable for six commits, spanning the whole T33/T34
release. The published package was never affected — `vercel.json` is not in the
`files` allowlist, and `npm run verify` does not read it, which is why 13 green
gates and a successful publish sat alongside a broken deploy.

The two annotations were the only violation. Rather than lose what they
recorded, their content moves here:

- **`/opengraph-image` → `Content-Type: image/png`.** Next emits the generated
  card as an extensionless file, so static hosting has nothing to infer a type
  from and serves it with none at all. A card served without `image/png` is a
  card the scrapers decline to render. (Already noted in T32's evidence; this
  is the same finding.)
- **`robots.txt`/`llms.txt`/`llms-full.txt`/`sitemap.xml` → one-hour
  `max-age`.** Retrieval agents re-read these on their own schedule; a day of
  staleness is cheaper than making every crawl revalidate four files.

### Expected files

- Modified: `vercel.json`, `docs/ACTIVE_TASK.md`.
- No `src/`, `tests/`, `playground/`, or `site/` change, and no published
  surface change. No `docs/SPEC.md` ledger row, matching T31 and T32: the
  ledger records library scope, and this is deployment configuration.

### Acceptance checks

- `vercel.json` validates against the live Vercel schema — every key present is
  in the allowed set, and both entries carry the required `source`/`headers`.
- The rationale the removed comments carried survives in this record.
- The production deployment succeeds.

### Not done

- Nothing prevents this recurring. Vercel validates `vercel.json` server-side
  at deploy time, so a malformed file passes every local gate and fails only
  after a push. A `check:site` assertion against the published schema would
  catch it locally; that is a real gap, deliberately left for a separate task
  rather than widened into this repair.


---

## T36 — Portaled overlays lose the theme scope

Status: complete
Approved: 2026-07-22 (owner report: menus render light in dark mode)
Completed: 2026-07-22

### Scope

`Menu`, `Select`'s popup listbox, `Tooltip`, and `Snackbar` portal into
`document.body`, which is a sibling of the provider's `.m3e-theme` element
rather than a descendant. Every ingredient of a theme scope reaches a component
by inheritance — the class the generated stylesheet keys its base and alias
declarations on, the `data-m3e-color-mode` attribute its light/dark rules select
through, and the provider's inline differences from the default theme — so a
portaled overlay inherits none of them and resolves against `:root`, which
carries the light scheme unconditionally as the no-JavaScript visual contract.

Measured in the playground with the provider scope resolved dark:
`--m3e-sys-color-surface-container` read `#211f26` on the provider element and
`#f3edf7` on the portaled menu in the same document, painting
`rgb(243, 237, 247)`.

The color-mode symptom is the visible half. The same inline block carries
density, typography, shape, motion, and component-token overrides, so under a
custom theme a portaled overlay rendered the default theme in every domain.
`Menu.theme.test.tsx` asserted a `container-max-width` override on the provider
element and never on the menu meant to obey it, which is why the gap survived a
full conformance pass.

`Tooltip` and `Snackbar` paint `inverseSurface` — `neutral-20` light,
`neutral-90` dark — so a light-looking tooltip on a dark page is correct and the
defect read as intentional. They were rendering the light scheme's inverse: the
right role against the wrong scheme.

The repair carries the scope to the portal root through React context, so the
nearest provider wins and a nested scope travels out with its own overlay. See
ADR 0029 for the alternatives considered, including why the overlays are not
portaled into the provider element instead.

### Expected files

- Modified: `src/theme/contexts.ts`,
  `src/theme/Material3Provider/Material3Provider.tsx`,
  `src/components/Menu/Menu.tsx`, `src/components/Select/Select.tsx`,
  `src/components/Tooltip/Tooltip.tsx`, `src/components/Snackbar/Snackbar.tsx`,
  the four matching `tests/components/*/*.theme.test.tsx`, the four matching
  `*.conformance.md`, `docs/THEMING.md`, `docs/SPEC.md`,
  `docs/ACTIVE_TASK.md`.
- Added: `docs/adr/0029-portal-roots-reconstitute-the-enclosing-theme-scope.md`.
- Also modified: `.claude/skills/run-playground/driver.mjs`, which had no way to
  emulate the OS color preference. Headless Chromium reports `light`, so no
  dark-mode defect was visible to the playground driver at all.
- No CSS, token, example, or site file changes: the generated stylesheet already
  carries every rule this needs, and the site consumes the package.
- No export, prop type, or token value changes — `ThemeScopeContext` and
  `usePortalThemeScope` stay internal, so `docs/component-inventory.json` is
  unchanged.

### Acceptance checks

- With the provider resolved dark, a portaled `Menu`, `Select` listbox,
  `Tooltip`, and `Snackbar` each resolve their container role against the dark
  scheme in a real browser, not just in the DOM contract.
- A custom theme's component-token override reaches the portal root.
- An overlay opened inside a nested provider carries the *nested* scope.
- Without any provider, an overlay emits neither the class nor the mode
  attribute, so a document-level scope still governs.
- The new tests fail against the unrepaired components, proving they are not
  vacuous.
- `npm run verify` passes.

### Completion evidence

- The browser probe that measured the defect now measures the repair, on the
  same page with the OS preference emulated dark: the menu paints
  `rgb(33, 31, 38)` against the provider's `#211f26`, and its label reads
  `rgb(230, 224, 233)` — the dark scheme's `onSurface`. `Select`'s listbox
  matches. `Tooltip` and `Snackbar` paint `rgb(230, 224, 233)` on
  `rgb(50, 47, 53)`, the dark scheme's `inverseSurface`/`inverseOnSurface`
  pair, inverted the correct way for the first time.
- The four theme tests were run against the unrepaired components before the fix
  landed: 6 failed, 15 passed. The four "no provider" cases pass in both states
  by design — they are regression guards against emitting a scope where none was
  asked for, not the proof.
- 146 tests pass across the four components and the theme suite (136 before,
  10 added).
- `npm run verify` passes in full: 13 gates, 165 test files, 956 tests,
  packed tarball 308,547 of 342,900 budgeted bytes, `check:site` at 32
  conformant components.

### Not done

- The rendering audit was not re-run. It needs a real Chromium and this change
  alters no geometry, elevation, or state layer — only which scope a portal root
  resolves its custom properties against. The playground probe above covers the
  color question it would have answered.
- No release. The registry still holds `1.0.2`; publishing this repair is a
  separate task, the same separation T33 and T34 used.


---

## T37 — 1.0.3 patch release

Status: complete
Approved: 2026-07-22 (owner request: publish the T36 repair to npm)
Completed: 2026-07-22

### Scope

Prepare the T36 portal-scope repair for the registry.

The registry holds `1.0.0-next.0`, `1.0.0`, and `1.0.2`, with `latest` at
`1.0.2`. `1.0.3` is an ordinary next patch — no gap to explain this time, unlike
T34's skip over the never-published `1.0.1`.

Every published version to date carries the T36 defect, so this is the first
release in which a portaled `Menu`, `Select` listbox, `Tooltip`, or `Snackbar`
honors color mode, a custom theme, or a nested scope.

No export, prop, token, or dependency changes. `ThemeScopeContext` and
`usePortalThemeScope` are internal.

### Expected files

- Modified: `package.json`, `package-lock.json`, `scripts/check-release.mjs`
  (its `releaseVersion` constant gates the version and must move in step),
  `docs/RELEASE_NOTES.md`, `docs/RELEASE_READINESS.md`, `docs/ACTIVE_TASK.md`,
  `docs/SPEC.md`.
- No file under `src/`, `tests/`, `playground/`, or `site/` changes. This task
  alters no behavior.

### Acceptance checks

- `npm run verify` passes at `1.0.3`, including `check:release`.
- The readiness report carries the three strings the release gate matches for
  `1.0.3`.
- Publication and the `v1.0.3` tag are performed by the owner, not from here.

### Completion evidence

- `npm run verify` passed in full at `1.0.3` before publication: 13 gates, 165
  test files, 956 tests, `check:release` green against the new constant.
- Published by the owner 2026-07-22 from commit `4a19d7d`. `npm view` confirms
  the registry holds `1.0.0-next.0`, `1.0.0`, `1.0.2`, and `1.0.3`, with
  `latest` at `1.0.3`.
- The published artifact was verified rather than assumed: the `1.0.3` tarball
  was re-downloaded from the registry and its `dist/index.js` carries the
  portal-scope code. A release that shipped only the version bump would have
  passed every other check here.
- Tagged `v1.0.3` at `4a19d7d`, the commit the publish was cut from. The
  repository's own history motivates checking this: `v1.0.1` was tagged and
  never published, and `check:release` verifies rollback against tags, so a
  published-but-untagged version is the same class of drift in the other
  direction.

### Not done

- The rendering audit was not re-run, for the same reason T36 did not run it:
  no geometry, elevation, or state layer changed.
- **Security boundary, unlike T34:** the publishing token was again transmitted
  in conversation, and the publish was **not** performed from the assistant
  session — the sandbox declined to run a command carrying the credential, and
  the step was handed back to the owner rather than worked around. The token
  must still be treated as disclosed and revoked, exactly as T34's follow-up
  records.


---

## T38 — Material 3 Expressive Chip family

Status: complete
Approved: 2026-07-23 (owner request: expand the supported catalogue one
component task at a time, with every original-source behavior accounted for)
Completed: 2026-07-23

### Scope

Add one public, discriminated `Chip` component covering all four Material chip
purposes from the pinned AndroidX implementation:

- assist;
- filter;
- input;
- suggestion.

The flat and elevated treatments are supported wherever the pinned source
defines them: assist, filter, and suggestion have both; input is flat only.
Filter and input chips support controlled and uncontrolled selection. All chips
render one native `<button type="button">`, with selectable chips exposing
their state through `aria-pressed`; this translates the source's button and
selection behavior onto native web activation, focus, disabled, form, and
event-cancellation semantics.

This task is source-completeness gated. The conformance record and ADR must
inventory every non-deprecated public composable, defaults object, slot,
state-resolution path, geometry value, shape, color, outline, elevation,
typography role, arrangement rule, and motion used by:

- AndroidX `Chip.kt` at revision
  `225f50d42bf0adeb2abf4b6109befb5ab6ce4efc`;
- `AssistChipTokens.kt`, `FilterChipTokens.kt`, `InputChipTokens.kt`,
  `SuggestionChipTokens.kt`, and the expressive `ChipsTokens.kt` at that same
  revision;
- the pinned AndroidX `ChipTest.kt` and `ChipScreenshotTest.kt`.

Each source item must be marked implemented, adapted to a named native-web
contract, or excluded with a concrete reason. Deprecated binary-compatibility
overloads, Compose `Modifier`/`InteractionSource` plumbing, arbitrary
per-instance token objects, and Compose-only layout machinery are not public
React APIs, but their observable output remains in scope. Generated token names
that the pinned implementation never reads are recorded as unread rather than
registered as fictitious runtime behavior.

The observable contract includes:

- the 32px visual container inside a minimum 48px interaction target;
- label, leading-icon, trailing-icon, and input-avatar slots, with avatar
  precedence and sourced 18px/24px slot geometry;
- slot-aware 8px/4px spacing and logical 4px/8px input-chip edge padding;
- flat outlines, selected outline removal, elevated containers, all enabled,
  disabled, selected, hover, focus, press, and available dragged elevation
  values;
- input-avatar clipping and disabled opacity;
- the expressive unselected, selected, and pressed shape set for filter/input
  chips, including immediate reduced-motion outcomes;
- retained leading/trailing content during selectable-slot exit motion;
- long-label/trailing-slot containment, intrinsic sizing, large-text growth,
  RTL, forced-colors, SSR, and hydration behavior.

No runtime dependency or package export path changes. Publication is a separate
task.

### Expected files

- Added: `src/components/Chip/Chip.tsx`,
  `src/components/Chip/Chip.types.ts`, `src/components/Chip/Chip.css`,
  `src/components/Chip/index.ts`, `src/tokens/defaults/chip.ts`,
  `docs/components/Chip.md`, `playground/examples/Chip.example.tsx`,
  the mirrored `tests/components/Chip/*` suite and conformance record, and a
  Chip API/source-translation ADR.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/ACTIVE_TASK.md`, and the
  relevant token, documentation, playground, site-demo, rendering-audit, and
  bundle-budget registries.
- Generated documentation and site-demo artifacts are regenerated with their
  documented scripts rather than hand-edited.

### Acceptance checks

- The source-completeness ledger accounts for every item named above and is
  enforced by focused token/CSS/type/behavior tests rather than prose alone.
- All four chip purposes, supported treatments, slots, selection modes, and
  state combinations render their sourced output; TypeScript rejects elevated
  input chips and selection props on momentary chips.
- Native click, Enter/Space activation, focus, disabled, cancellation, form
  safety, ref forwarding, controlled/uncontrolled selection, and accessible
  naming/state behavior pass user-event and accessibility tests.
- Light/dark, custom-token scope, RTL, forced-colors, reduced-motion, large
  text, SSR, hydration, long-label, intrinsic-size, and slot-transition cases
  pass.
- Component-token source metadata pins the exact AndroidX revision and access
  date; no raw palette, shape, elevation, or motion value is hidden in
  component CSS when a source or system token exists.
- The public inventory, documentation page, example, named exports, complete
  stylesheet, token-only stylesheet, and built package agree.
- Narrow component, token, CSS, documentation, architecture, type, and
  production-build checks pass while iterating.
- `npm run verify` passes.
- Because this task changes geometry, elevation, and state layers:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes in a real browser, with any allowlist addition carrying a specific
  Material-contract reason.

### Completion evidence

- The executable source ledger accounts for all 19 current public
  composable/default/value-class entries, all 14 deprecated compatibility
  entries, eight pinned implementation anomalies, all 220 generated token
  declarations (118 read, 102 deliberately unread), all 59 pinned `ChipTest`
  cases, and all 34 pinned `ChipScreenshotTest` cases.
- The mirrored Chip suite passes 44 focused tests across behavior,
  accessibility, CSS, types, themes, SSR/hydration, and source completeness.
  The aggregate suite passes 171 files and 1,000 tests.
- `npm run verify` passes all 13 gates: source typecheck, tests, package and
  playground production builds, architecture, docs, browser floor, CSS,
  tokens, release contract, bundle budgets, packed Vite/Next consumer
  fixtures, and site consistency.
- The required real-browser audit passes in Chrome after a production package
  and playground build. T38 strengthened that gate to check Chip's 48px target,
  32px visual minimum, centering, 18px icon and 24px avatar slots, collapsed
  absent slots, and constrained-label/trailing-slot non-overlap in addition to
  the existing shadow-clip and target-size checks. No allowlist was added.
- The documentation site production build passes and statically generates all
  50 routes, including the new Chip contract page and live example. The
  inventory-derived matrix now reports 33 conformant components and the site
  registry 32 demos.
- Existing bundle ceilings remain sufficient; the packed package is 321,754 /
  342,900 bytes and the full stylesheet is 401,858 / 417,600 bytes. No budget
  baseline was loosened.
- Publication is outside T38. The working package remains `1.0.3`; a release
  version and registry action require a separately approved task.


---

## T39 — Material 3 Expressive Slider family

Status: complete
Approved: 2026-07-23 (owner request: continue the deferred catalogue one
component family at a time without omitting any original-source behavior)
Completed: 2026-07-23

### Scope

Add a complete Slider family from the same pinned AndroidX Material 3 revision
used by T38:

- a single-value `Slider`;
- a two-value `RangeSlider`;
- horizontal and current Expressive vertical orientation;
- the source's ordinary and centered track treatments.

The public React API must support controlled and uncontrolled values, continuous
and discrete steps, enabled/disabled state, change-finished notification,
logical direction, custom passive thumb/track/tick/stop-indicator presentation
where it can preserve the native-web contract, and every observable source
geometry/state path. `Slider` maps the source's `VerticalSlider` onto a typed
orientation/direction option rather than adding a third nearly identical React
component. `RangeSlider` remains separate because it owns two independently
focusable slider semantics and a non-crossing ordered value.

Native web semantics win over Compose plumbing. Each semantic thumb is a native
`<input type="range">` so forms, labels, accessible value state, focus,
keyboard operation, disabled state, and browser activation remain platform
owned. The authored track, handle, ticks, stop indicator, focus treatment, and
range geometry are decorative siblings. The range pair must keep both native
inputs independently nameable while preventing values from crossing and
preserving the pinned source's overlapping-thumb selection behavior.

This task is source-completeness gated. Before implementation, an executable
ledger must account for every current and deprecated public composable,
`SliderDefaults` overload/value, `SliderColors`, `SliderPositions`,
`SliderState`, `RangeSliderState`, internal observable resolution path, and
known source anomaly in:

- AndroidX `Slider.kt` at revision
  `225f50d42bf0adeb2abf4b6109befb5ab6ce4efc`;
- generated `SliderTokens.kt` at that revision (51 declarations);
- pinned `SliderTest.kt` (55 tests);
- pinned `SliderScreenshotTest.kt` (50 tests).

Each source item must be marked implemented, adapted to a named native-web
contract, or excluded with a concrete reason. Compose `Modifier`,
`MutableInteractionSource`, draw scopes, state objects, and arbitrary
per-instance color objects are not copied as React mechanisms, but their
observable semantics and output stay in scope. Generated names the pinned
implementation never reads are classified as unread rather than registered as
fictitious behavior.

The observable contract includes value coercion, continuous/discrete snapping,
tap and drag, completion callbacks, zero/constrained dimensions, RTL, vertical
top-to-bottom and bottom-to-top direction, minimum target behavior, active and
inactive track segmentation, range-thumb overlap and collision, centered
tracks, ticks and endpoint stop indicators, handle width changes on focus and
press, disabled resolution, focus rings, custom theme tokens, forced colors,
reduced motion, SSR, hydration, form participation, and ref forwarding.

No runtime dependency or package export path changes. Publication is a separate
task.

### Expected files

- Added: `src/components/Slider/Slider.tsx`,
  `src/components/Slider/RangeSlider.tsx`,
  `src/components/Slider/Slider.types.ts`, `src/components/Slider/Slider.css`,
  `src/components/Slider/index.ts`, `src/tokens/defaults/slider.ts`,
  `docs/components/Slider.md`, `playground/examples/Slider.example.tsx`,
  the mirrored `tests/components/Slider/*` suite and conformance record, and a
  Slider API/source-translation ADR.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/ACTIVE_TASK.md`,
  `docs/TOKEN_PROVENANCE.md`, and the relevant token, documentation,
  playground, site-demo, rendering-audit, release-count, and bundle registries.
- Generated documentation and site-demo artifacts are regenerated through
  their documented scripts rather than hand-edited.

### Acceptance checks

- The executable source ledger freezes every public/deprecated source entry,
  all 51 generated token declarations with their literal read/unread
  classification, all 55 pinned behavior tests, all 50 pinned screenshot
  tests, and every discovered implementation anomaly.
- `Slider` and `RangeSlider` pass controlled/uncontrolled, continuous/stepped,
  coercion, pointer, touch-equivalent, keyboard, completion, disabled, form,
  cancellation, ref, orientation, direction, RTL, overlap, and collision tests.
- Each semantic thumb has a correct native accessible name, min/max/now state,
  independent focus, forced-colors focus indication, and no serious or critical
  automated accessibility violation.
- Sourced handle, track, gap, corner, tick, stop-indicator, state, and centered
  geometry passes CSS/token tests and a real-browser audit; jsdom assertions are
  not treated as evidence for physical layout.
- Light/dark, custom-token scope, reduced motion, SSR/hydration, production
  styles, the public inventory, documentation, example, root exports,
  token-only stylesheet, and packed package agree.
- Narrow component/token/CSS/type/documentation/architecture checks pass while
  iterating, followed by `npm run verify`.
- Because this task changes interactive geometry and state layers:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes without an unexplained allowlist addition.

### Completion evidence

- The public root exports `Slider`, `RangeSlider`, their props/value/state
  types, and no new package subpath. Both semantic controls are native range
  inputs; the package still has zero runtime dependencies and React/React DOM
  remain its only peers.
- `Slider.source.test.ts` freezes the four pinned upstream blobs and line
  counts, all 25 current entries, five deprecated entries, 25 observable
  implementation paths, 13 source anomalies, all 51 generated declarations
  partitioned into 15 read and 36 unread roles, all 55 behavior tests, and all
  50 screenshot cases.
- The focused Slider suite passes 58 tests across behavior, accessibility,
  CSS, theme, SSR/hydration, types, source identity, production styles, and
  conformance. It covers controlled/uncontrolled state, semantic and pointer
  tie differences, continuous/discrete values, source slop consumption,
  sub-slop press coordinates, out-of-bounds and zero-size mapping, scrolling
  cancellation, keyboard/Page asymmetry, forms/reset, disabled state, refs,
  vertical reversal, CSS/HTML RTL, range selection/overlap/collision, dynamic
  semantic bounds, and completion timing.
- Track translation retains source details that are easy to flatten away:
  discrete points project between corner centers; reversed vertical direction
  reverses complete colored segments and gap sides; centered tracks distinguish
  the real thumb's 8px gap from the virtual center's 6px gap; focus grows those
  gaps by 4px without moving anchors; physical CSS masks remove ticks/stops
  from gaps; and logical negative margins keep fixed-size handles/ticks/stops
  centered in RTL.
- The strengthened real-Chromium rendering audit passes without an allowlist
  addition. It measures 48px targets, 16px tracks, horizontal 4×44px and
  vertical 44×4px handles, 8px thumb gaps, 6px centered virtual gaps, RTL
  discrete positions, bottom-to-top active placement, 8→12px focus gaps with
  invariant anchors, 4→2px focused handles, and pixel-level tick suppression
  in centered and constrained layouts.
- The token registry emits 1,641 resolved custom properties, including 26
  Slider properties. Light/dark, nested custom scopes, crossed tick roles,
  disabled compositing, forced colors, reduced motion, and token-only output
  pass their relevant gates.
- Documentation generation reports 34 conformant component pages. The
  production playground builds with continuous, stepped, centered, RTL, range,
  and both vertical-direction examples; the generated site registry reports 33
  demos and the exact export map.
- T39 legitimately exceeded four T27 bundle ceilings. ADR 0031 records the
  measured 352,500-byte JavaScript closure (61,654 gzip), 81,461-byte
  declaration closure (18,976 gzip), 414,869-byte full CSS (45,036 gzip),
  124,371-byte token CSS (10,891 gzip), and 352,618-byte package, then applies
  the established approximately-12% proportional headroom to every artifact.
- `npm run verify` passes all 13 gates: 177 files / 1,058 tests, distributable
  and playground builds, architecture, documentation, browser support, CSS,
  tokens, release contract, bundle budgets, Vite/Next packed consumers, and
  site structure. The task-specific build/playground/Chrome audit also passes.
- Publication remains outside T39. The working package is still `1.0.3`; a
  version and registry action require a separately approved release task.


---

## T40 — Material 3 Expressive List Item family

Status: complete
Approved: 2026-07-24 (owner request: add `ListItem` and
`SegmentedListItem`, with particular care around correct component tokens)

### Scope

Add one public List Item family containing two named exports:

- `ListItem`;
- `SegmentedListItem`.

Both exports use one discriminated interaction model covering passive content,
native button actions, native-radio-backed single selection, and
native-checkbox-backed multiple selection. The native semantic element owns
activation, keyboard behavior, focus, disabled state, form participation,
reset, cancellation, and the forwarded ref. Controlled and uncontrolled
selection are supported where meaningful.

The shared anatomy includes headline, leading, trailing, overline, and
supporting slots; one-, two-, and three-line geometry; short-item centering and
tall-item top alignment; intrinsic and constrained sizing; logical layout and
RTL. `SegmentedListItem` accepts validated `index` and `count` values and
reproduces the first, middle, last, and only-item corner treatment plus the
sourced segmented gap.

This task is source-completeness gated against immutable AndroidX revision
`a90df2fc27e026b9ad2ed569f203a260c1041fab`. The executable ledger covers:

- `ListItem.kt` and `ListItemDefaults.kt`;
- generated `ListTokens.kt` v29.0.0, containing 120 declarations;
- generated `ReorderListTokens.kt` v29.0.0, containing nine declarations;
- `ListItemTest.kt` and `InteractiveListTest.kt`, containing 44 behavior tests;
- `ListItemScreenshotTest.kt` and `InteractiveListScreenshotTest.kt`,
  containing 27 screenshot tests.

Every current/deprecated composable, defaults path, value class, state
resolution, geometry, typography, shape, color, elevation, and motion path must
be implemented, adapted to a named native-web contract, or excluded with a
concrete reason. Only generated roles the pinned implementation observes are
registered. Direct implementation geometry is recorded separately rather than
hidden as unexplained CSS. `ReorderListTokens` remains a distinct source family
for dragged colors and shape, even where values could be flattened.

Long-press is excluded as a public pointer-only React API because the web has no
equivalent native keyboard activation. Native drag events keep the source's
dragged visual state reachable. Arbitrary Compose color/shape/elevation objects,
`Modifier`, `InteractionSource`, measure policies, and semantics DSL are
platform mechanisms rather than React APIs, but their observable output remains
in scope.

No runtime dependency, peer dependency, or package export-path change.
Publication is a separate task.

### Expected files

- Added: `src/components/ListItem/ListItem.tsx`,
  `src/components/ListItem/ListItem.types.ts`,
  `src/components/ListItem/ListItem.css`,
  `src/components/ListItem/index.ts`,
  `src/tokens/defaults/list-item.ts`, `docs/components/ListItem.md`,
  `playground/examples/ListItem.example.tsx`, the mirrored
  `tests/components/ListItem/*` suite and conformance record, and a List Item
  API/source-translation ADR.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/ACTIVE_TASK.md`,
  `docs/TOKEN_PROVENANCE.md`, and the relevant token, documentation,
  playground, site-demo, rendering-audit, release-count, and bundle registries.
- Generated documentation and site-demo artifacts are regenerated through
  their documented scripts rather than hand-edited.

The inventory gains one List Item family/page containing both named exports.

### Acceptance checks

- The executable ledger freezes every pinned upstream file identity,
  declaration, current/deprecated surface, behavior test, screenshot test, and
  discovered implementation anomaly.
- Registered component tokens match sourced reads, including the distinct
  `ReorderListTokens` dragged-state roles. Generated-but-unread names remain
  explicitly classified instead of becoming fictitious runtime behavior.
- Passive, action, radio, and checkbox modes pass native click, Enter/Space,
  focus, disabled, cancellation, form/reset, ref, controlled/uncontrolled, and
  accessible name/state behavior tests.
- Type tests reject invalid interaction/state combinations and invalid
  segmented `index`/`count` combinations.
- Sourced height, padding, alignment, slot spacing, segmented gap, corners,
  elevation, state precedence, typography, and motion pass focused CSS/token
  tests and real-browser measurement.
- Light/dark, scoped token overrides, RTL, large text, forced colors, reduced
  motion, SSR/hydration, production styles, public exports, inventory,
  documentation, examples, complete/token-only stylesheets, and packed
  consumers agree.
- Narrow component/token/CSS/type/documentation/architecture checks pass while
  iterating, followed by `npm run verify`.
- Because this task changes geometry, elevation, and state layers:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes without an unexplained allowlist addition.

### Completion evidence

- `ListItem` and `SegmentedListItem` are public named exports with passive,
  native-button action, native-radio single-selection, and native-checkbox
  multiple-selection branches. Controlled/uncontrolled state, form/reset,
  cancellation, refs, disabled behavior, drag state, SSR, and hydration pass.
- The pinned ledger freezes eight file identities; all 120 `ListTokens` and
  nine `ReorderListTokens` declarations; their 46/74 and 7/2 read/unread
  partitions; 25 current and 13 deprecated source-surface entries; all 44
  behavior and 27 screenshot cases; and four translation-sensitive source
  details.
- The token registry adds 50 resolved List Item properties and emits 1,691
  custom properties overall. Sourced 56/72/88px heights, 16/10/12px padding,
  12px slot spacing, 2px segmented gap, logical corners, content roles,
  disabled opacity, selected colors, distinct Reorder List dragged colors/
  shape, Level 4 dragged shadow, typography, and motion paths are covered.
- The focused List Item suite passes 38 behavior, accessibility, CSS, theme,
  SSR/hydration, and source-ledger tests; compile-only type cases accept all
  valid refs/modes and reject invalid state/interaction/segmented combinations.
  The full suite passes 183 files / 1,096 tests.
- Documentation generation reports 35 conformant component pages; the site
  registry reports 34 demos. Architecture, CSS, token, browser-support,
  release, and site checks pass.
- Bundle checks remain within the existing ADR 0031 ceilings: 369,231-byte
  JavaScript closure (64,462 gzip), 88,240-byte declaration closure (20,150
  gzip), 432,367-byte full CSS (46,838 gzip), 128,129-byte token CSS (11,199
  gzip), and a 366,647-byte packed package.
- `npm run verify` passes all 13 gates, including distributable/playground
  builds and both Vite and Next.js packed consumers.
- The required real-Chromium audit passes after
  `npm run build && npm run playground:build`, measuring List Item line
  minimums, logical padding, slot spacing, full-row native inputs, segmented
  gap/corners, and selected state shape alongside every existing rendering
  probe. No rendering allowlist was changed.
- Publication remains outside T40. The working package stays `1.1.0`; a
  version and registry action require a separately approved release task.


---

## T41 — Material catalog parity roadmap

Status: complete
Approved: 2026-07-24 (owner request: make full primitive-then-composite
Material catalog coverage the official cross-document roadmap)

### Scope

Create a documentation-only, source-dated
[roadmap](MATERIAL_CATALOG_ROADMAP.md) for complete coverage of the official
Material 3 component catalog. The roadmap separates:

- public primitives;
- public composite components;
- tested composition recipes that should not become package exports.

Every family shown on the official Material 3 Components index at the source
snapshot date receives exactly one current disposition: `conformant`,
`partial`, `planned`, or `excluded`. Existing inventory entries remain the only
source of stable support claims; a roadmap row does not advertise an
implementation.

Future component tasks must freeze the relevant first-party surfaces and
classify every documented variant, state, token, behavior, and composition as a
public API, a tested recipe, a native-web adaptation, or an exclusion with a
concrete reason. Composite implementation follows completion of the remaining
primitive tranche. Catalog reconciliation and recipe parity follow composite
implementation.

No runtime, public API, token, generated artifact, dependency, package export,
inventory status, or publication change is in scope.

### Expected files

- Added: `docs/MATERIAL_CATALOG_ROADMAP.md` and a roadmap-governance ADR.
- Modified: `docs/SPEC.md`, `docs/ARCHITECTURE.md`,
  `docs/ACTIVE_TASK.md`, and `docs/README.md`.

### Acceptance checks

- The roadmap names its first-party catalog URL and access date and accounts
  for every top-level family visible in that snapshot exactly once.
- The roadmap defines primitive, composite, recipe, status, sequencing, and
  exclusion rules without weakening the inventory-backed conformance model.
- Project completion requires catalog-family disposition plus variant/recipe
  reconciliation; planned roadmap work is not presented as stable support.
- The specification, architecture, documentation index, active-task record,
  and accepted ADR cross-link the canonical roadmap.
- Local Markdown links resolve and `npm run check:docs`,
  `npm run check:architecture`, and `npm run verify` pass.

### Completion evidence

- The rendered first-party Material 3 Components index was frozen on
  2026-07-24 as 36 sequential family rows: 25 Conformant, 2 Partial, 9 Planned,
  and 0 Excluded. The aggregate `all-buttons` route is explicitly classified
  outside the family count.
- The roadmap separates primitive, composite, mixed, and recipe delivery;
  preserves `component-inventory.json` as the sole stable conformance truth;
  and requires a public API, tested recipe, native-web adaptation, or concrete
  exclusion for every detailed family-ledger entry.
- The official sequence now finishes Badges and Divider, then implements the
  seven wholly planned composite families, closes the partial Lists and
  Toolbars families, and finishes with a refreshed catalog audit. Expanding
  lists are named explicitly in the recipe tranche and completeness contract.
- `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/README.md`, this task record,
  and accepted ADR 0033 link the canonical roadmap. No runtime, token,
  inventory, export, dependency, generated artifact, version, or release claim
  changed.
- `npm run check:docs` and `npm run check:architecture` pass. `npm run verify`
  passes all 13 gates with 183 files / 1,096 tests, 35 conformant inventory
  entries, 1,691 generated token properties, both packed consumer builds, and
  the documentation-site check. The successful aggregate run used an isolated
  temporary npm cache because the user-level cache contains root-owned files.


---

## T42 — Material 3 Divider primitive

Status: complete
Approved: 2026-07-24 (owner request: add the next primitive, then update the
components that rely on a divider to use the real one)

### Scope

Add one public `Divider`, the first of the two families the T41 roadmap leaves
in its primitive tranche, and repair the one existing consumer the new
component makes traceable.

The pinned source is small and fully accountable. `Divider.kt` exports
`HorizontalDivider`, `VerticalDivider`, a deprecated `Divider` alias, and
`DividerDefaults`; generated `DividerTokens.kt` declares exactly two roles and
the implementation reads both. This task is source-completeness gated against
immutable AndroidX revision `a90df2fc27e026b9ad2ed569f203a260c1041fab` — the
same revision T40 pinned, so the four `ListTokens.Divider*Space` roles frozen
there describe one upstream snapshot. The executable ledger covers `Divider.kt`,
`DividerTokens.kt`, `DividerTest.kt` (6 tests), and `DividerScreenshotTest.kt`
(4 tests).

Three translation decisions carry the design, all recorded in ADR 0034:

- Both current composables collapse into one `orientation` prop, the
  one-component-per-axis rule ADR 0031 established for `VerticalSlider`.
- `as` selects `hr`, `div`, or `li`. The set is closed and decided by HTML
  content models: `ul`/`ol` accept only `li` and script-supporting children, so
  an `hr` between list items is invalid, and separating list items is one of the
  divider's two named purposes.
- Semantics are exposed by default and opted out of with `decorative`. Compose
  dividers carry no semantics at all; on the web the accessible default is the
  opposite, and `hr` supplies the role for free.

`thickness` and `color` are adapted to component tokens rather than props, so no
arbitrary value has to be emitted as an inline style. `Dp.Hairline` is excluded:
it exists to paint one physical pixel against density scaling, a CSS pixel is
already density-independent, and the pinned hairline test asserts the modern
composables lay out at zero height. Indentation stays composition, matching the
pinned indent test.

The consumer repair: `Tabs` registered `divider-color`/`divider-height` from
`SecondaryNavigationTabTokens.DividerColor`/`DividerHeight`. `TabRow.kt` reads
neither — every `divider` parameter across both variants, both scrollable
forms, and the deprecated overloads defaults to
`@Composable { HorizontalDivider() }`, which is `outlineVariant` at 1dp. T19
encoded a generated-but-unread role as runtime behavior because no `Divider`
existed to trace the generic composable to; T21's `LinearProgress` note then
cited that registration as precedent for the opposite rule. Both records are
corrected here. `Tabs` keeps its own namespaced tokens and its
`border-block-end` painting, because `role="tablist"` owns only `role="tab"`
children.

No runtime dependency, peer dependency, or package export-path change. No token
is removed or renamed. Publication is a separate task.

### Expected files

- Added: `src/components/Divider/Divider.tsx`,
  `src/components/Divider/Divider.types.ts`,
  `src/components/Divider/Divider.css`, `src/components/Divider/index.ts`,
  `src/tokens/defaults/divider.ts`, `docs/components/Divider.md`,
  `playground/examples/Divider.example.tsx`, the mirrored
  `tests/components/Divider/*` suite and conformance record, and ADR 0034.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `src/tokens/defaults/tabs.ts`,
  `src/tokens/defaults/linear-progress.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/TOKEN_PROVENANCE.md`,
  `docs/MATERIAL_CATALOG_ROADMAP.md`, `docs/ACTIVE_TASK.md`,
  `tests/components/Tabs/Tabs.conformance.md`, `tests/tokens/schema.test.ts`,
  `tests/tokens/css.test.ts`, `scripts/check-release.mjs`, `package.json`,
  `site/content/site.ts`, `playground/src/main.tsx`,
  `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`.

### Acceptance checks

- The executable ledger freezes all four pinned blob identities, both generated
  declarations with their read/unread partition, the 11 current and 4 deprecated
  source entries, all 6 behavior and 4 screenshot cases, and the 4 discovered
  implementation anomalies.
- Both orientations, all three elements, and both semantic modes render their
  sourced output; TypeScript rejects an open orientation, an unsupported
  element, children, a mismatched ref, and a non-boolean `decorative`.
- The role matrix holds: implicit on semantic `hr`, `separator` on `div`/`li`,
  `none` on decorative `hr`/`li`, absent on decorative `div`;
  `aria-orientation` only on vertical separators.
- Light/dark, scoped token overrides, RTL, forced colors, SSR, hydration,
  public exports, inventory, documentation, example, and packed consumers agree.
- The `Tabs` divider resolves `outlineVariant`, and the two registrations carry
  the same sourced values.
- `npm run verify` passes.
- Because this task adds component geometry:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes without an unexplained allowlist addition.

### Completion evidence

- `Divider` is a public named export with `orientation`, `as`, and `decorative`
  props. The package still has zero runtime dependencies, React/React DOM remain
  its only peers, and no export path, prop, or token was removed or renamed.
- `Divider.source.test.ts` freezes the four pinned blob identities, both
  generated declarations partitioned 2 read / 0 unread, the 11 current and 4
  deprecated source entries, all 6 behavior and 4 screenshot cases, and 4
  implementation anomalies. This is the first family in the library with no
  unread generated roles.
- The four anomalies are recorded rather than smoothed over. The KDoc on both
  current composables promises `Dp.Hairline` yields "a single pixel divider
  regardless of screen density", while the pinned `divider_hairlineThickness`
  asserts `heightPx == 0` — only the deprecated `Divider` implements the
  promise. The deprecated path fills a `Box` background where the current ones
  stroke a `Canvas`. `DividerTokens.kt` is generator version `v0_117` (shared
  with `RadioButtonTokens.kt` and `ScrimTokens.kt`) while the
  `ListTokens.kt`/`ReorderListTokens.kt` T40 pinned at this same revision are
  `29.0.0`; the tokens directory spans 19 generator versions in total, so the
  contrast is with the files this ledger shares a revision with, not with every
  sibling. Screenshot coverage has no
  `verticalDivider_darkTheme`.
- The focused Divider suite passes 50 tests across behavior, accessibility,
  CSS, theme, SSR/hydration, and the source ledger. Six compile-only type cases
  reject an open orientation, an unsupported element, children, a mismatched
  ref, and a non-boolean `decorative`; `tsc --noEmit` passes, so every
  `@ts-expect-error` is load-bearing.
- The `Tabs` correction is source-verified rather than asserted.
  `SecondaryNavigationTabTokens.kt` declares `DividerColor`/`DividerHeight`, and
  `TabRow.kt` imports that object but reads only `ContainerColor` (line 1005)
  and `ActiveLabelTextColor` (line 1021). All eight public `divider`
  parameters — the four current variants (lines 161, 212, 267, 337), the two
  hidden binary-compatibility overloads (1205, 1236), and the two deprecated
  composables (1349, 1414) — default to `@Composable { HorizontalDivider() }`,
  as does the private `ScrollableTabRowWithSubcomposeImpl` (834). The color
  moved to `outlineVariant`; the 1px height was already correct.
- Two provenance records that contradicted each other now agree. T21's
  `LinearProgress` note cited `Tabs`' `divider-color` as precedent for "prefer
  the value the code actually uses over an unread token" while `Tabs` had done
  the opposite. Both `docs/TOKEN_PROVENANCE.md` and
  `src/tokens/defaults/linear-progress.ts` state the correction rather than
  quietly agreeing after the fact.
- The token registry adds 2 Divider properties and emits 1,693 overall. Light,
  dark, nested custom scopes, and token-only output pass their gates; a theme
  test pins the Tabs and Divider registrations to identical sourced values so
  they cannot drift apart again.
- `npm run verify` passes all 13 gates: 189 test files / 1,146 tests, 36
  conformant inventory entries, 36 documentation pages, 39 stylesheets, both
  packed consumer fixtures, and the site check at 35 demos.
- Bundle checks stay inside the existing ADR 0031 ceilings with no baseline
  loosened: 370,960-byte JavaScript closure (64,699 gzip), 89,819-byte
  declaration closure (20,532 gzip), 432,926-byte full CSS (46,946 gzip),
  128,224-byte token CSS (11,212 gzip), and a 369,412-byte packed package.
- The required real-Chromium audit passes after a production package and
  playground build. T42 strengthened the gate with Divider probes measuring
  1px thickness on the correct axis per orientation, collapse detection,
  painted background, neutralised `hr` border and block margins, flex-row
  cross-axis fill, and container overflow. No allowlist was changed.
- The new probe was proven non-vacuous in both directions. It finds 6 rendered
  dividers — two `hr` and two `li role="separator"` at 576x1px, two vertical
  `hr` at 1x40px filling their flex row, all painting `rgb(202, 196, 208)`,
  which is `outlineVariant` in the light scheme. Replacing `align-self: stretch`
  with `flex-start` and rebuilding made the audit fail with "vertical divider
  collapsed to 0.0px"; restoring it returned the gate to green.
- A post-completion source re-verification (2026-07-24) re-fetched all four
  pinned blobs — the test files live under `androidDeviceTest`, not the older
  `androidInstrumentedTest` path — and confirmed every hash and every frozen
  test name. It corrected three defects the first pass recorded or shipped:
  - The `TabRow.kt` divider-parameter count above originally read "seven"; the
    pinned file has eight public sites (the deprecated `ScrollableTabRow` at
    line 1414 was missed) plus the private impl at 834. Every one still
    defaults to `HorizontalDivider()`, so the conclusion stands.
  - The generator-version anomaly claimed siblings "are v29.0.0"; the tokens
    directory actually spans 19 generator versions (`RadioButtonTokens` and
    `ScrimTokens` share `v0_117`), so the anomaly now contrasts specifically
    with the `29.0.0` `ListTokens`/`ReorderListTokens` T40 pinned at this
    revision.
  - The horizontal rule used `inline-size: 100%`, so a margin inset kept the
    full width and escaped the parent's end edge — measured at exactly 16px
    overhang on the playground's 1rem-inset example, unseen by the audit's
    width-based overflow check. The rule now fills by auto/stretch sizing, so
    a margin inset shortens the line the way the source's `padding(start)`
    indent does (the inset example measures 560px inside its 576px parent with
    0px overhang), and the audit probe compares edges instead of widths.
    Seeding the percentage rule back into the built stylesheet makes the audit
    fail with "horizontal divider escapes its container edges"; the restored
    build passes.
- Publication remains outside T42. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.

## T43 — Material 3 Badge family

Status: complete
Approved: 2026-07-24 (owner request: add the next primitive, complete, including
every component that depends on a badge)

### Scope

Add the `Badge` family, the last entry in the T41 roadmap's primitive tranche,
and wire it into every component the pinned source anchors a badge to.

Source-completeness gated against immutable AndroidX revision
`a90df2fc27e026b9ad2ed569f203a260c1041fab` — the revision T40 and T42 already
pin, so all three ledgers describe one upstream snapshot. The executable ledger
covers `Badge.kt`, `BadgeTokens.kt`, `BadgeTest.kt` (11 tests), and
`BadgeScreenshotTest.kt` (4 tests).

A module-wide sweep for the word `badge` establishes the consumer set and
proves it complete: `Badge.kt` (70 hits), `NavigationDrawer.kt` (21),
`NavigationDrawerTokens.kt` (2), `NavigationItem.kt` (2), `Tab.kt` (1),
`NavigationRail.kt` (1), `NavigationBar.kt` (1). No other file in `commonMain`
mentions a badge.

That sweep establishes the task's central finding: **the source has two
unrelated affordances named "badge"**, and they must not be collapsed.

- The **anchored pill** is `Badge` positioned by `BadgedBox` at the anchor's
  top-trailing corner. `NavigationBar` (535), `NavigationItem` (460, 512),
  `NavigationRail` (541), and `Tab` (113) apply `Modifier.badgeBounds()`, which
  publishes `BadgeTopRuler`/`BadgeEndRuler` so a badge cannot escape the item.
  These are clamp sites, not slots: none of the four exposes a `badge`
  parameter, because the application passes a `BadgedBox` through the icon slot.
- The **trailing label** is `NavigationDrawerItem.badge`, "optional badge to
  show on this item from the end side" — end-aligned text 12dp after the label,
  colored by `NavigationDrawerItemColors.badgeColor(selected)`. It is neither
  error-colored nor a `Badge`, and the library has never implemented it.

Three translation decisions carry the design, recorded in ADR 0035:

- Small and large are not a prop. The source selects by `content != null`, so
  childless `<Badge />` is the 6dp dot and `<Badge>3</Badge>` is the 16dp pill.
  This is the same "let the content decide" rule that made `Divider` one
  component with an `orientation` rather than two exports.
- `BadgedBox` becomes `BadgeAnchor`. The positioning is behavior the source
  owns — the offset switch (6dp bare, 12/14dp labelled), `placeRelative` RTL
  mirroring, and the ruler clamp — so per the roadmap's completeness contract it
  is a public API rather than a documented recipe. The Compose-only "Box" is
  dropped for the same reason T42 did not reintroduce the deprecated `Divider`
  name.
- Badges become announceable. Compose badges carry no semantics; the pinned
  `badge_notMergingDescendants_withOwnContentDescription` shows the application
  supplying the description. On the web the icon slots of `NavigationBar`,
  `NavigationRail`, and `Tabs` are `aria-hidden="true"`, so a badge rendered
  inside one would be silent. `Badge` therefore takes a `label` whose text is
  exposed to assistive technology while the glyph is hidden, matching the design
  guidance that a badge is read after its destination.

`containerColor` and `contentColor` are adapted to component tokens rather than
props, for the reason T42 recorded: an arbitrary per-instance value would have to
be emitted as an inline style.

The consumer wiring adds an optional `badge` to the shared `NavigationItem`
shape — reaching `NavigationBar`, `NavigationRail`, `NavigationDrawer`, and
`NavigationSuite` through one type — and to `TabItem`. Each component places it
per its own Material specification, exactly as the source does: an icon-anchored
pill in the bar, rail, and tabs; an end-side label in the drawer.

The drawer also carries a provenance correction of the T42 kind.
`NavigationDrawerTokens` declares `LargeBadgeLabelColor` (`OnSurfaceVariant`)
and `LargeBadgeLabelFont` (`LabelLarge`), and nothing in `commonMain` reads
either. The implementation resolves `badgeColor(selected)`, which defaults to
the item's own text colors — `ActiveLabelTextColor` (`OnSecondaryContainer`)
when selected, `InactiveLabelTextColor` (`OnSurfaceVariant`) when not. The
unread role therefore agrees only in the unselected state. The registration
follows the read path. `NavigationDrawer.conformance.md` currently mentions
`badge` neither as implemented nor as excluded while its inventory entry is
conformant; that silent gap is closed here.

No runtime dependency, peer dependency, or package export-path change. No token
or prop is removed or renamed; every added field is optional. Publication is a
separate task.

### Expected files

- Added: `src/components/Badge/Badge.tsx`,
  `src/components/Badge/Badge.types.ts`, `src/components/Badge/BadgeAnchor.tsx`,
  `src/components/Badge/Badge.css`, `src/components/Badge/index.ts`,
  `src/tokens/defaults/badge.ts`, `docs/components/Badge.md`,
  `playground/examples/Badge.example.tsx`, the mirrored
  `tests/components/Badge/*` suite and conformance record, and ADR 0035.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `src/tokens/defaults/navigation-drawer.ts`,
  `src/components/NavigationBar/NavigationBar.types.ts`,
  `src/components/NavigationBar/NavigationBar.tsx`,
  `src/components/NavigationBar/NavigationBar.css`,
  `src/components/NavigationRail/NavigationRail.tsx`,
  `src/components/NavigationRail/NavigationRail.css`,
  `src/components/NavigationDrawer/NavigationDrawer.tsx`,
  `src/components/NavigationDrawer/NavigationDrawer.css`,
  `src/components/NavigationSuite/NavigationSuite.tsx`,
  `src/components/Tabs/Tabs.types.ts`, `src/components/Tabs/Tabs.tsx`,
  `src/components/Tabs/Tabs.css`, the four affected conformance records,
  `docs/component-inventory.json`, `docs/SPEC.md`, `docs/ARCHITECTURE.md`,
  `docs/TOKEN_PROVENANCE.md`, `docs/MATERIAL_CATALOG_ROADMAP.md`,
  `docs/ACTIVE_TASK.md`, `tests/tokens/schema.test.ts`, `tests/tokens/css.test.ts`,
  `scripts/audit-rendering.mjs`, `scripts/check-release.mjs`, `package.json`,
  `site/content/site.ts`, `playground/src/main.tsx`,
  `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`.

### Acceptance checks

- The executable ledger freezes all four pinned blob identities, all 8 generated
  declarations with their read/unread partition, the current source surface, all
  11 behavior and 4 screenshot cases, and every discovered implementation
  anomaly.
- Both variants render their sourced geometry: a childless badge at the 6px
  `size` on both axes, a labelled badge at a 16px minimum with 4px inline
  padding, both fully rounded, error container with an onError label at the
  label-small typescale.
- `BadgeAnchor` places the badge at the top-trailing corner with the source's
  offset switch, mirrors under RTL, and keeps the badge inside the anchor's
  bounds rather than letting it escape — the web reading of the ruler clamp.
- The badge is announced: `label` reaches the accessibility tree from inside the
  `aria-hidden` icon slots of `NavigationBar`, `NavigationRail`, and `Tabs`, and
  the visible glyph is hidden so a count is never read twice.
- The drawer renders its badge as an end-side label at the item's own text
  color, resolving `onSecondaryContainer` when selected and `onSurfaceVariant`
  when not — not the unread `LargeBadgeLabelColor` and not the error color.
- TypeScript rejects a `label`-less badge where a name is required, a
  non-`ReactNode` badge on an item, and a mismatched ref.
- Light/dark, scoped token overrides, RTL, forced colors, SSR, hydration,
  public exports, inventory, documentation, example, and packed consumers agree.
- `npm run verify` passes.
- Because this task adds component geometry:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes without an unexplained allowlist addition, with new probes proven
  non-vacuous in both directions.

### Completion evidence

- `Badge` and `BadgeAnchor` are public named exports. The package still has zero
  runtime dependencies, React/React DOM remain its only peers, and no export
  path, prop, or token was removed or renamed. Every added field is optional.
- `Badge.source.test.ts` freezes the four pinned blob identities, all 8
  generated declarations partitioned 6 read / 2 unread, the 11-entry current
  surface, the 7 internal geometry constants, the 5 `badgeBounds()` clamp call
  sites, all 11 behavior and 4 screenshot cases, and 8 implementation
  anomalies.
- The behavior-test count is 11, not the 10 this record first claimed. The
  original count came from a `grep -A1 '@Test'`, which silently skipped
  `badgeBox_shortContent_position` because it carries a second annotation
  between `@Test` and its `fun`. Counting `@Test` directly found the eleventh.
- The two unread generated roles are recorded rather than smoothed over, and
  neither contradicts the code: `LargeColor` repeats `Color`'s `Error`, and
  `LargeLabelTextColor` is the `OnError` that `contentColorFor(Error)` already
  resolves. This is the opposite of the `Tabs` case T42 corrected, where the
  unread role's value was wrong.
- Six further anomalies are recorded. `badgeBox_shortContent_position` and
  `badgeBox_longContent_position` were diffed and are assertion-identical, so
  the long-content case adds no coverage over the short one despite existing to
  exercise a wider badge. Both fold `BadgeWithContentHorizontalPadding` into
  their expected left edge, which the placement code never adds — the
  expectation holds only because the queried `onSibling()` node is the badge's
  content rather than its container. `badgeBox_shortContent_position` is
  suppressed above SDK 34 for b/384973010. `BadgeTokens.kt` is generator version
  `v0_103`, the oldest generated file any ledger in this library pins.
- The drawer separation is source-verified rather than asserted. A sweep of the
  pinned `commonMain` for the word `badge` returns exactly seven files:
  `Badge.kt` (70 hits), `NavigationDrawer.kt` (21),
  `NavigationDrawerTokens.kt` (2), `NavigationItem.kt` (2), `Tab.kt` (1),
  `NavigationRail.kt` (1), and `NavigationBar.kt` (1). The five
  `Modifier.badgeBounds()` sites expose no badge parameter; only
  `NavigationDrawerItem` does, and its parameter is end-side text colored by the
  item's own text colors.
- The drawer's token correction is measured, not argued. In Chromium the
  selected drawer badge paints `rgb(74, 68, 88)` — `onSecondaryContainer` — and
  the unselected one `rgb(73, 69, 79)` — `onSurfaceVariant`. The unread
  `LargeBadgeLabelColor` is `onSurfaceVariant`, so registering it would have
  been wrong for every selected item. Both badges sit 24px from the item's end
  edge, which is the item's own `padding-inline-end`.
- `NavigationDrawer.conformance.md` now records the `badge` parameter and the
  two unread roles. It had mentioned neither while the inventory entry was
  conformant — the same class of silent gap T42 found in `Tabs`.
- The focused Badge suite passes 49 tests across behavior, accessibility, CSS,
  theme, SSR/hydration, and the source ledger. `tsc --noEmit` passes, so every
  `@ts-expect-error` is load-bearing. Two candidate type cases were removed
  after proving non-load-bearing rather than left in place: `HTMLSpanElement`
  declares no members beyond `HTMLElement`, so no element ref can be rejected
  for a span, and `ReactNode` admits `boolean`, so a boolean badge is valid.
- The token registry adds 9 Badge properties and emits 1,702 overall. Light,
  dark, nested custom scopes, and token-only output pass their gates.
- `npm run verify` passes all 13 gates: 37 conformant inventory entries, 37
  documentation pages, both packed consumer fixtures, and the site check at 36
  demos.
- The required real-Chromium audit passes after a production package and
  playground build, with new Badge probes measuring both variants' geometry,
  full rounding, painted container, label clipping, and the anchor placement in
  both writing modes. No allowlist was changed.
- The probe was proven non-vacuous in both directions. It measures 7 rendered
  badges: two 6.0x6.0 dots and five 16.0px-tall pills growing 16.0 → 21.3 →
  28.2 → 34.8px across `3`, `12`, `99+`, and `999+` — the last matching the
  specification's 34dp maximum-character width — all painting `rgb(179, 38, 30)`
  on `rgb(255, 255, 255)` at a `9999px` radius, which is `error`/`onError` fully
  rounded. Every anchored badge measures exactly the source's offsets: 6.0px
  from the trailing edge and 6.0px below the top for a dot, 12.0px and 14.0px
  for a pill. Seeding a 4px large-badge offset into the built stylesheet makes
  the audit fail with "large badge sits 4.0px from the trailing edge, not
  12px"; seeding a 10px dot fails with three findings including "small badge
  escapes the icon bounding box it should sit inside". The restored build
  passes.
- The audit gained a specimen census, which this task's own mistake motivated.
  The Badge example first shipped `<Icon name>` instead of `<Icon source>`;
  `Icon` rendered an undefined element, React unmounted the whole playground,
  and the audit reported a clean pass over a blank page. Every probe reports
  "no defects" when it finds nothing, so the gate now fails when any probed
  family has zero specimens. Breaking the playground deliberately makes it fail with "The
  playground rendered no .m3e-chip, .m3e-list-item, .m3e-slider, .m3e-divider,
  .m3e-badge"; the restored build passes.
- A post-completion root-cause review (2026-07-24) corrected the record above
  and closed the static half of the same hole. The first analysis claimed
  TypeScript accepted `<Icon name>` because `name` is a valid HTML attribute;
  that is false — reseeding the typo produces `TS2322: Property 'name' does
  not exist on IconProps`. It shipped because no gate typechecks the
  playground: the root `typecheck` includes only `src/` and the
  `tests/**/*.types.tsx` assertions, `playground/tsconfig.json` was wired to
  nothing, and Vite transpiles without checking. `npm run verify` now runs
  `typecheck:playground` (`tsc --noEmit -p playground`) as a fourteenth gate,
  placed after the builds because the examples resolve the package's built
  declarations, and proven in both directions: the seeded typo fails it with
  the TS2322 above, and the restored tree passes all 14 gates. The runtime
  census remains the second, independent layer — it catches whatever renders
  wrong without failing to compile.
- The declaration-closure ceiling rises from 91,300 to 93,000 bytes with owner
  approval, recorded in ADR 0035, and `measuredForTask` moves from T39 to T43.
  The closure measures 92,018 bytes; the previous ceiling was set when the
  package had 34 components rather than 37, and the overage is TSDoc that
  TypeScript copies into the declaration file. Comments were trimmed once first,
  recovering about 600 bytes. No other baseline moved: 374,494-byte JavaScript
  closure (65,284 gzip), 435,850-byte full CSS (47,357 gzip), 128,612-byte token
  CSS (11,274 gzip), a 375,928-byte packed package, and the declaration
  closure's own 21,158 gzip against an unchanged 21,300 limit.
- `NavigationSuite` needed no change of its own: it forwards `items` wholesale,
  so the shared `NavigationItem` field reaches it for free. The expected-files
  list above named it and `src/tokens/defaults/navigation-drawer.ts`; the latter
  changed only its provenance comment, since the drawer badge correctly
  registers no token. `scripts/fetch-symbols-font.mjs` output was regenerated
  rather than hand-edited, adding the `list`, `report`, and `school` glyphs the
  new example renders.
- Publication remains outside T43. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.

## T44 — Primitive-family source refresh

Status: complete
Approved: 2026-07-24 (owner request: close the roadmap's primitive tranche before
moving to composites)
Completed: 2026-07-24

### Scope

The [Material catalog parity roadmap](MATERIAL_CATALOG_ROADMAP.md) leaves one item
in tranche P: the primitive-family source refresh. Every primitive family already
has conformant coverage — Divider (T42) and Badges (T43) closed the last two
implementation gaps — so this task adds and changes no component. It brings the
fifteen primitive families onto one verified-current, comparable source snapshot so
the tranche can be formally closed.

The pins are recent, not stale. Every primitive conformance record was authored in
a five-day window, 2026-07-19 to 2026-07-24, and Button's T07 ledger already
records the current Expressive size ladder (32/40/56/96/136px) and round/square
resting and pressed shapes. The task-number order (T07–T14) reflects build order,
not source age. The pinned revisions cluster into three:

- four one-off revisions accessed 2026-07-19 for the T07–T10 families —
  `dd849e20…` (Button), `f0793303…` (IconButton), `b0ef6d36…`
  (FloatingActionButton), and `0be207d9…` (Card);
- the dominant `225f50d4…`, accessed 2026-07-19 to 07-23, shared by Checkbox,
  Radio, Switch, TextField/TextArea, Slider, Chip, the three progress indicators,
  and LoadingIndicator;
- the newest `a90df2fc…`, accessed 2026-07-24, shared by Divider, Badge, and
  ListItem, and adopted here as the reference snapshot.

For each of the fifteen primitive families — Badges, Buttons, Cards, Checkbox,
Chips, Divider, Extended FABs, Floating action buttons, Icon buttons, Loading
indicator, Progress indicators, Radio button, Sliders, Switch, and Text fields —
fetch the pinned-revision source, token, and test files and the same files at the
reference snapshot and at upstream `androidx-main`, diff them, and record one
verdict per family:

- **identical** — the pinned files are substantively unchanged at the reference
  snapshot and at HEAD. Re-pin the family to the reference revision so every
  primitive ledger describes one snapshot, following the precedent the Divider and
  ListItem ledgers already set ("must describe one upstream snapshot to stay
  comparable").
- **delta** — upstream added or changed a variant, token, state, slot, or test.
  Record and classify the delta per the roadmap's family-task completeness
  contract. A substantive new-variant reconciliation is a tranche-A concern, not a
  refresh: it is recorded and spun into its own approved feature task, so a refresh
  never smuggles feature work past the one-task discipline. Given the pins are days
  old, the expected delta is near zero.

The rendered Material catalog index was already refreshed on 2026-07-24 in the
roadmap, so the snapshot-currency half of the tranche-close discipline is done;
this task completes the source-currency half.

### Expected files

- The primitive conformance records under `tests/components/*/`: refreshed access
  date and, where re-pinned, the unified revision and a recorded diff verdict.
- The pinned-source ledgers that assert a revision —
  `tests/components/{Badge,Chip,Divider,Slider}/*.source.test.ts` — and the
  `source.revision` fields in the affected `src/tokens/defaults/*.ts`.
- `docs/MATERIAL_CATALOG_ROADMAP.md`: mark the tranche-P source-refresh line done.
- `docs/adr/0036-*.md`: record the revision-unification decision.
- `docs/SPEC.md`: append the T44 row.
- No file under `src/` changes its component logic. If a real upstream delta forces
  a public export, prop, or token change, that change is deferred to its own
  approved task with its own ADR rather than made here.

### Acceptance checks

- `npm run verify` passes all fourteen gates.
- Every primitive conformance record cites a revision verified current against
  upstream at an access date of 2026-07-24 or later.
- Each of the fifteen families has a recorded diff verdict — identical (re-pinned)
  or delta (classified), with any substantive delta named and deferred to a
  follow-up task.
- `docs/MATERIAL_CATALOG_ROADMAP.md` no longer lists an open source-refresh item in
  tranche P.

### Completion evidence

- The refresh was executed as a real upstream diff, not an assertion. Both
  AndroidX mirrors were reachable, so for every primitive family the pinned
  source, token, and test files were fetched at the family's pinned revision, at
  the reference snapshot `a90df2fc27e026b9ad2ed569f203a260c1041fab`, and at
  `androidx-main` HEAD, and compared byte-for-byte. For every primitive file
  examined the reference snapshot equals HEAD, so the whole tranche is verified
  current — nothing has drifted upstream since the July pins.
- The five-day access window (2026-07-19 to 07-24) turned out to be our access
  window, not the commit-time spread, so the pinned revisions were genuinely
  compared rather than assumed identical. Eleven components came back
  byte-identical;
  four differ only non-substantively; one — Button — looked large (536 diff
  lines) but resolved to an experimental→stable graduation once inspected.
- **Eleven byte-identical components re-pinned to the reference snapshot:** Card,
  IconButton, Checkbox, Radio, Switch, TextField, TextArea, Chip, LinearProgress,
  CircularProgress, and WavyProgress. Their `src/tokens/defaults/*.ts`
  registrations (ten — TextArea shares TextField's) and the
  `tests/tokens/schema.test.ts` ledger move to
  `a90df2fc…` with access date 2026-07-24, and Chip's source and theme tests
  (which assert the registration revision) move with them. Because the content is
  identical, every frozen git blob identity — including Chip's per-file hashes —
  is unchanged; only the revision label and access date moved. Badge and Divider
  already pin the reference snapshot and were re-verified against HEAD.
- **Four non-substantive deltas retained with the delta classified:**
  - **Button** (`dd849e20…`): `@ExperimentalMaterial3ExpressiveApi` removed from
    members this port already ships as stable — the Expressive size ladder
    (32/40/56/96/136px) and round/square resting and pressed shapes — plus
    internal `contentPaddingFor`/`shadowElevation` refactors. No variant, token,
    state, or behavior changed.
  - **FloatingActionButton** (`b0ef6d36…`): the same experimental→stable
    graduation (`MediumIconSize`) and an internal shadow-inset precision refactor
    (`16.dp.toPx()` to `.toInt().toFloat()`).
  - **Slider** (`225f50d4…`): a binary-compatibility refactor — the previous
    `RangeSlider` preserved as a hidden-deprecated `RangeSliderLegacy` beside a
    new `RangeSlider` overload with the same `value`/`valueRange`/`steps`/`colors`
    contract, and `startInteractionSource`/`endInteractionSource` renamed to their
    `…ThumbInteractionSource` forms. Kotlin ABI shims with no web equivalent;
    `SliderTokens` is byte-identical.
  - **LoadingIndicator** (`225f50d4…`): five added `@material3expressive` KDoc
    tags only, no code change; `LoadingIndicatorTokens` is byte-identical.
  Each pin is retained because re-pinning would rewrite an immutable blob identity
  for a change a web port cannot observe. None is a substantive new-variant
  reconciliation, so none spun off a follow-up task; a substantive delta, had one
  been found, would have been deferred to its own approved feature task per the
  scope, and deep new-variant reconciliation remains a tranche-A concern.
- Unification is partial by design — thirteen primitive components on the
  reference snapshot, four retained — which ADR 0036 records, along with the
  reference-snapshot choice and the per-family verdicts. The comparability the
  Divider/ListItem precedent protects matters only where families share an
  upstream file, and the four retained families share none of their pinned files
  with the re-pinned set.
- Each of the seventeen primitive conformance records gained a dated
  "Source refresh (T44)" section recording its verdict; the historical audit
  prose was left intact, since it accurately describes the original access.
  `docs/MATERIAL_CATALOG_ROADMAP.md` marks tranche P complete,
  `docs/SPEC.md` gains the T44 row, and no `src/` component logic, public export,
  prop, token value, or CSS changed — the only `dist` delta is the exported
  provenance metadata itself, and the revision and date strings are same-length,
  so every bundle budget is unchanged.
- `npm run verify` passes all fourteen gates (1,195 tests; 1,702 generated
  custom properties; 37 conformant components; 375,729-byte packed tarball; site
  and consumer fixtures build).

## T45 — Material 3 Bottom sheet family

Status: complete
Approved: 2026-07-24 (owner request: open the roadmap's composite tranche,
starting with Bottom sheets)
Completed: 2026-07-24

### Scope

The [Material catalog parity roadmap](MATERIAL_CATALOG_ROADMAP.md) closed tranche
P in T44 and gates tranche C behind it. This is the first composite: catalog row
3, Bottom sheets, currently Planned with no coverage.

The pinned source is `a90df2fc27e026b9ad2ed569f203a260c1041fab` — the reference
snapshot T44 adopted. This is not an assumption: all eleven upstream sheet files
were fetched at that revision and at `androidx-main` HEAD
(`0f056f78299610de8a8dc1511671519aab75657d`, 2026-07-23) and are byte-identical,
so the family joins the unified snapshot rather than fragmenting it. The
executable ledger covers `BottomSheet.kt`, `BottomSheetScaffold.kt`,
`ModalBottomSheet.kt`, `SheetDefaults.kt`, generated `SheetBottomTokens.kt`, and
the six pinned test files — `BottomSheetTest.kt` (11),
`BottomSheetScaffoldTest.kt` (33), `ModalBottomSheetTest.kt` (17),
`ModalBottomSheetDialogTest.kt` (5), `ModalBottomSheetScreenshotTest.kt` (5), and
`SheetStateTest.kt` (14), 85 cases in total.

Upstream splits the family across three public composables. `BottomSheet` is the
surface and gesture behavior rendered inline; `ModalBottomSheet` wraps it in a
platform dialog window with a scrim; `BottomSheetScaffold` is an app-shell layout
that owns `topBar`, `snackbarHost`, and `content(PaddingValues)` and docks a
peek-height sheet beneath them. Five translation decisions carry the design, all
recorded in ADR 0037:

- One public `BottomSheet` with `variant="modal" | "standard"` collapses the two
  sheet composables, following the one-component-per-variant rule
  `NavigationDrawer` established for exactly this modal/permanent split rather
  than the one-component-per-axis rule ADR 0031 set for `VerticalSlider`.
- `BottomSheetScaffold`'s *scaffold* is excluded as an export and delivered as a
  documented recipe. Its `topBar`/`snackbarHost`/`content` slots are app-shell
  composition that public components already compose with no hidden behavior,
  which the roadmap's completeness contract names as the recipe case. Its
  *sheet* behavior is not excluded: `peekHeight` is what `variant="standard"`
  anchors on.
- Modal renders a native `<dialog>` driven by `showModal()`, reusing the
  technique ADR 0016 established for `Dialog` — backdrop, focus trap, inert
  background, and focus restoration are native, and `::backdrop` paints the
  scrim. It duplicates that small lifecycle rather than sharing it, the same
  call `NavigationDrawer` made and for the same reason.
- The three `SheetValue`s become a `value`/`defaultValue`/`onValueChange` triple
  over `'hidden' | 'partiallyExpanded' | 'expanded'`, this library's universal
  `useControllableState` shape. The partial anchor is source-exact and differs by
  variant, as upstream's does: modal shows `min(50%, content)` of its container,
  standard shows `peekHeight` (56px).
- The drag handle is a real `<button>`, so the M3 accessibility page's keyboard
  contract — Tab reaches the handle, Space/Enter cycles the available heights —
  is native rather than reconstructed, and it carries the source's own click
  cycle and `dismiss`/`expand`/`collapse` action labels.

Dragging is handle-only, using the pointer-capture session `Slider` established,
with the source's `PositionalThreshold` (56dp) and `VelocityThreshold` (125dp)
deciding the settle target. Upstream additionally drags the whole surface through
a nested-scroll connection that steals scroll from sheet content; that is
deliberately not ported, because the M3 accessibility page requires a
single-pointer alternative to any drag regardless, and a handle-only drag does
not have to arbitrate against a scrollable content area.

Excluded with reasons: predictive back and its five screenshot cases (an Android
system-gesture concept with no web equivalent), `securePolicy` (an Android window
flag), `verticalScaleUp`/`verticalScaleDown` (artifacts of Compose spring
overshoot, which CSS transitions do not produce), and the deprecated
`rememberModalBottomSheetState`/`rememberStandardBottomSheetState`/hidden `Saver`
and constructor overloads (Kotlin binary-compatibility shims, the same class T44
classified for `RangeSliderLegacy`). `standardWindowInsets` is not excluded but
adapted: `safeDrawing.only(Bottom)` becomes `env(safe-area-inset-bottom)`, a
genuine web equivalent.

No runtime dependency, peer dependency, or package export-path change. No token
is removed or renamed. Publication is a separate task.

### Expected files

- Added: `src/components/BottomSheet/BottomSheet.tsx`,
  `src/components/BottomSheet/BottomSheet.types.ts`,
  `src/components/BottomSheet/BottomSheet.css`,
  `src/components/BottomSheet/index.ts`,
  `src/tokens/defaults/bottom-sheet.ts`, `docs/components/BottomSheet.md`,
  `playground/examples/BottomSheet.example.tsx`, the mirrored
  `tests/components/BottomSheet/*` suite and conformance record, and ADR 0037.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/TOKEN_PROVENANCE.md`,
  `docs/MATERIAL_CATALOG_ROADMAP.md`, `docs/ACTIVE_TASK.md`,
  `tests/tokens/schema.test.ts`, `tests/tokens/css.test.ts`,
  `scripts/check-release.mjs`, `package.json`, `site/content/site.ts`,
  `playground/src/main.tsx`, `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`.

### Acceptance checks

- The executable ledger freezes all eleven pinned blob identities, the nine
  generated `SheetBottomTokens` declarations partitioned 7 read / 2 unread, the
  current and deprecated source entries, all 85 pinned test cases, and every
  recorded exclusion with its reason.
- Both variants render their sourced output across all three states; the modal
  variant opens through `showModal()` and dismisses on Escape and scrim click,
  and the standard variant does neither.
- The drag handle is a button carrying the source's click cycle and action
  labels; Space/Enter and pointer drag reach the same states, and the positional
  and velocity thresholds settle to the sourced target.
- TypeScript rejects an open variant, an open state, a mismatched ref, and a
  `peekHeight` on the modal variant.
- Light/dark, scoped token overrides, RTL, forced colors, reduced motion, SSR,
  hydration, public exports, inventory, documentation, example, and packed
  consumers agree.
- `npm run verify` passes.
- Because this task adds component geometry:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes without an unexplained allowlist addition.

### Completion evidence

- `BottomSheet` is a public named export with `variant`, `value`/`defaultValue`/
  `onValueChange`, `confirmValueChange`, `peekHeight`, `dragHandle`,
  `gesturesEnabled`, `dismissOnEscape`, and `dismissOnScrimClick`. The package
  still has zero runtime dependencies, React/React DOM remain its only peers,
  and no export path, prop, or token was removed or renamed.
- The pin was verified rather than assumed. All eleven upstream sheet files were
  fetched at `a90df2fc…` and at `androidx-main` HEAD
  (`0f056f78299610de8a8dc1511671519aab75657d`, committed 2026-07-23) and hashed:
  every one is byte-identical, so the family extends T44's unified reference
  snapshot instead of opening a second one.
- `BottomSheet.source.test.ts` freezes the eleven pinned blob identities, the
  nine generated declarations partitioned 7 read / 2 unread, 86 current and 7
  deprecated source entries, all 85 pinned test cases, six exclusions, and five
  native-web adaptations.
- The scope's test-case count was wrong when the task was approved and was
  corrected during execution. The initial survey reported 78 cases; extracting
  `@Test` methods directly from the six pinned files gives 85 — `BottomSheetTest`
  11 (not 9), `BottomSheetScaffoldTest` 33 (not 31), `ModalBottomSheetTest` 17
  (not 16), and `ModalBottomSheetDialogTest` 5 (not 3). The ledger and the
  acceptance check now assert the extracted number.
- The seven-file suite passes 90 tests across behavior, drag, accessibility,
  CSS, theme, SSR/hydration, and the source ledger. Twelve compile-only type
  cases reject an open variant, an open state, a `peekHeight` on either spelling
  of the modal variant, a non-boolean `dragHandle`, a CSS-length peek height, a
  state-returning `confirmValueChange`, and an event-shaped `onValueChange`;
  `tsc --noEmit` passes, so every `@ts-expect-error` is load-bearing. The root
  ref is asserted positively rather than as a rejection, because the root is a
  `<dialog>` or a `<div>` by variant and no single element type is correct for
  both.
- Three defects were found and fixed during execution rather than shipped:
  - **The top corners never rounded.** `CornerExtraLargeTop` is a four-value
    `border-radius` shorthand (`28px 28px 0px 0px`), which is invalid in the
    per-corner longhand the first draft used, so the declaration was dropped and
    the sheet rendered square. Only the browser audit could see this; the fix
    consumes the token through the shorthand, as `TextField` already does for
    `CornerExtraSmallTop`, and a CSS test now forbids the longhand form.
  - **Every controlled sheet was warned for a mistake it had not made.**
    `defaultValue` carried a destructuring default, so it was never `undefined`
    and the "use either value or defaultValue" check fired on all controlled
    usage. The default moved to the `useControllableState` call and two tests
    pin both directions.
  - **The drag offset never resolved.** It was written as a `--m3e-comp-*`
    custom property with no token definition; the CSS gate caught it. It is a
    runtime measurement rather than a design value, so it is now a local
    `--m3e-bottom-sheet-drag-offset` with a resting default, matching the
    convention the other components use for non-token variables.
- The rendering audit gained a Bottom Sheet probe measuring the 48px handle
  target, the sourced 32x4 bar and its centring, the 28px top corners with
  square bottom corners, the 640px cap, a painted container, and whether a
  standard sheet at peek height actually clips and stays inside its container.
  The probe proved itself non-vacuous by catching the corner defect above on its
  first run. `.m3e-bottom-sheet` joins the census that fails the audit if the
  playground renders none of a probed family.
- The audit's existing probes were corrected in the same pass. They measured
  every matching element including those inside a closed `<dialog>`, which is a
  `display: none` subtree where everything reads zero; this family is the first
  to put audited components inside one, and it produced six false findings. The
  six geometry loops now skip elements that generate no boxes at all, which was
  proven not to blunt them: seeding a zero-height rule into the built stylesheet
  still fails the audit on four visible dividers, and removing it restores green.
- The playground example's docked container no longer sets `overflow: hidden`,
  which the audit correctly reported as cutting the sheet's elevation shadow.
  The sheet clips its own content in the peek and hidden states, so the wrapper
  added nothing but the clip. No allowlist entry was added.
- The token registry adds 13 Bottom Sheet properties and emits 1,715 overall,
  seven of them from generated roles the source resolves. Both unread roles are
  recorded in the ledger, ADR 0037, and the conformance record rather than
  silently dropped, and `drag-handle-shape` registers the source's
  `MaterialTheme.shapes.extraLarge` rather than the pill it visually clamps to.
- `npm run verify` passes all 14 gates: 202 test files / 1,285 tests, 38
  conformant inventory entries, 38 documentation pages, 41 stylesheets, both
  packed consumer fixtures, and the site check at 37 demos.
- Only the declaration-closure ceiling was raised, and with a recorded decision:
  95,381 bytes measured against a 93,000 ceiling, about 2.5% over, essentially
  this component's own declarations and their consumer-facing documentation.
  Its baseline is rebased and its ceiling raised to 109,000/24,800 preserving
  the headroom ratio that artifact already encoded. The four passing
  artifacts — JavaScript closure, both stylesheets, and the packed package —
  keep their existing ceilings, unlike ADR 0031, which rebased everything.
- The required real-Chromium audit passes after a production package and
  playground build, with no allowlist change.
- Publication remains outside T45. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.

## T46 — Material 3 App bar family (top app bars)

Status: complete
Approved: 2026-07-24 (owner request: continue the composite tranche with App
bars; scope amendments — Partial landing, deferred overflow DSL — reviewed and
approved in discussion)
Completed: 2026-07-24

### Scope

Catalog row 1, App bars, currently Planned with no coverage. This task ports the
top app bar family; the row lands **Partial**, not Conformant, and that is the
honest status by design rather than a shortfall (see the boundary below).

The pinned source is `a90df2fc27e026b9ad2ed569f203a260c1041fab`, the reference
snapshot T44 adopted and T45 extended. Verified, not assumed: all eighteen
app-bar files — `AppBar.kt`, `AppBarRow.kt`, `AppBarColumn.kt`, `AppBarDsl.kt`,
the seven token files (`AppBarTokens`, `AppBarSmallTokens`, `AppBarMediumTokens`,
`AppBarMediumFlexibleTokens`, `AppBarLargeTokens`, `AppBarLargeFlexibleTokens`,
`BottomAppBarTokens`) plus `DockedToolbarTokens`, and the six pinned test files —
were fetched at that revision and at `androidx-main` HEAD
(`477f94858de4569261d2ba58329e928d2683b7eb`, committed 2026-07-24) and are
byte-identical, so the family joins the unified snapshot. The executable ledger
covers the six pinned test files: `AppBarTest.kt` (105),
`AppBarScreenshotTest.kt` (26), `AppBarRowTest.kt` (8),
`AppBarRowScreenshotTest.kt` (3), `AppBarColumnTest.kt` (8), and
`AppBarColumnScreenshotTest.kt` (3), 153 cases in total, each counted by
extracting `@Test` methods from the fetched files.

The family boundary follows the current official catalog, not the source file:

- **In scope — the six top-bar composables.** One public `AppBar` collapses
  `TopAppBar`, `CenterAlignedTopAppBar`, `MediumTopAppBar`,
  `MediumFlexibleTopAppBar`, `LargeTopAppBar`, and `LargeFlexibleTopAppBar`
  through `size`, `flexible`, `titleAlignment`, and `subtitle` props. The source
  itself collapses these — center-aligned is the small bar with a centered
  title (the current design index merged the specimen away), and every two-row
  variant delegates to one `TwoRowsTopAppBar` — and baseline-versus-flexible is
  a token-family axis (Large is 152px/headline-medium where Large flexible is
  120px/display-small), so it is a prop, not parallel exports. Baseline Medium
  and Large ship: upstream keeps them stable, and the design site's
  "not recommended" note is recorded in documentation, not spent as an
  exclusion.
- **Deferred to row 35 (Toolbars): `BottomAppBar` and `FlexibleBottomAppBar`.**
  They live in the same pinned `AppBar.kt`, but the current design index no
  longer files them under App bars — the bottom app bar is documented under
  Toolbars as "no longer recommended... replaced with the docked toolbar", and
  `FlexibleBottomAppBar` already reads `DockedToolbarTokens` for its geometry.
  Row 35 is where that reconciliation already lives. This is the first time one
  row's pinned file carries another row's components; the ledger accounts for
  them and ADR 0038 records the split.
- **Deferred to row 25 (Search): `AppBarWithSearch`.** The design site lists a
  "Search app bar" specimen under App bars, but its source is `SearchBar.kt` —
  a separate file that borrows `AppBarTokens` colors without composing any top
  app bar — and the guidelines' own rule is "don't transform app bars into a
  search app bar."
- **Deferred to a named follow-up: the overflow-action system**
  (`AppBarRow`/`AppBarColumn`/`AppBarDsl` and their 22 pinned tests). The
  guidelines document trailing actions collapsing into an overflow menu as
  family behavior, and auto-overflow is behavior-owning — it measures available
  width and relocates items into a menu, which a recipe composed from `Menu`
  and `IconButton` cannot express. Per the completeness contract that makes it
  an API, not a recipe, so the row stays Partial until it is reconciled. This
  is the `Lists` pattern, not the `BottomSheetScaffold` pattern.

The genuinely new machinery is scroll coupling. Compose drives the bar through a
nested-scroll connection with no web analog, so a new internal primitive
observes a scroll container (window by default, an element ref opt-in) and
produces exactly three outputs: a scrolled flag, a collapse fraction, and an
enter-always offset. `position: sticky` supplies pinning natively. The sourced
behaviors map as: `pinned` — sticky, container color swaps through the sourced
on-scroll role on any overlap; `enterAlways` — the bar translates away tracking
scroll deltas and returns immediately on scroll-up, with an idle snap to fully
shown or hidden replacing the source's fling-settle; `exitUntilCollapsed` — the
two-row bar's expanded row shrinks with a collapse fraction derived
deterministically from scroll position, which also gives the source's
"stay collapsed until scrolled back to the top" for free. Single-row bars snap
their container color (the source animates a binary swap at 0.01 overlap);
two-row bars blend it continuously with the fraction, painted as a scrolled
color overlay whose opacity is the fraction — alpha-compositing an opaque color
is exactly the source's lerp. The two-row title crossfade carries the source's
`TopTitleAlphaEasing` cubic-bezier(.8, 0, .8, .15), evaluated in the primitive,
and the accessibility semantics swap between the two title rows crosses at
fraction 0.5, exactly as the source hides one row's semantics from the other.

Accessibility decisions, recorded in ADR 0038: the root is a `<header>`
(`banner` in context); the title is a slot, not an automatic heading, following
the specification's rule that typography roles never determine document
structure; and because the accessibility page requires "maintain access to app
bar actions when content is scrolled", an enter-always bar reveals itself when
focus lands inside it. The collapse fraction gets no controlled prop — it is a
scroll-derived measurement, like T45's drag offset, not enumerable state; a
documented deviation from the controlled/uncontrolled rule.

Excluded with reasons: the bar-drag gesture (dragging the bar itself to resize —
a touch affordance the web reserves for scrolling; the scroll coupling is the
port), fling settle (`settleAppBar`, velocity-based — replaced by the idle
snap), the touch-exploration auto-disable (TalkBack detection is an Android
service query; the web equivalent is the focus-reveal above), `contentPadding`
(defaults to zero and exists for Compose inset composition), and the deprecated
hidden overloads plus per-variant `*TopAppBarColors` factories (compat shims,
the T44 class).

No runtime dependency, peer dependency, or package export-path change. No token
is removed or renamed. Publication is a separate task.

### Expected files

- Added: `src/components/AppBar/AppBar.tsx`, `src/components/AppBar/AppBar.types.ts`,
  `src/components/AppBar/AppBar.css`, `src/components/AppBar/index.ts`,
  `src/internal/useAppBarScroll.ts`, `src/tokens/defaults/app-bar.ts`,
  `docs/components/AppBar.md`, `playground/examples/AppBar.example.tsx`, the
  mirrored `tests/components/AppBar/*` suite and conformance record, and ADR
  0038.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/TOKEN_PROVENANCE.md`,
  `docs/MATERIAL_CATALOG_ROADMAP.md` (row 1 to Partial with named remainder;
  row 35 gains the bottom-bar/docked-toolbar item), `docs/ACTIVE_TASK.md`,
  `tests/tokens/schema.test.ts`, `tests/tokens/css.test.ts`,
  `scripts/check-release.mjs`, `scripts/audit-rendering.mjs` (a probe that
  scrolls), `package.json`, `site/content/site.ts`, `playground/src/main.tsx`,
  `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`.

### Acceptance checks

- The executable ledger freezes all eighteen pinned blob identities; partitions
  the 29 declarations across `AppBarTokens` (6 read by top bars, 1 read only by
  the deferred bottom bar, 7 unread) and the five tier files (all 15 read);
  accounts for every current and deprecated source entry including the
  deferred-elsewhere composables; freezes all 153 pinned test cases; and
  records every exclusion and disposition with its reason.
- All six variant combinations render their sourced geometry and typography:
  64px small (title-large), 112px medium (headline-small), 112/136px medium
  flexible (headline-medium, label-large subtitle), 152px large
  (headline-medium), 120/152px large flexible (display-small, title-medium
  subtitle), collapsed rows at 64px small typography.
- The three scroll behaviors produce their sourced outcomes in jsdom-simulated
  scroll tests: pinned swaps the container color both ways; enter-always hides,
  reveals on scroll-up, snaps at idle, and reveals on focus-within; exit-until-
  collapsed tracks the fraction, crossfades the titles through the sourced
  easing, and swaps title semantics at 0.5.
- TypeScript rejects `flexible` on a small bar, `subtitle` and `titleAlignment`
  on baseline medium/large, an open size, an open scroll behavior, and a
  mismatched ref.
- Light/dark, scoped token overrides, RTL, forced colors, reduced motion, SSR,
  hydration, public exports, inventory, documentation, example, and packed
  consumers agree.
- `npm run verify` passes.
- Because this task adds component geometry and scroll-driven rendering:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes with a new probe that actually scrolls the page — asserting the
  pinned color swap, the collapse fraction, sticky pinning, and the sourced
  heights — and the probe is proven non-vacuous.

### Completion evidence

- `AppBar` is a public named export with `size`, `flexible`, `titleAlignment`,
  `subtitle`, `navigationIcon`, `actions`, `scrollBehavior`, and
  `scrollContainer`. The package still has zero runtime dependencies,
  React/React DOM remain its only peers, and no export path, prop, or token was
  removed or renamed.
- The pin was verified rather than assumed: all eighteen upstream app-bar files
  hash identically at `a90df2fc…` and at `androidx-main` HEAD
  (`477f94858de4569261d2ba58329e928d2683b7eb`, 2026-07-24), extending the
  unified snapshot for a third consecutive task. Every one of the 153 pinned
  test cases was counted by extracting `@Test` methods from the fetched files.
- `AppBar.source.test.ts` freezes the eighteen blob identities; partitions
  `AppBarTokens` 6 read / 1 bottom-bar-read / 7 unread and the five tier files
  15/15 read; accounts for 121 in-scope current entries at parameter
  granularity, 16 dispositioned entries at composable granularity (7 to the
  Toolbars row, 9 to the overflow follow-up), and 10 deprecated entries; and
  freezes the 153 test cases partitioned 92/13/19/7/22 by disposition, plus six
  exclusions, five native-web adaptations, and five recorded anomalies —
  including `LeadingSpace`/`TrailingSpace` being shadowed by the hand-tuned
  4dp constant the code actually reads.
- The nine-file suite passes 76 focused tests across behavior, scroll coupling,
  accessibility, CSS, theme, SSR/hydration, and the ledger. The scroll suite
  drives jsdom scroll events through all three behaviors: the pinned swap both
  ways, enter-always hide/reveal/idle-snap/focus-reveal with fake timers, and
  exit-until-collapsed fraction math against the sourced ranges, the sourced
  easing curve (asserted equal to the primitive's own evaluation and below the
  diagonal), and the 0.5 semantics swap in both directions. Eleven compile-only
  type cases reject `flexible` on small, `subtitle`/`titleAlignment` on
  baseline two-row bars, `exitUntilCollapsed` on a single-row bar, open unions,
  children, a missing title, and an element where a ref is required.
- Two defects were found and fixed during execution rather than shipped:
  - **Every baseline medium/large bar was warned for a prop it never passed.**
    `titleAlignment` carried a destructuring default, so the invalid-prop check
    could never see "not given" — the same trap T45's completion evidence
    documents for `defaultValue`, now caught by the no-warning-for-valid-combos
    test instead of by a consumer.
  - **The scroll primitive dirtied resting markup at mount.** Its initial
    application wrote fraction 0 and offset 0px inline even on a page at rest,
    which the hydration test surfaced as a server/client innerHTML divergence.
    A page at rest now writes nothing — the stylesheet's resting defaults
    already express that state — while a page restored mid-scroll still applies
    its position at mount.
- The rendering audit gained its first probe that scrolls: it drives the
  playground's two inner scroll panels and asserts the 64px row, sticky
  pinning against the scrollport top, the on-scroll color swap and its return,
  the 152px resting height, fraction 1 with a fully collapsed expanded row and
  the crossed semantics threshold after a deep scroll, the collapsed title at
  full opacity, and full restoration at the top. It reports its own vacuity if
  either coupled bar is missing. Proven non-vacuous in both directions: seeding
  a zero collapse range and a suppressed color swap into the built stylesheet
  produced exactly the two expected findings, and restoring returned green. The
  probe's first draft also caught its own timing naivety — the return-leg color
  check ran mid-transition — which is recorded here because the fix (waiting
  out the effects transition) is load-bearing for anyone extending the probe.
- The token registry adds 17 App bar properties and emits 1,732 overall. The
  two consequential unread roles are recorded in the ledger, the provenance
  document, and ADR 0038 rather than silently dropped.
- `npm run verify` passes all 14 gates: 209 test files / 1,361 tests, 39
  conformant inventory entries, 39 documentation pages, 42 stylesheets, both
  packed consumer fixtures, and the site check at 38 demos (the icon subset
  regenerated for the example's `arrow_back`).
- Three bundle ceilings were raised with a recorded decision, each breached
  marginally by real component code (JS closure +0.5%, its gzip +0.2%, packed
  +1.7%): their baselines rebased to measured T46 output and ceilings restored
  to the ~12% headroom each artifact already encoded, per ADR 0038. The
  declaration and both stylesheet ceilings keep their existing values —
  measured at 99,035/109,000, 450,798/464,700, and 130,443/139,300, all inside
  their prior budgets.
- Catalog row 1 lands **Partial by design**: the behavior-owning
  overflow-action system is named in the row's remaining work, the bottom bars
  are dispositioned to row 35 with the roadmap row updated in this task, and
  the search app bar is recorded as row 25's source. Snapshot accounting moves
  to 28 Conformant + 3 Partial + 5 Planned.
- Publication remains outside T46. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.


---

## T47 — Material 3 Search family

Status: complete
Approved: 2026-07-24 (owner request: continue the composite tranche with
Search; scope reviewed and approved in discussion)
Completed: 2026-07-24

### Scope

Catalog row 25, Search, currently Planned with no coverage. This task ports the
family in full and the row lands **Conformant**.

The pinned source is `a90df2fc27e026b9ad2ed569f203a260c1041fab`, the reference
snapshot T44 adopted and T45/T46 extended. Verified, not assumed: all five
search files — `SearchBar.kt`, `SearchBarTokens.kt`, `SearchViewTokens.kt`,
`SearchBarTest.kt`, `SearchBarScreenshotTest.kt` — were fetched at that revision
and at `androidx-main` HEAD (`409acc1915f01da1855d63bb721e4635ec736f84`,
committed 2026-07-24). The implementation and both token files are
byte-identical. The two test files differ by exactly one line each —
`createComposeRule(StandardTestDispatcher())` became `createComposeRule()` —
which adds, removes, and renames no case, so the pin holds and the delta is
classified rather than re-pinned (the T44 rule). The ledger covers 64 pinned
cases, each counted by extracting `@Test` methods from the fetched files.

Two exports carry the family, split the way the source splits it:

- **`SearchBar`** — the bar and both expanded surfaces. The source's four
  `Expanded*SearchBar` composables are the cross product of the two axes the
  design site's own configuration table names — Style (contained, divided) and
  Layout (docked, full-screen) — so they become `appearance` and `layout` props
  rather than four exports. `contained` is the default because the design site
  recommends it and calls the alternative "not recommended"; `layout` defaults
  to `adaptive`, which is the guidance itself ("full-screen in compact windows
  to docked in larger window sizes"), resolved live at the 600px compact
  breakpoint `NavigationSuite` already uses.
- **`SearchAppBar`** — the search app bar specimen T46 dispositioned here from
  row 1. It wraps a `SearchBar` in app-bar chrome with `navigationIcon`,
  `actions`, and scroll coupling, exactly as the source's `AppBarWithSearch`
  composes `SearchBar` inside its own surface without touching a top app bar.

The genuinely new work is structural rather than a new primitive: this is the
first family to compose three existing mechanisms. The full-screen surface is
the native `<dialog>` lifecycle of ADR 0016; the docked surface is the anchored
overlay of ADR 0017 with a `computePosition` override placing the panel over
the collapsed bar's own box, which is where the source's popup goes
(`collapsedBounds.topLeft`); and the search app bar rides T46's
`useAppBarScroll`, which gains a `variablePrefix` option so a second host writes
its own custom-property names. Both expanded surfaces carry their own copy of
the field — as all four expanded composables re-render the caller's input slot
— and the in-page bar is made `inert` while one is open, so exactly one
combobox is ever focusable or exposed. That is also what makes the contained
docked scrim possible: a portalled scrim cannot be reliably escaped by an
in-flow element, because any ancestor stacking context wins.

Accessibility decisions, recorded in ADR 0039: the field is a `combobox` with
`aria-expanded`, `aria-controls`, and `aria-autocomplete="list"`, which is the
web's own form of the source's "Suggestions available" state description; the
hinted search text is the accessible name, as the accessibility page requires;
the results container gets no imposed role, because the specification says to
fill it with the list component; and the source's non-touch expansion rules
apply in every input mode, since the web has no touch-mode signal and a field
that took over the screen on plain Tab focus would be hostile.

Excluded with reasons: predictive back (an Android system gesture; the browser
owns its back affordance), window insets, the velocity fling settle (the shared
idle snap, as T46), the Compose animation specs (semantic motion roles),
soft-keyboard interception, reverse-layout scrolling (a lazy-list concern), and
the deprecated surface — the renamed `TopSearchBar`, the two
`expanded`/`onExpandedChange` composables with their hidden twins, three
`InputField` overloads, three hidden color factories, and the two-argument
`SearchBarColors` constructor.

No runtime dependency, peer dependency, or package export-path change. No token
is removed or renamed. Publication is a separate task.

### Expected files

- Added: `src/components/SearchBar/SearchBar.tsx`,
  `src/components/SearchBar/SearchAppBar.tsx`,
  `src/components/SearchBar/SearchBar.types.ts`,
  `src/components/SearchBar/SearchBar.css`,
  `src/components/SearchBar/index.ts`, `src/tokens/defaults/search-bar.ts`,
  `docs/components/SearchBar.md`, `playground/examples/SearchBar.example.tsx`,
  the mirrored `tests/components/SearchBar/*` suite and conformance record, and
  ADR 0039.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `src/internal/useAppBarScroll.ts` (the
  `variablePrefix` option), `docs/component-inventory.json`, `docs/SPEC.md`,
  `docs/ARCHITECTURE.md`, `docs/TOKEN_PROVENANCE.md`,
  `docs/MATERIAL_CATALOG_ROADMAP.md` (row 25 to Conformant; row 1's search
  specimen resolved), `docs/ACTIVE_TASK.md`, `tests/tokens/schema.test.ts`,
  `tests/tokens/css.test.ts`, `scripts/check-release.mjs`,
  `scripts/audit-rendering.mjs` (four Search probes),
  `playground/src/main.tsx`, `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`,
  the vendored icon subset (`account_circle`).

`site/content/site.ts` was expected to change and did not: it enumerates routes
from the inventory, so a new conformant component reaches the site without
touching it.

### Acceptance checks

- The executable ledger freezes all five pinned blob identities and the two
  HEAD test blobs; partitions all 28 generated declarations across
  `SearchBarTokens` (7 read / 8 unread) and `SearchViewTokens` (3 read / 10
  unread); accounts for 197 current entries at parameter granularity and 14
  deprecated ones; freezes all 64 pinned test cases; and records every
  exclusion, adaptation, and anomaly with its reason.
- Both styles and both layouts render their sourced output: the 56px
  full-corner field, the divided treatment's transparent expanded field with a
  divider, the contained treatment's filled field against its own backdrop, the
  docked drop-down's 2px gap and 12px corner, the 240px minimum and the
  two-thirds/one-half screen ratios, and the squared-off full-screen surface.
- Expansion follows the sourced triggers (pointer activation, a query that
  grew, the down key) and never plain focus; the down key while expanded moves
  focus into the results; Enter reports the search and leaves the results
  showing; Escape collapses and returns focus.
- TypeScript rejects an open appearance, an open layout, a non-string query,
  `value`/`defaultValue`/`onChange`/`type` on the field, a header ref, and
  `exitUntilCollapsed` on a search app bar.
- Light/dark, scoped token overrides, the portal theme scope, RTL, forced
  colors, reduced motion, SSR, hydration, public exports, inventory,
  documentation, example, and packed consumers agree.
- `npm run verify` passes.
- Because this task adds component geometry and interaction-driven layout:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes with probes that expand a real search bar in both layouts and resize
  the viewport across the adaptive breakpoint, and the probes are proven
  non-vacuous.

### Completion evidence

- `SearchBar` and `SearchAppBar` are public named exports with `query`,
  `expanded`, `onSearch`, `placeholder`, `leadingIcon`, `trailingIcon`,
  `avatar`, `appearance`, `layout`, and — on the app bar — `navigationIcon`,
  `actions`, `scrollBehavior`, and `scrollContainer`. The package still has zero
  runtime dependencies, React/React DOM remain its only peers, and no export
  path, prop, or token was removed or renamed.
- The pin was verified rather than assumed: `SearchBar.kt` and both token files
  hash identically at `a90df2fc…` and at `androidx-main` HEAD
  (`409acc1915f01da1855d63bb721e4635ec736f84`, 2026-07-24), extending the
  unified snapshot for a fourth consecutive task. The two test files' one-line
  dispatcher change is frozen in the ledger by its own HEAD blob hashes, so the
  classification cannot silently become a real delta.
- `SearchBar.source.test.ts` freezes the five pinned blob identities; partitions
  all 28 generated declarations 10 read / 18 unread across the two files;
  accounts for 197 current entries and 14 deprecated ones; freezes the 64 test
  cases; and records seven exclusions, eight native-web adaptations, and seven
  anomalies — including that `ContainerElevation` is Level3 while both
  `SearchBarDefaults` elevations are Level0, so a search bar ships flat, and
  that the unread 72dp `FullScreenHeaderContainerHeight` is nonetheless composed
  exactly by 8 + 56 + 8.
- The eight-file suite passes 100 focused tests across behavior, expansion,
  the app bar and its scroll coupling, accessibility, CSS, theme, SSR/hydration,
  and the ledger. The expansion suite drives both surfaces: `showModal()` in a
  compact window, the portalled panel above it, the live swap between them when
  the window crosses the breakpoint, focus and caret transfer into the expanded
  field, the in-page bar's inertness, the down key into the results, the native
  `close` event as the single path back, outside-press dismissal, and focus
  return. Thirteen compile-only type cases reject open unions, the field's own
  `value`/`defaultValue`/`onChange`/`type`, a header ref, and a two-row scroll
  behavior on a search app bar.
- Two defects were found and fixed during execution rather than shipped:
  - **Crossing the adaptive breakpoint while expanded collapsed the bar.** The
    layout swap closes the full-screen dialog, and the native `close` listener
    read that as a dismissal. It now ignores the one close that is a change of
    surface rather than a dismissal — caught by the test that resizes the
    window mid-expansion, which is exactly the case a jsdom-only suite would
    have missed.
  - **The docked-position probe compared a stale rectangle.** It measured the
    anchor before the click that scrolls it into view, so the first run reported
    a panel opening 10,000px from its field. The probe now measures the in-page
    bar after expansion, in the same evaluation as the panel.
- The rendering audit gained four Search probes: resting geometry (the 56px
  field, its full-corner clamp, the 720px maximum, the 30px avatar), the pinned
  search app bar's scroll coupling including the field's own scrolled-color
  handoff and both return legs, docked expansion (the panel landing on the
  field's own box at its width, the divided container's 28px corners and
  divider, no scrim), contained expansion (the 2px gap, the 12px drop-down
  corner, a viewport-covering scrim at real opacity), and the adaptive swap
  itself — the viewport is resized to 420px and the same field must expand
  full-screen instead of docking. Every probe reports its own vacuity if what it
  measures is absent. Proven non-vacuous in both directions: seeding a zeroed
  drop-down gap and a suppressed scrolled-field color into the built stylesheet
  produced exactly the two expected findings, and restoring returned green.
- The token registry adds 30 Search properties and emits 1,762 overall. Ten are
  the generated roles the source reads; two more — the avatar pair and the
  focus-ring color — are unread upstream and registered anyway against rendered
  read paths, the bounded exception ADR 0039 records. The remaining sixteen
  unread roles are recorded in the ledger and the provenance document, not
  registered.
- `npm run verify` passes all 14 gates: 217 test files / 1,461 tests, 40
  conformant inventory entries, 40 documentation pages, 43 stylesheets, both
  packed consumer fixtures, and the site check at 39 demos (the icon subset
  regenerated for the example's `account_circle`).
- No bundle ceiling was breached, so none was raised: JS closure
  413,524/444,300 and its gzip 72,334/77,500, declarations 103,510/109,000 and
  24,394/24,800 gzip, full CSS 461,001/464,700 and 50,200/50,500 gzip, token
  CSS 132,306/139,300, packed package 419,164/449,700. The stylesheet ceilings
  are now within 1% of their limits, so the next family task should expect to
  rebase them.
- Catalog row 25 moves from Planned to **Conformant**, and row 1's "Search app
  bar" specimen now has an implementation — that row stays Partial for its own
  reason, the behavior-owning overflow-action system. Snapshot accounting moves
  to 29 Conformant + 3 Partial + 4 Planned.
- Publication remains outside T47. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.

## T48 — Material 3 Carousel family

Status: complete
Approved: 2026-07-25 (owner request: continue the composite tranche with
Carousel; scope reviewed and approved in discussion, including all six official
layouts and the data-driven `items` API)
Completed: 2026-07-25

### Scope

Catalog row 7, Carousel, currently Planned with no coverage. This task ports the
family in full and the row lands **Conformant**.

The pinned source is `a90df2fc27e026b9ad2ed569f203a260c1041fab`, the reference
snapshot T44 adopted and T45/T46/T47 extended. Verified, not assumed: all
nineteen carousel files — nine implementation files (`Arrangement.kt`,
`Carousel.kt`, `CarouselItemScope.kt`, `CarouselState.kt`, `KeylineList.kt`,
`KeylineSnapPosition.kt`, `Keylines.kt`, `MultiAspectCarousel.kt`,
`Strategy.kt`) and ten test files — were fetched at that revision and at
`androidx-main` HEAD (`25daaa71c1e9309a7f0d7df1bde73c6d2d5ef6d7`, committed
2026-07-24). Twelve are byte-identical. Seven differ non-substantively: four
implementation files gained Kotlin explicit-API `public` modifiers plus two
explicit return types on `CarouselDefaults.MinSmallItemSize`/`MaxSmallItemSize`,
and three test files carry the same one-line
`createComposeRule(StandardTestDispatcher())` → `createComposeRule()` change
T47 already classified. No API is added, removed, or renamed, so the pin holds
and the delta is classified rather than re-pinned (the T44 rule). The ledger
covers 88 pinned test cases, each counted by extracting `@Test` methods from the
fetched files.

Verified by listing `commonMain/.../material3/tokens/` at the pinned revision:
**no `CarouselTokens.kt` exists.** Carousel is the first family in this library
with no generated token file at all. Its registry therefore derives from two
sources that are both first-party: `CarouselDefaults` for the numbers the
implementation reads (`MinSmallItemSize` 40dp, `MaxSmallItemSize` 56dp,
`AnchorSize` 10dp, `MediumLargeItemDiffThreshold` 0.85) and the design
specification's own measurement tables for the ones only the design owns (the
28dp item corner, the 16/8/8dp multi-browse and hero paddings, the uncontained
leading-only padding, the full-screen 0dp/16dp pair, and the Surface container).
ADR 0040 records that provenance exception.

One export carries the family. The source's three `Horizontal*Carousel`
composables are thin wrappers over one internal `Carousel` that differ in
exactly one argument — the keyline function — so they become a `layout` prop
rather than three exports, the same reduction ADR 0037 made for bottom sheets
and ADR 0039 for search. `layout` spans all six layouts the design site's own
specs page enumerates: `multiBrowse` (default), `uncontained`, `multiAspect`,
`hero`, `centeredHero`, and `fullScreen`.

The genuinely new work is a real port of the layout engine rather than a new
primitive. Five layouts run the pinned keyline engine — `Arrangement`,
`KeylineList`, `Keylines`, `Strategy`, `KeylineSnapPosition` — ported to
TypeScript, and `multiAspect` runs the second, aspect-ratio-driven engine from
`MultiAspectCarousel.kt`. The web substitutions:

- **A native scroll container replaces Pager.** Items lay out end-to-end at the
  focal size, exactly the size Pager gives every page, so touch, trackpad,
  momentum, keyboard scrolling, RTL, and scrollbar accessibility are the
  browser's rather than reimplemented.
- **CSS scroll-snap replaces the three `flingBehavior` factories.**
  `getSnapPositionOffset` maps exactly onto per-item `scroll-margin-inline-start`
  with `scroll-snap-align: start`, so keyline snapping — including the start and
  end shift steps — is native. `PagerSnapDistance.atMost(1)` has no web
  equivalent because the browser owns fling distance; `scroll` exposes the design
  site's own two named behaviors (`snap`, default for every layout but
  `uncontained`, and `free`, which the site recommends there).
- **Masking is computed in JS, not CSS.** `animation-timeline: view()` would
  remove the scroll handler, but it is outside the pinned Chrome 120 / Firefox
  121 / Safari 17.2 baseline, so the interpolated keyline is resolved per frame
  and applied as `clip-path: inset()` plus `translate`, which is what
  `placeWithLayer(clip = …, translationX = …)` does. Writes are imperative for
  the reason `useAppBarScroll` already establishes: a React state update per
  frame would re-render every item to change one custom property.
- **`carouselItemDrawInfo` becomes CSS custom properties** plus a
  `data-m3e-size` bucket of `large`/`medium`/`small` on each item, so the
  specification's own adaptive-content rule — large shows the title, medium hides
  it, small abbreviates the label — is expressible in CSS without a per-frame
  React render. The `maskClip`/`maskBorder`/`rememberMaskShape` modifier trio is
  excluded: the component clips, and a consumer modifier API has no web analogue.

Accessibility decisions, recorded in ADR 0040: there is no ARIA `carousel` role,
so `Role.Carousel` and the design site's "container role" both resolve to the
APG carousel pattern — the container is a `role="group"` with
`aria-roledescription="carousel"` and each item a `role="group"` with
`aria-roledescription="slide"` labelled "N of M", which is literally the site's
"the label reads out the total amount of items and the current item in focus".
Actionable items are real `button`/`a` elements, so Space/Enter activation and
the browser's own scroll-into-view on focus are native, satisfying "Tab moves to
the next carousel item". Left/Right (logical), Home, and End move by item; Up
and Down are deliberately not intercepted, because the site's "use up and down
to leave the carousel" is a TalkBack idiom and on the web leaving is Tab. The
container takes a tab stop only when no item is actionable, because at this
browser baseline a scroll container is not keyboard-reachable otherwise. Under
`prefers-reduced-motion: reduce` masking is switched off entirely — every item
at focal size, no clip, no parallax, snapping kept — which is what the
accessibility page describes.

The accessibility page's own requirement on vertically-scrolling pages, a
**"Show all" button** below the carousel (or a header arrow), is delivered as a
tested recipe composing public `Button`/`IconButton`, matching the pinned
`CarouselWithShowAllButtonSample`. It adds no export.

Excluded with reasons: predictive back and window insets (Android system
concerns), the Compose animation specs and `rememberSplineBasedDecay` (semantic
motion roles; the browser owns fling), `CarouselState.Saver` (Android instance
state), `Modifier.carouselItem`'s debug keyline overlay (a development aid), and
the `CarouselItemScope` modifier trio above.

No runtime dependency, peer dependency, or package export-path change. No token
is removed or renamed. Publication is a separate task.

### Expected files

- Added: `src/components/Carousel/Carousel.tsx`,
  `src/components/Carousel/Carousel.types.ts`,
  `src/components/Carousel/Carousel.css`,
  `src/components/Carousel/index.ts`,
  `src/components/Carousel/arrangement.ts`,
  `src/components/Carousel/keylines.ts`,
  `src/components/Carousel/strategy.ts`,
  `src/components/Carousel/multiAspect.ts`,
  `src/components/Carousel/useCarouselMask.ts`,
  `src/tokens/defaults/carousel.ts`, `docs/components/Carousel.md`,
  `playground/examples/Carousel.example.tsx`, the mirrored
  `tests/components/Carousel/*` suite and conformance record, and ADR 0040.
- Modified: `src/components/index.ts`, `src/styles/styles.css`,
  `src/tokens/defaults/index.ts`, `docs/component-inventory.json`,
  `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/TOKEN_PROVENANCE.md`,
  `docs/WEB_DEVIATIONS.md`, `docs/MATERIAL_CATALOG_ROADMAP.md` (row 7 to
  Conformant), `docs/ACTIVE_TASK.md`, `docs/bundle-budgets.json` (T47 recorded
  both stylesheet ceilings within 1% of their limits), `tests/tokens/schema.test.ts`,
  `tests/tokens/css.test.ts`, `scripts/check-release.mjs`,
  `scripts/audit-rendering.mjs`, `playground/src/main.tsx`,
  `playground/src/playground.css`.
- Generated: `docs/SUPPORTED_COMPONENTS.md`, `site/demos/registry.tsx`, and the
  vendored icon subset if the example needs a new symbol.

### Acceptance checks

- The executable ledger freezes all nineteen pinned blob identities and the
  seven HEAD blobs that differ; records that no generated token file exists;
  accounts for every current and deprecated first-party declaration at
  parameter granularity; freezes all 88 pinned test cases; and records every
  exclusion, adaptation, and anomaly with its reason.
- The ported engine reproduces the pinned host tests: all 62 cases from
  `ArrangementTest`, `KeylineTest`, `StrategyTest`, `MultiBrowseTest`,
  `UncontainedTest`, `CenteredHeroTest`, and `KeylineSnapPositionTest` pass
  against the TypeScript port with the upstream expected values, including the
  exact offset arrays.
- All six layouts render their sourced output: the multi-browse
  large/medium/small arrangement, uncontained's cut-off trailing item and
  half-medium leading anchor, hero's one-large-one-small, centered hero's
  two small items around a centred large one, full-screen's single
  edge-to-edge vertically scrolling item, and multi-aspect's per-item aspect
  ratios with the sourced mask intensity.
- Snapping, keyboard movement, activation, the size buckets, reduced motion,
  and RTL behave as recorded.
- TypeScript rejects an open layout, an open scroll mode, a non-array `items`,
  `aspectRatio` outside `multiAspect`, and `preferredItemWidth` on a layout that
  does not take one.
- Light/dark, scoped token overrides, RTL, forced colors, reduced motion, SSR,
  hydration, public exports, inventory, documentation, example, and packed
  consumers agree.
- `npm run verify` passes.
- Because this task adds component geometry and scroll-driven layout:

  ```bash
  npm run build && npm run playground:build
  M3E_CHROMIUM_PATH=<chromium binary> npm run audit:rendering
  ```

  passes with probes that scroll a real carousel in each layout and measure the
  resulting masks, and the probes are proven non-vacuous.

### Completion evidence

- `Carousel` is a public named export with `items`, `layout`, `scroll`,
  `itemSpacing`, `currentItem`/`defaultCurrentItem`/`onCurrentItemChange`, and the
  per-layout `preferredItemWidth`, `itemWidth`, `maxItemWidth`,
  `minSmallItemWidth`, and `maxSmallItemWidth`. Items carry `key`, `content`,
  `label`, `onActivate`, `href`, `disabled`, and — in the multi-aspect layout —
  `aspectRatio`. The package still has zero runtime dependencies, React and React
  DOM remain its only peers, and no export path, prop, or token was removed or
  renamed.
- The pin was verified rather than assumed: all nineteen carousel files were
  fetched at `a90df2fc…` and at `androidx-main` HEAD
  (`25daaa71c1e9309a7f0d7df1bde73c6d2d5ef6d7`, 2026-07-24), extending the unified
  snapshot for a fifth consecutive task. Twelve are byte-identical; the seven that
  differ do so by Kotlin explicit-API `public` modifiers, four explicit return
  types, and the `createComposeRule()` change T47 classified. All seven HEAD blob
  hashes are frozen in the ledger, so the classification cannot silently become a
  real delta.
- Verified by listing the generated tokens directory at both revisions: **no
  `CarouselTokens.kt` exists**. The registry is sourced instead from
  `CarouselDefaults` (the four numbers the implementation reads) and the design
  specification's measurement tables (the eight values only the design owns), the
  provenance exception ADR 0040 records and `TOKEN_PROVENANCE.md` states.
- **All 62 pinned host cases pass against the ported engine at their upstream
  expected values**, including the exact offset arrays
  (`[-101, 93, 287, 481, 675]`, `[-13, 61, 223, 417, 579, 676, 740, 781]`, the
  snap-position arrays). They passed on the first run of the finished port, which
  is the evidence that the arrangement math is the source's rather than a
  reconstruction. One case needed a documented divergence:
  `roundToNearestStep`'s tie sits exactly on a float boundary and lands at
  0.50000006 in the source's `Float` against 0.4999999999999999 in a double, so
  the port compares with a tolerance to keep the sourced tie-breaking rather than
  letting it depend on precision.
- The nine-file suite passes 156 focused tests across the two engine suites,
  behavior, accessibility, CSS, theme, SSR/hydration, and the ledger. Twenty-two
  compile-only type cases reject an open layout, an open scroll mode, a missing
  or misplaced width prop, `aspectRatio` outside the multi-aspect layout, a
  non-array `items`, a keyed `currentItem`, an overridden `role`, and children.
- Two defects were found by the browser audit and fixed rather than shipped, both
  invisible to jsdom:
  - **The mask translation was moving each item's scroll-snap area.** A transform
    is part of an element's snap area, so mandatory snapping chased a target the
    mask kept moving: a carousel that had never been touched rested at 15px
    instead of 0, and its first item painted at the container edge instead of the
    specified 16px leading padding. The item box is now purely layout and snap
    area, and the mask, translation, and paint moved to a surface box inside it,
    with a third media box for the multi-aspect parallax to move within the mask.
  - **The multi-aspect layout had no leading padding.** It runs no keyline
    strategy, so there was nothing for the specified 16dp to be folded into; it is
    now real `padding-inline-start` plus the matching `scroll-padding`, the one
    layout where that is correct. A second, related fix: the multi-aspect engine
    reads each item's `offsetLeft` as its position in the scroll content, which is
    only true when the scroller is the offset parent, so the container now
    establishes one.
- The rendering audit gained five Carousel probes: the arrangement (items laid
  out at the focal size, the first item inset by the specified leading padding,
  centred masks that never grow towards the container edge, an untransformed snap
  area, no overrun of a contained layout), snapping (a declared snap type, an
  untouched carousel resting exactly on its first snap position, a released scroll
  settling on a keyline, masks following it, and the uncontained layout not
  snapping), the full-screen layout (block-axis snapping, an edge-to-edge item, a
  block scroll that moves and an inline one that does not), the multi-aspect
  layout (rendered ratios matching declared ones, widths that actually differ, the
  real leading padding, a non-zero parallax on the media box under a mask), and
  the adaptive-content rule (all three buckets present, and a medium item hiding
  its title while a small item hides both). Every probe reports its own vacuity.
  Proven non-vacuous in both directions: seeding a suppressed mask, the original
  snap-area translation, and a defeated adaptive-content rule into the built
  stylesheet produced exactly the expected findings each time — including the
  10px snap drift the real defect caused — and restoring returned green.
- The token registry adds 21 Carousel properties and emits 1,783 overall. Four
  are read by the layout engine in JavaScript and deliberately absent from the
  stylesheet, which `Carousel.css.test.ts` enforces so no value has two sources
  of truth.
- `npm run verify` passes all 14 gates: 225 test files / 1,618 tests, 41
  conformant inventory entries, 41 documentation pages, 44 stylesheets, both
  packed consumer fixtures, and the site check at 40 demos.
- **Bundle ceilings were rebased**, which T47 predicted would be needed. Carousel
  is the largest single component in the library because it ports a layout
  engine: JS closure 474,137 bytes and 84,387 gzipped, up about 60kB and 12kB
  from T47. Five ceilings were breached and each was raised by the headroom it
  already had (about 12%); `dist/tokens.css` was not breached, so its ceiling did
  not move. Final measurements against the new budgets: JS 474,137/530,600 and
  84,387/94,500 gzip, declarations 109,667/125,400 and 25,881/29,200 gzip, full
  CSS 468,064/523,900 and 51,185/57,400 gzip, token CSS 133,408/139,300, packed
  package 472,108/527,800.
- A post-completion feel audit against the pinned source (requested after the
  first close-out) confirmed rest geometry, settle trajectories, and per-frame
  gap pinning in a real browser, and fixed two latent defects before anything
  was committed: the `itemSpacing` prop now reaches the flex `gap` the items are
  actually laid out with, not only the engine's arrangement math; and the
  full-screen layout's main-axis padding is no longer real DOM padding, because
  the strategy already folds `full-screen-padding` into its keylines and snap
  offsets (dormant while that token is `0px`, wrong under any theme that raises
  it).
- Catalog row 7 moves from Planned to **Conformant** across all six official
  layouts, so the family needs no follow-up task; its `Show all` accessibility
  recipe is owed to tranche R alongside the bottom-sheet scaffold. Snapshot
  accounting moves to 30 Conformant + 3 Partial + 3 Planned. The composite tranche
  now has Date pickers, Side sheets, and Time pickers left.
- Publication remains outside T48. The working package stays `1.1.0`; a version
  and registry action require a separately approved release task.

---

## T49 — Real stock photography for the Carousel demo

Status: complete
Approved: 2026-07-25 (owner request: prepare the documentation site for
deploy, using stock images for the carousel demo instead of the placeholders)
Completed: 2026-07-25

### Scope

`playground/examples/Carousel.example.tsx` is the single example both the
playground and the documentation site render (`site/ui/DemoFrame.tsx` imports
`playground/src/playground.css` directly, and `site/demos/registry.tsx`
imports the example itself, so the two never diverge). Its item content was a
deterministic CSS gradient per "album", chosen so the rendering audit needed
no network asset. A gradient reads as a placeholder on a public site; the
carousel is the one component whose whole point is showing photographic
content, so this task replaces the ten gradients with ten real photographs.

The network-asset constraint stays intact rather than being dropped: the
photos are downloaded once (Unsplash-licensed, via Picsum, free for commercial
use, no attribution required, redistribution permitted) and committed as local
`.webp` files, not hotlinked. The example still renders with no runtime
network request, so `npm run audit:rendering` measures the same pixels on
every run exactly as before.

Both build tools need the same files at the same URL, so the images are
duplicated under `playground/public/images/carousel/` (served by Vite at
`/images/carousel/*`) and `site/public/images/carousel/` (served by Next's
static export at the same path) rather than imported as bundler-specific
asset modules — a plain `<img src="/images/carousel/<name>.webp">` resolves
identically in both, with no asset-import type declarations or bundler-loader
differences to keep in sync.

Each photo was hand-picked from Picsum's catalog to loosely match its existing
fictional "album" title (`Coastal Static` → a misty rocky coastline, `Winter
Sessions` → a snowed-in rooftop skyline, `Last Train` → a tunnel underpass,
and so on) so the demo still reads as a coherent set, not ten unrelated stock
photos. Images are 1280×1280 WebP at quality 78 (~1.3MB for all ten), small
enough that a demo page stays light while still sharp at the full-screen
layout's edge-to-edge width.

A caption-legibility scrim (`linear-gradient` under the caption only, via
`:has()`, so the caption-less multi-aspect row stays undarkened) was added
because the original white-text-on-gradient combination assumed enough
contrast; an arbitrary photo does not guarantee that on its own.

### Expected files

- Modified: `playground/examples/Carousel.example.tsx` (gradient covers →
  `<img>` covers), `playground/src/playground.css` (`.carousel-example__cover`
  layering, new `.carousel-example__photo`, scoped scrim).
- New: 10 `.webp` files each under `playground/public/images/carousel/` and
  `site/public/images/carousel/` (both new directories).
- No library source, token, or test changes: this is example content only,
  and no test asserts on the gradient.

### Acceptance checks

- `npm run verify` passes all 14 gates with unchanged bundle-size budgets
  (playground/site assets are not part of the published package).
- `npm run audit:rendering` still passes clean against a real Chromium.
- `npm run site:build` produces a clean static export; `npm run check:site`
  passes; the exported `site/out/components/Carousel/index.html` references
  all ten images, and the files exist under `site/out/images/carousel/`.
- Visual check in a real browser (playground preview and the exported site
  output, screenshotted directly) confirms every row — multi-browse, hero,
  centered-hero, uncontained, multi-aspect, full-screen, show-all — renders
  its photo with a legible caption and correct corner/clip geometry.

### Completion evidence

- `npx vitest run tests/components/Carousel`: 157/157 passed, unaffected.
- `npm run verify`: 14/14 gates passed. Bundle budgets unchanged from T48
  (474,137/530,600 JS, 84,387/94,500 gzip, 468,064/523,900 CSS, packed package
  472,108/527,800) — confirming example/demo assets carry no package weight.
- `npm run audit:rendering`: passed clean, same message as T48.
- `npm run site:build`: Next 16.2.10 production build succeeded, all 58 routes
  generated including `/components/Carousel`; `npm run check:site` passed (41
  conformant components, 40 demos, export map respected).
- Screenshotted both the Vite playground preview and the actual
  `site/out` static export in a real browser: all ten photos render at the
  correct crop and corner radius per layout, captions stay legible, and the
  multi-aspect row's uncaptioned clips are correctly left undarkened.

### Not done

- No attribution file was added; the Unsplash license this task relied on
  does not require one. The sourcing rationale lives as a comment in
  `Carousel.example.tsx` for a future maintainer, not a separate NOTICES file.
- General deploy-readiness beyond this: `vercel.json` already points
  `buildCommand`/`outputDirectory` at `site:build`/`site/out` correctly (T35
  fixed the last deployment break), and this task found nothing else blocking
  a deploy.

---

## T50 — The carousel mask discards the item shape

Status: complete
Approved: 2026-07-25 (owner report, with a screenshot and a reference to
m3.material.io/components/carousel/overview: "our carousel has squared shapes,
not sure if the tokens are being properly followed")
Completed: 2026-07-25

### Scope

A visible T48 conformance defect, reported against the real M3 reference: focal
items rendered with their 28dp corners, but **every masked item painted
hard-square**. The owner's hypothesis was a token fault. It was not — the
tokens are correct and the mask was throwing their value away.

`.m3e-carousel__item-content` carries `border-radius:
var(--m3e-comp-carousel-item-shape)` *and* `clip-path: inset(...)`. `inset()`
takes an optional `round <border-radius>`; without it the clip is a
sharp-cornered rectangle, and it cuts straight through the `border-radius`.
Wherever the mask cut the box the corners were square, so a heavily masked item
was square on all four.

The source is unambiguous about the intent.
`CarouselItemScope.rememberMaskShape` (pinned revision) builds:

```kotlin
val rect = carouselItemDrawInfo.maskRect.intersect(size.toRect())
addOutline(shape.createOutline(rect.size, direction, density))
translate(Offset(rect.left, rect.top))
```

The item shape is created **at the mask rect's size** and translated to the
mask's origin — so a masked item is a rounded rectangle *of the clipped size*,
carrying its full corner radius on all four corners. The corners travel with
the mask instead of being sliced off by it. `inset(<insets> round <radius>)` is
exactly that, and `Modifier.clip(Outline.Rectangle(maskRect))` in `Carousel.kt`
is only the outer layer clip; the rounding belongs to the content's mask shape,
which is the part this stylesheet had not expressed.

Tokens verified rather than assumed: `item-shape` is registered as a `$ref` to
`sys.shape.corners.cornerExtraLarge`, and the emitted CSS resolves
`--m3e-comp-carousel-item-shape` → `--m3e-sys-shape-corner-extra-large` →
`28px`, matching the specification's 28dp item corner. No token changed.

### Expected files

- Modified: `src/components/Carousel/Carousel.css` (add `round` to all three
  mask declarations — inline, inline-RTL, and block — plus the comment
  recording why the mask is rounded),
  `tests/components/Carousel/Carousel.css.test.ts` (new contract test),
  `scripts/audit-rendering.mjs` (new real-browser mask-shape probe),
  `docs/bundle-budgets.json` (baselines only).
- No token, TypeScript, or public-surface change: the shape was always
  registered and always correct.

### Acceptance checks

- All three mask declarations carry `round var(--m3e-comp-carousel-item-shape)`,
  asserted per declaration rather than once for the file.
- The rendering audit fails when the `round` component is withdrawn from the
  built stylesheet, and passes when it is restored.
- `npm run verify` passes all 14 gates.

### Completion evidence

- `npm run verify`: 14/14 gates, **225 test files / 1,619 tests** (one added).
- The CSS contract test matches to each declaration's `;` rather than the first
  `)` — the first `)` closes the nested `var()`, and an earlier draft of the
  test passed vacuously against a truncated match until that was corrected.
- The audit probe reads the **computed** `clip-path`, so a theme whose shape
  role fails to resolve fails the probe too, not only a missing keyword. Proven
  non-vacuous by withdrawing `round` from all three declarations in
  `playground/dist/assets/*.css` and re-running: it reported `Carousel mask
  shape: a masked item clips with no round component: inset(0px 1.33333px)`,
  and restoring returned the audit to green.
- `npm run audit:rendering` passes clean against the fixed build.
- Bundle: `dist/styles.css` 468,064 → **468,190** bytes (51,185 → 51,190
  gzipped) and the packed tarball 472,108 → **472,351**, all far inside
  unchanged ceilings. Baselines updated; no ceiling moved.
- Screenshotted narrow + dark, framed as the owner's report was: every masked
  item now carries its full corner radius.

### Not done

- **The motion physics gap is untouched and still open.** Investigated in the
  same session and measured, so it is not re-litigated later: `scroll-snap-stop:
  always` — the only native CSS counterpart to
  `singleAdvanceFlingBehavior`'s `PagerSnapDistance.atMost(1)` — does **not**
  work. Measured in real Chromium: discrete wheel 3.01 items with and without
  it (no effect), CDP mouse gesture likewise, CDP touch fling only 5.19 → 4.00
  (not 1). A JS spring prototype (K=400, critically damped, own float state
  because `scrollLeft` is integer-quantized and stalls an integrator that reads
  it back) reproduced it exactly: 1.000 items per fling, 0.0000px settle error,
  zero overshoot, zero reversals. Adopting it is an ADR-level decision — it
  trades native compositor scrolling and adds wheel interception — and awaits
  owner direction.
- Separately measured and **cleared**: the mask itself is fluid. One native snap
  animation ran 41 frames/339ms with 0 frames over 20ms, the mask updating on
  35 of them, and fully-onscreen painted-width changing a median 2.04px/frame;
  `--m3e-carousel-item-size` and every `offsetWidth` stayed constant, so
  `layoutPass()` is correctly not running per frame. The residual "snapping"
  feel is the UA smooth-scroll ease-out front-loading movement (40px in the
  first frame, tapering to sub-pixel), not a paint or geometry defect.

---

## T51 — Porting the settle: attempted, reverted

Status: reverted
Approved: 2026-07-25 (owner, after three rounds on the motion: "More than the one
at a time thing, what worries me is that the animation is snapping, not fluid…
Maybe the original implementation has answers." Scope proposed as wheel-only on
the inline snapping layouts and approved: "Yes, let's go.")
Reverted: 2026-07-25 (owner, on trying it: "Feels terrible. The previous version
felt much better. It was just stuttering.")

### What was built

`multiBrowse`, `hero`, and `centeredHero` with `scroll="snap"` intercepted `wheel`
and animated the scroll offset with the source's own settle spec — a closed-form
mass-1 critically damped spring at `Spring.StiffnessMediumLow`. It met every
acceptance check it was given: measured in Chromium, one flick advanced **1.00**
keylines against ~4.2 with native snapping, landing within 1px, with zero
overshoot and zero direction reversals over 26 frames / ~276ms. The audit probe was
proven non-vacuous in both directions.

### Why it was reverted anyway

The metric was right and the premise was wrong. `singleAdvanceFlingBehavior`
governs the **ballistic phase** of a touch gesture — what happens after the finger
leaves. The direct-manipulation phase before it still tracks the finger 1:1.
Intercepting `wheel` replaced *both* phases with a discrete one-item advance, and a
Mac trackpad's two-finger swipe is a continuous gesture, not a fling: calling
`preventDefault()` on it meant the content no longer followed the fingers at all.
Momentum events after the swipe then fell inside the 140ms flick latch and did
nothing. The result was a carousel that could not be scrubbed — accurate
single-advance, and worse to use than the browser's overshoot.

No amount of tuning the quiet-gap window fixes that, because the defect is
categorical: the gesture being intercepted is not the gesture the source's fling
behavior describes.

### What was kept

Nothing from the settle. The T50 mask-shape fix is independent and stays.

The measurements are kept in ADR 0040's decision-4 record and in
`Carousel.conformance.md` rather than being discarded, because they are what makes
the deviation defensible rather than assumed:

- `scroll-snap-stop: always` — the only native CSS property expressing "do not pass
  a snap point" — **does not work**: discrete wheel 3.01 items with and without it,
  synthesised mouse gesture the same, synthesised touch fling only 5.19 → 4.00
  rather than 1.
- No CSS controls the snap settle's curve or duration; `scroll-behavior` governs
  only programmatic and keyboard scrolls.
- The snap *decision* is already conformant: a no-fling drag released at 35% of an
  item yanks back to 0 and at 65% forward to the next keyline, and that 50%
  threshold is the source's own `snapPositionalThreshold = 0.5f` default.
- The mask is not the problem: a 1px-resolution sweep with snapping disabled found
  **zero visible discontinuities** across the three layouts, per-pixel painted-width
  change median 0.17–0.94 and max 2.2, with `--m3e-carousel-item-size` and every
  `offsetWidth` constant throughout.

### What is still open

The owner's remaining complaint — "it was just stuttering" — is untouched by any of
this and is the actual defect worth chasing. It is a frame-cost question, not a
physics one, and it is unproven which of these is responsible:

- Per-frame `clip-path` animation is a main-thread repaint, not a compositor
  operation, and T49 replaced cheap CSS gradients with 1280×1280 WebP photos that
  are displayed at roughly 186–820px wide. That is a large over-decode being
  repainted every frame.
- The mask trails the scroll offset by one frame, because `paint()` is scheduled
  from the scroll event rather than computed with the offset that produced it.

Neither has been measured under a CPU throttle, which is what would tell them
apart. A profile comes before a fix this time.

---

## T52 — The demo stage was twice Material's carousel width

Status: complete, then **withdrawn by T53** — the cap it added has been removed.
Its measurements stand; its premise that Material's arrangements are phone-width
patterns does not. Read T53 before acting on anything below.
Approved: 2026-07-25 (owner, after localising the motion defect themselves:
"After half, there's a different animation where the frame closes. This seems to
be autonomous from the first sliding animation. So 2 different animations don't
feel smooth, like, cohese." Then: "Let's try the fix.")
Completed: 2026-07-25

### Scope

The motion complaint that survived T50 and outlasted the reverted T51 was not in
the engine at all. It was the width the demo gave the component.

The source computes an item's mask from `interpolatedKeyline.size` and its
translation from `interpolatedKeyline.offset - unadjustedCenter`, `lerp`-ing
between **adjacent** keylines. So whenever two neighbouring keylines share a
size, the mask rate is exactly zero across that whole stretch: the item slides
without resizing, and the frame closes only once the next pair differs. That is
the "two autonomous animations" the owner described, and it is a property of the
arrangement, not of the port.

Which arrangement you get depends entirely on the width. Measured from the ported
strategy, multi-browse with a 186px preferred item and 8px spacing:

| container | keyline sizes | consecutive same-size keylines |
| --- | --- | --- |
| 360px | `10, 186, 118, 40, 10` | 1 |
| 380px (the pinned `MultiBrowseTest` fixture) | `10, 186, 122, 56, 10` | 1 |
| 400px | `10, 187, 141, 56, 10` | 1 |
| 416px | `10, 180, 180, 40, 10` | **2** |
| 912px (what the demo stage was) | `10, 183, 183, 183, 183, 99, 40, 10` | **4** |

At 912px four keylines shared the focal size, so an item crossed all four without
resizing at all. Material's arrangements are phone-width patterns; the stage was
more than twice that. 400px is the widest arrangement that still resizes
continuously — at 416px a second large item fits and the flat stretch returns.

### Expected files

- Modified: `playground/src/playground.css` — one `max-inline-size` on
  `.carousel-example .m3e-carousel`, with the measurement recorded as the reason.
- No library, token, test, or documentation change: nothing about the component
  was wrong.

### Acceptance checks

- No stretch of scroll over which a visible item holds a constant size.
- The multi-browse row shows the specification's arrangement — one large item,
  then progressively smaller previews — rather than four equal large items.
- `npm run verify` passes; the package bundle is untouched, because the
  playground's stylesheet is not part of `dist`.

### Completion evidence

- Measured against `--m3e-carousel-item-current-size`, which is the hook's own
  write of `interpolatedKeyline.size`, so the probe reads the source's quantity
  rather than inferring it from painted geometry. Longest run of scroll over which
  a visible item does not resize: **572px → 1px**, i.e. **58% of the scroll range
  → 0%**.
- `npm run verify`: 14/14 gates, 225 files / 1,619 tests. Bundle budgets
  unchanged and `dist/index.js` byte-identical at 474,137 — the stylesheet lives
  in the playground, which `files` does not ship.
- `npm run audit:rendering` passes; `npm run site:build` generates all 58 routes.
  `site/ui/DemoFrame.tsx` imports this stylesheet directly, so the site gets the
  same stage.
- Screenshotted: the multi-browse row now reads as one large item, a medium, and a
  small peeking, which is the reference arrangement.

### Not done

- **The library is unchanged, deliberately.** Four large items at 912px is a legal
  output of the multi-browse algorithm, and clamping the component's width would
  be this library inventing a constraint the specification does not state. The cap
  belongs to the demo, which is what claims to show Material's carousel.
- A medium item's caption is cropped by the mask (`2020` renders as `020`) because
  the caption is laid out in the full-width content box while the mask crops
  symmetrically about the centre. Pre-existing, and worse before this change than
  after. The fix is a demo one — pad the caption by
  `var(--m3e-carousel-item-inset-start)`, which is exactly what that custom
  property is exposed for — and it is left for a separately approved change rather
  than folded in here.

## T53 — Withdrawing the demo width cap: multi-browse is not a phone-only pattern

Status: complete
Approved: 2026-07-25 (owner, challenging T52's premise with the responsive
passage from `m3.material.io/components/carousel/guidelines`, then setting the
criterion: "We just need to make sure we're doing the most faithful we can.")
Completed: 2026-07-25

### Scope

T52 removed a felt motion defect by capping the demo stage at 400px. The
measurement behind it was sound; the reason attached to it was not. T52's comment
claimed "Material's arrangements are phone-width patterns", and the specification
says the opposite: the guidelines place the compact class at window widths under
600dp, expect up to three items there, and state that as the window grows more
items are added. A fixed 400px cap forces the compact arrangement at every window
size, so it contradicts a sourced behavior in order to hide one that is specified.

The flat stretch T52 measured is therefore not a defect at any width. Sweeping the
ported arrangement across breakpoints × preferred widths shows the same-size run
grows with the container for **every** preferred width — 2 identical larges at
840px even with a 400px preferred item, 3 at 1200px. There is no configuration
that removes it. A stable browse region with the resizing at the trailing edge is
what multi-browse is.

What was genuinely wrong in the demo was subtler and is a real specification gap:
`preferredItemWidth` is the layout's only responsive lever, the demo pins it at
`186` — Compose's phone sample value — at every width, and the guidelines ask a
growing window to both add items *and* scale them up. Only the first falls out of
the algorithm. Measured at 912px: `186` yields 6 items with 4 identical larges,
while a breakpoint-appropriate 320px yields 4 items with 2. So the harshness the
owner felt was real and demo-caused, via under-scaled items rather than width.

No ramp is invented here. The first-party Compose documentation hard-codes
`preferredItemWidth = 186.dp` with no adaptive scaling and offers no guidance for
choosing values, so any per-breakpoint table would be this repository's taste
presented as specification. The faithful move is to remove the unfaithful cap,
keep the sourced value, and document the lever and its consequence.

### Expected files

- Modified: `playground/src/playground.css` — the `max-inline-size` removed, and
  the comment rewritten to record why a cap is wrong rather than why 400px was
  right.
- Modified: `docs/components/Carousel.md` — `preferredItemWidth` documented as the
  responsive lever, including that the algorithm adds items but does not scale
  them, and that more than one large item means an item crosses keylines without
  resizing by design.
- No library, token, or test change: the engine was never implicated.

### Acceptance checks

- Compact windows (under 600dp) show at most three items.
- The item count grows with the window rather than saturating at a cap.
- `npm run verify`, `npm run audit:rendering`, and `npm run site:build` pass.

### Completion evidence

- Real-browser probe at eight viewport widths against the built demo, reading
  `--m3e-carousel-item-current-size` and clipping each item against the
  scrollport:

  | viewport | stage | items visible | keyline sizes |
  | --- | --- | --- | --- |
  | 380px | 252px | 2 | `180, 48` |
  | 500px | 372px | 3 | `181, 116, 44` |
  | 599px | 471px | 3 | `194, 194, 51` |
  | 720px | 592px | 4 | `183, 183, 133, 52` |
  | 840px | 712px | 5 | `178, 178, 178, 95, 37` |
  | 1000px | 872px | 6 | `172, 172, 172, 172, 93, 37` |
  | 1280px | 912px | 6 | `181, 181, 181, 181, 97, 37` |
  | 1600px | 912px | 6 | `181, 181, 181, 181, 97, 37` |

  Compact windows show 2, 3, 3 — within the specified three. The count grows 2 → 6.
  The stage saturates at 912px because the page column does, not the component.
- The probe's first run reported a false failure — 4 items at a 592px stage — by
  classifying the size class from the stage width. The class is a property of the
  **window**; a 592px stage inside a 720px window is medium, not compact. Fixed in
  the probe, not in the demo.
- `npm run verify`: 14/14 gates. `npm run audit:rendering` passes.
  `npm run site:build` generates every route.
- Screenshotted at 1280px: four large items, one medium, one small peeking, with
  the medium item correctly dropping its caption via the adaptive-content rule.

### Not done

- **No per-breakpoint `preferredItemWidth` ramp**, in the demo or the library. It
  would be unsourced invention, and the library requiring the prop matches Compose
  requiring it. The documentation now tells an application how to drive it.
- The stable browse region remains at expanded widths and will still read as two
  phases of motion. That is now a documented specified behavior rather than an
  open defect. If it is to be avoided in the demo, that is a presentation decision
  to take knowingly, not a fix.
- The medium item's cropped caption (T52's second "Not done") is unchanged and
  still awaits a separately approved demo change.

## T54 — The size bucket was normalised against the anchor, so item text cropped

Status: complete
Approved: 2026-07-25 (owner asked to confirm the titles follow the specification,
then, on being shown the defect: "I want you to make it as faithful as possible, I
already told you that.")
Completed: 2026-07-26

### Scope

`data-m3e-size` drives the adaptive-content rule. Measured over 1,636 item/frame
samples, the rule itself fires correctly — `large` shows title and year, `medium`
the year only, `small` nothing — but it fired against the wrong items.

`sizeBucketOf` normalised the item's size between `--m3e-carousel-item-min-size`
and `--m3e-carousel-item-max-size`, splitting at 10%/90%. Read live from the demo:
min 7.33px, max 183.2px. The 7.33px floor is an **anchor** keyline, off screen.
The resulting bands were `large` 166–183px, `medium` 25–165px, `small` 7–24px, so
the `small` bucket held nothing but anchors and the arrangement's real small
keyline — the visible peeking item, 37px — classified as `medium` and rendered the
year into a 37px box. Worst case measured: **67px clipped off "2023"**, the
`2020`→`020` symptom logged under T52's "Not done" and misfiled there as demo
polish.

This generalises rather than depending on the width. The threshold is
`anchor + 0.1 × (focal − anchor)`, and the specification fixes the small item at
40–56px; solving for when a 40px item would qualify as small needs a focal item of
**310px or more**. The `small` bucket was unreachable for the specification's small
item at every realistic width.

`data-m3e-size` is this library's own addition — ADR 0040 decision 6 — because the
source publishes `size`/`minSize`/`maxSize` and leaves classification to the
caller. The published values are **not** at fault: `Strategy.minItemSize` was
verified line-for-line against the pinned `Strategy.kt`, anchors included, so it
stays exactly as it is. Only the derived bucket moved.

A second defect surfaced while fixing the first, and only the browser audit caught
it. Padding the demo caption by the mask insets made a `white-space: nowrap`
caption wider than the item, and a flex item's automatic minimum size is its
content's — so `flex: 0 0 var(--m3e-carousel-item-size)` never actually guaranteed
the arrangement's size. The audit reported a carousel resting **28.4px** off its
keyline and a focal item masked to 157.5px. The source cannot be reached this way:
it measures items with the strategy's size as a fixed constraint and clips content
that does not fit.

### Expected files

- Modified: `src/components/Carousel/strategy.ts` — `smallestVisibleItemSize`, the
  smallest non-anchor keyline of the **resting** arrangement, so the boundary
  cannot flicker as the list shifts.
- Modified: `src/components/Carousel/useCarouselMask.ts` — `ItemPaint` carries a
  separate `bucketMinSize`/`bucketMaxSize`; the published custom properties are
  untouched.
- Modified: `src/components/Carousel/Carousel.css` — `min-inline-size: 0`,
  `min-block-size: 0` on the item.
- Modified: `playground/src/playground.css` — caption padded by
  `--m3e-carousel-item-inset-start`/`-end`.
- Modified: tests, `Carousel.conformance.md`, ADR 0040, `docs/components/Carousel.md`.

### Acceptance checks

- The arrangement's small keyline classifies as `small`, per index rather than
  "somewhere in the list".
- No caption is cropped by the mask in any bucket.
- An item's box stays at the arrangement's size whatever its content.

### Completion evidence

- Browser probe, 1,782 item/frame samples: `large` shows both spans, `medium` the
  year only, `small` none — and **no crop in any bucket** (was 67px).
- New bucket bands, read live: `large` 169–183px, `medium` 55–169px, `small`
  7–53px. The 37px small keyline is now `small`.
- The two new unit tests were proven non-vacuous by seeding the old floor back:
  both fail with `expected 'medium' to be 'small'`. The previous test passed only
  because it asserted `toContain('small')` and the off-screen anchor supplied it —
  it is now per-index.
- `min-inline-size` was proven necessary by accident, which is the strongest form:
  the rendering audit went red the moment the caption padding landed and green when
  the constraint did.
- `npm run verify`: 14/14 gates, 225 files / 1,623 tests. `dist/index.js` 474,766
  bytes (+629), inside budget. `npm run audit:rendering` passes.
  `npm run site:build` passes.

### Not done

- The 10%/90% split itself is unchanged and still unsourced. It is now applied to a
  defensible range, but no first-party source specifies bucket boundaries, so the
  numbers remain this library's interpretation — recorded in ADR 0040 decision 6
  rather than presented as specification.
- `--m3e-carousel-item-min-size` still publishes the anchor-inclusive value. That
  is deliberate fidelity, and `docs/components/Carousel.md` now warns consumers not
  to derive their own buckets from it.

## T55 — Adaptive content popped; the reference fades

Status: complete
Approved: 2026-07-26 (owner: "You sure the texts are right? On the m3 website I see
the texts kinda fading, not popping." Standing criterion from T53: maximum fidelity.)
Completed: 2026-07-26

### Scope

The owner was right, and the source says so. ADR 0040 decision 6 expressed the
adaptive-content rule as `display: none` at a size-bucket boundary — an instant
switch with three states. Two independent sources describe a fade:

- The pinned revision's `FadingHorizontalMultiBrowseCarouselSample` drives content
  alpha from a `lerp` over the item's masked size, and pins the content with
  `translationX = maskRect.left + 8.dp`.
- Material's own carousel documentation describes a title as translated to sit
  pinned to the masking edge, and faded out as the item becomes too small for it.

So both the fade **and** the pin were missing; T54's caption padding was an
approximation of the pin, and the wrong mechanism for it.

### The arithmetic that shaped the design

The discrete reading of the rule cannot survive a fade. `large` and `medium` are
adjacent bands, so "opaque throughout large, clear throughout medium" leaves *zero*
width to fade across. The fade is therefore anchored inside the bands: each marker
names the width its content must be gone by and fades over the half of the range
above it. What the rule is for is preserved — full content on a focal item, the
title gone by a medium one, nothing on a small one.

A first attempt drove the fade from each element's own measured width, which is
literally what the source's sample divides by. It is recorded because the failure is
instructive: the source's formula makes **narrow** content vanish first, since it
fades over a span equal to its own width. That inverts the specification's ordering,
where the long title goes before the short label. Worse, adding a multiplier to
restore the ordering pushed short content's fade window to 27–18px, below the 37px
the smallest visible item ever reaches — so the year never faded at all. The
measured-width mechanism and its layout-phase `offsetWidth` read were removed.

### Expected files

- Modified: `src/components/Carousel/Carousel.css` — the `display: none` rules
  replaced by an `opacity` fade; resting values for the three properties it reads.
- Modified: `src/components/Carousel/useCarouselMask.ts` — publishes
  `--m3e-carousel-item-visible-size`, `--m3e-carousel-item-bucket-min`, and
  `--m3e-carousel-item-bucket-range`, all unitless because `calc()` cannot divide by
  a length.
- Modified: `scripts/audit-rendering.mjs` — the adaptive-content probe rewritten.
- Modified: `playground/src/playground.css` — the caption pinned by translation
  rather than padding, and `justify-items: start` so each line sizes to its own text.
- Modified: tests, `Carousel.conformance.md`, ADR 0040, `docs/components/Carousel.md`.

### Acceptance checks

- Content fades continuously rather than switching.
- The specification's outcome still holds per bucket, and the title still leads the
  label.
- Content is fully opaque with no script, before first paint, and under reduced
  motion.

### Completion evidence

- Fade measured across 497 samples: the title is fully opaque at 183px and clear by
  112px, the year opaque at 112px and clear by 40px — 70px and 72px of item width
  respectively, **largest single step 0.025**, 49 and 41 distinct opacity values.
  Before this change each was one step of 1.0.
- No cropping of plainly legible text in any bucket. The worst crop anywhere is 6px
  at 6% opacity, mid-fade.
- The old probe could only ever have passed against a switch: it asked
  `getClientRects()`, which a faded element still has. It now scores **effective**
  visibility, so a `display: none` implementation is judged on outcome, and sweeps
  240px separately to assert something is mid-fade.
- Both audit assertions proven independently by seeding the old switch back into
  `playground/dist/assets/*.css`: the outcome checks pass (a switch does satisfy the
  specification's outcome) and the sweep fails with "no marked content took an
  intermediate opacity anywhere in a 240px sweep". Restored afterwards.
- The first version of the probe's mechanism check was itself wrong — it looked for
  a mid-fade item *at rest*, where every item sits exactly on a keyline and none can
  be mid-transition. Sweeping is the fix.
- `npm run verify`: 14/14 gates, 225 files / 1,623 tests. `dist/index.js` 475,238
  bytes, inside budget. `npm run audit:rendering` and `npm run site:build` pass.

### Not done

- The halving that sets the fade span is unsourced, like the 10%/90% bucket
  boundaries. Recorded in ADR 0040 decision 6 as interpretation, not specification.
- The pin is demo-side. The library exposes
  `--m3e-carousel-item-inset-start`/`-end` and documents the translation, but does
  not apply it to marked content itself: where a caption sits inside an item is the
  author's layout, not the component's.


---

## T56 — The tab indicator measured the wrong coordinate space

Status: complete
Approved: 2026-08-04 (owner report: the tab indicator lands in the wrong
position on mobile screens; "double check the original android implementation,
and see if our translation is properly done")
Completed: 2026-08-04

### Scope

Three defects in `Tabs`, all invisible to jsdom, all live in any scrollable
row — which is exactly the mobile configuration the owner reported:

1. **The indicator misplaces by exactly `scrollLeft`.** `measure()` computed
   `targetRect.left - listRect.left`, a viewport-space offset — but the
   indicator is absolutely positioned *inside* `.m3e-tabs__list`, which is
   simultaneously the scroll container when `scrollable`, so the indicator
   lives in the scrolled content's coordinate space. The spaces coincide only
   at `scrollLeft === 0`, which is why desktop rows and fresh mounts looked
   right; any re-measure while scrolled (selecting a tab after scrolling the
   row, `ResizeObserver` on rotation or keyboard appearance, window resize)
   landed the indicator exactly `scrollLeft` px toward the start. The repair
   adds the row's raw `scrollLeft`, converting the offset to content space,
   which is scroll-invariant — deliberately no scroll listener. The audit
   measured the unrepaired build 79.9px off after an 80px scroll, confirming
   the failure model to the pixel.
2. **RTL pushed the indicator off the row.** The anchor was logical
   (`inset-inline-start: 0` → `right: 0` under RTL) while the `translateX`
   offset is measured from physical rects. ADR 0019 §10 ruled only on
   arrow-key direction; indicator positioning under RTL was never considered.
   The anchor is now physical `left: 0` — the stylesheet's one sanctioned
   physical property, pinned by its own CSS-contract test — and the raw
   0-or-negative RTL `scrollLeft` keeps one formula correct in both
   directions. The audit measured the unrepaired RTL indicator 430px off.
3. **Selecting a tab could scroll the page.** `scrollIntoView` walks every
   scrollable ancestor. The pinned source's `ScrollableTabRow` centers the
   selected tab through the row's own scroll state
   (`ScrollableTabData.calculateTabOffset`, clamped, animated) and never
   moves anything outside the row. The repair translates that: a centering
   `scrollBy` on the tablist itself, browser-clamped at the range edges,
   `smooth` except on the mount-time centering and under reduced motion.
   This is also a fidelity correction — T19's "nearest-edge" visibility now
   becomes the source's centering.

The diagnosis arrived with the report (a downstream session had read the
library source); this task verified it against the code and the pinned
source, then measured it in a real browser rather than taking it on trust.

### Expected files

- Modified: `src/components/Tabs/Tabs.tsx`, `src/components/Tabs/Tabs.css`,
  `tests/components/Tabs/Tabs.test.tsx`,
  `tests/components/Tabs/Tabs.css.test.ts`,
  `tests/components/Tabs/tabs-native-polyfill.ts` (jsdom lacks
  `Element.scrollBy`; the `scrollIntoView` polyfill leaves with its caller),
  `tests/components/Tabs/Tabs.conformance.md`, `docs/components/Tabs.md`,
  `docs/adr/0019-sliding-tab-indicator-and-link-safe-panel-api.md` (amended),
  `scripts/audit-rendering.mjs`, `playground/src/playground.css`.
- The playground change caps the scrollable demo at a phone-like 26rem: a
  scrollable row that never overflows demonstrates nothing, and the audit's
  new probe correctly reported itself vacuous against it at the audit's
  1400px viewport.
- No export, prop type, or token value changes —
  `docs/component-inventory.json` is unchanged. No SPEC ledger row, matching
  the T50–T55 repair precedent.

### Acceptance checks

- With the row scrolled and a tab selected, the indicator sits under the
  selected tab's content, in LTR and RTL, in a real browser.
- Selecting a tab scrolls only the row itself, never an ancestor.
- The new jsdom geometry tests and the new audit probe both fail against the
  unrepaired component, proving neither is vacuous.
- `npm run verify` passes, and the full rendering audit passes.

### Completion evidence

- The six new jsdom tests were run against the unrepaired component: all six
  fail there (the content-space measurement, the signed-`scrollLeft` RTL
  arithmetic, the scoped centering scroll, the mount/instant and
  fixed-row negative guards, the reduced-motion behavior, and the physical
  `left` CSS contract), and all pass after the repair. 41 Tabs tests pass
  across the component's five files.
- The rendering-audit probe was run against the unrepaired build the same
  way: it reports `scrolled-row indicator sits -79.9px from its tab's
  content` (the mocked scroll was 80px — the defect's predicted
  `scrollLeft`-sized error to within a tenth of a pixel), `selecting a tab
  scrolled an ancestor of the row`, and `RTL indicator sits 430.3px from its
  tab's content`. Against the repaired build the audit passes in full.
- The probe waits for the indicator's rect to stop moving rather than
  guessing at the projected spring's duration, compares indicator and
  content rects in the viewport (valid in any scroll state), only ever
  clicks button tabs (the example's `href` tab would move the URL hash), and
  restores direction, scroll, and selection afterwards.
- `npm run verify` passes in full: 14 gates, 225 files / 1,630 tests, packed
  tarball 475,939 bytes, `check:site` at 41 conformant components and 40
  demos with the export map respected.

### Not done

- No release. The registry holds `1.2.0`; publishing this repair is a
  separate task, the same separation every repair since T33 has used.
- `Select`'s active-option `scrollIntoView` was left alone. Its listbox is a
  portaled popup whose ancestors don't scroll while it is open, so it does
  not have the page-yank path `Tabs` had; changing it belongs to its own
  task if evidence arrives.


---

## T57 — The carousel's internal stacking leaked into the page

Status: complete
Approved: 2026-08-04 (owner report: on the documentation site, carousels
scrolled up paint over the header)
Completed: 2026-08-04

### Scope

A library defect reported as a site symptom. The carousel's paint pass
translates the source's fractional focal `Modifier.zIndex` onto integer CSS
`z-index` values up to 1000 (`FOCAL_Z_INDEX`) — but ported only the values,
not their scope. In Compose that ordering compares siblings inside the
carousel's own layout node and nothing else; CSS `z-index` participates in
the nearest stacking context, and `.m3e-carousel` (positioned,
`z-index: auto`) created none. The item levels therefore joined the page's
root stacking context and beat any consumer chrome below `z-index: 1000` —
the site's sticky bar sits at `z-index: 20`, so a carousel scrolled beneath
it painted over it. Reproduced on the built site before the fix: 16 of 16
`elementFromPoint` samples inside the bar's box over the carousel returned
carousel content.

The repair is one declaration: `isolation: isolate` on `.m3e-carousel`,
creating the stacking context the source's sibling-scoped ordering implied.
Internal parallax overlap is unchanged; the carousel joins the page's paint
order as ordinary content. The site is repaired by the library fix with no
site-side change, the T33/T36 precedent.

A z-index survey of the rest of the library found no second instance of the
class: every other in-flow component's internal layering stays at `z-index`
1–3, below any plausible chrome level, and `Menu`'s 1000 is a portaled
overlay that is supposed to beat page chrome.

### Expected files

- Modified: `src/components/Carousel/Carousel.css`,
  `tests/components/Carousel/Carousel.css.test.ts`,
  `tests/components/Carousel/Carousel.conformance.md`,
  `docs/adr/0040-carousel-one-export-two-ported-engines-and-a-specification-sourced-registry.md`
  (amended), `scripts/audit-rendering.mjs`.
- No export, prop type, or token value changes —
  `docs/component-inventory.json` is unchanged. No SPEC ledger row, matching
  the T50–T56 repair precedent.

### Acceptance checks

- On the rebuilt site, every sample inside the bar's box over a scrolled
  carousel hits the bar, not carousel content.
- The stylesheet-contract test and the new audit probe both fail against the
  unrepaired build, proving neither is vacuous.
- `npm run verify` passes, and the full rendering audit passes.

### Completion evidence

- Reproduced, then flipped, on the actual reported surface: the built site's
  `/components/Carousel/` page, scrolled so the carousel sits under the
  sticky bar, sampled 16 points inside the bar's box — unrepaired
  16/16 carousel (computed `isolation: auto`, item `z-index` 1000, bar 20),
  repaired 16/16 bar (computed `isolation: isolate`).
- The new stylesheet-contract test fails against the unrepaired
  `Carousel.css` and passes after (18→19 tests in that file).
- The rendering-audit probe lays a `z-index: 20` chrome stand-in over the
  playground carousel: against the unrepaired build it reports
  `16/16 samples hit carousel content through z-index 20 chrome`; against
  the repaired build the audit passes in full. The probe's first version
  sampled below the fold and its vacuousness guard caught it —
  `elementFromPoint` only answers inside the viewport, so the probe now
  scrolls the carousel into view first and restores the scroll after.
- `npm run verify` passes in full: 14 gates, 225 files / 1,631 tests.

### Not done

- No release; the registry still holds `1.2.0`. This repair and T56 ship
  together in the next cut version.
- The theoretical z-index 1–3 leaks recorded in the survey were left as-is:
  they sit below any plausible chrome level, and isolating every component
  root is a broader posture decision than a repair should smuggle in.


---

## T58 — 1.2.1 patch release

Status: complete
Approved: 2026-08-04 (owner request: publish the T56/T57 repairs to npm and
update the documentation site)
Completed: 2026-08-04

### Scope

Prepare the T56 `Tabs` and T57 `Carousel` repairs for the registry.

The registry holds `1.0.0-next.0`, `1.0.0`, `1.0.2`, `1.0.3`, `1.1.0`, and
`1.2.0`, with `latest` at `1.2.0`. `1.2.1` is an ordinary next patch — no gap
to explain, the same as T37's `1.0.3`.

Every published version to date carries both defects: the `Tabs` indicator
has always measured the wrong coordinate space on a scrolled row, and the
`Carousel` has always left its parallax stacking uncontained. `1.2.1` is the
first release in which either is correct.

No export, prop, token, or dependency changes.

### Expected files

- Modified: `package.json`, `package-lock.json`, `scripts/check-release.mjs`
  (its `releaseVersion` constant gates the version and must move in step),
  `docs/RELEASE_NOTES.md`, `docs/RELEASE_READINESS.md`, `docs/SPEC.md`,
  `docs/ACTIVE_TASK.md`.
- No file under `src/`, `tests/`, `playground/`, or `site/` changes beyond
  what T56/T57 already made. This task alters no behavior of its own.

### Acceptance checks

- `npm run verify` passes at `1.2.1`, including `check:release`.
- The readiness report carries the three strings the release gate matches for
  `1.2.1`.
- The rendering audit (`npm run audit:rendering`), unusually for a patch,
  passes: both underlying repairs are geometry/stacking fixes.
- Publication and the `v1.2.1` tag are performed by the owner, not from here
  — the established security boundary since the T34/T37 token-disclosure
  incidents: a publishing token must never be transmitted in or run from this
  session.
- The documentation site needs no separate action beyond the T56/T57 commits
  already being on `main`: it consumes the package via `file:..` and Vercel's
  git integration deploys `main` on push, so it picks up both repairs on its
  own next deploy. Confirming that deploy is the owner's Vercel dashboard, not
  a repository gate.

### Completion evidence

- Published by the owner 2026-08-04. The first publish attempt returned
  `E404` on the registry `PUT`; the cause was an expired local npm session
  (`npm whoami` also 401'd), not a permissions or token-scope problem —
  `npm login` cleared it and the retry succeeded.
- `npm view @language-lit/material3-expressive versions` confirms the
  registry holds `1.0.0-next.0`, `1.0.0`, `1.0.2`, `1.0.3`, `1.1.0`, `1.2.0`,
  and `1.2.1`, with `dist-tags.latest` at `1.2.1`.
- The published artifact was verified rather than assumed: `npm pack` at
  `1.2.1` re-downloaded a 476,163-byte tarball — matching the size measured
  during `npm run verify` before publish — and its extracted `dist/index.js`
  and `dist/styles.css` were inspected directly rather than trusting the size
  match alone:
  - `dist/index.js` contains
    `left: targetRect.left - listRect.left + list.scrollLeft` (T56's
    content-space indicator fix) and the `list.scrollBy({ left: delta,
    behavior: … })` centering call that replaced `Tabs`' `scrollIntoView`.
  - `dist/styles.css` contains `.m3e-tabs__indicator{…left:0…}` (T56's
    physical RTL-safe anchor) and `.m3e-carousel{…isolation:isolate…}` (T57's
    stacking fix).
  - The bundle's two remaining `scrollIntoView` calls belong to `Carousel`'s
    item-scroll and `Select`'s active-option handling, not `Tabs` — the
    correct set, since only `Tabs`' usage was ever the defect.
  - A release that shipped only the version bump would have failed every one
    of these checks.

### Not done

- **The `v1.2.1` tag was not created.** `git tag -l` and `git ls-remote
  --tags origin` both show `v1.2.0` as the latest tag; the publish step ran
  without the accompanying `git tag v1.2.1 && git push --tags` this
  repository's own process expects (T30/T34/T37 precedent — `1.0.1` was once
  tagged and never published, the same drift in the opposite direction).
  Tagging `b4c853c`, the commit this was published from, is still owed.
- Confirmation that the Vercel production deployment picked up the fix is
  outside this repository's own gates, the same boundary T35 recorded — the
  owner's Vercel dashboard is the source of truth for that, not checked here.


---

## T59 — Switch painted a track wider than its own hit surface

Status: complete
Approved: 2026-08-13 (owner report, relayed from a downstream session: the
Switch's visible ends do not respond to a tap)
Completed: 2026-08-13

### Scope

`.m3e-switch` sized its box at `--m3e-comp-switch-minimum-interactive-target`
(48px) on both axes. The track paints `--m3e-comp-switch-track-width` (52px).
`.m3e-switch__input` is `position: absolute; inset: 0`, so the hit surface is
the wrapper's box and no larger — leaving 2px of painted track beyond it at
each end, with nothing to forward a click: the track is `aria-hidden`, carries
no handler, and the wrapper is a `<span>`, not a `<label>`.

This is a conformance defect, not only an ergonomic one. The pinned source
composes the target as

```kotlin
modifier
  .then(Modifier.minimumInteractiveComponentSize().toggleable(...))
  .wrapContentSize(Alignment.Center)
  .requiredSize(SwitchWidth, SwitchHeight)
```

and `minimumInteractiveComponentSize()` measures
`maxOf(placeable.width, sizePx)` / `maxOf(placeable.height, sizePx)` per axis —
a floor that grows the target to hold a larger child, never a ceiling that
clips it. Its KDoc says so directly: "Reserves at least 48.dp in size … if the
element would measure smaller." Upstream the target is therefore 52×48 and the
whole track is tappable. A CSS `inline-size: 48px` is a clamp, so the web
control shipped 48×48 under a 52×32 visual.

Every Switch dimension token was re-checked against `SwitchTokens.kt` at the
pinned revision and all twelve match, so the defect is in how the wrapper
consumes `minimum-interactive-target`, not in any sourced value.

The repair sizes both axes as `max()`, which is the same computation the source
performs. `block-size` is written the same way even though 32px is under the
48px minimum today: the source takes the max on both axes, and the two values
are consumer-overridable tokens, so expressing it as a clamp on one axis would
be correct only by coincidence.

The playground could never have caught this. Every example there wraps its
`Switch` in a `<label>`, which forwards a click from anywhere in the row, so
the dead pixels are reachable in exactly the markup the audit renders. The
defect is visible only to a bare `<Switch aria-label="…" />`.

Neither could the existing rendering audit. Its target-size probe asks whether
a control measures at least 44px on each axis; the Switch input measured 48×48
and passed the entire time. "Large enough" and "in the right place" are
different questions, and only the first was being asked.

### Sweep

The same class of defect was swept for across the library rather than assumed
unique. Only two shapes of control can exhibit it, and only the second can
actually produce a dead pixel:

1. A control that paints itself (`button.m3e-button`) contains its own visual,
   and a child that escapes its box is still in its subtree, so a click there
   bubbles to the control.
2. An invisible overlay `<input>` layered over a painted sibling has no such
   path.

All 56 overlay inputs the playground renders were measured for shape 2. Results:
`m3e-list-item` covers its visual exactly; `m3e-slider`, `m3e-checkbox`, and
`m3e-radio` cover theirs with margin to spare (checkbox paints 18px and radio
20px inside a 48px target). `m3e-segmented-button` shows a 1px geometric
overhang on all four sides — its input fills the padding box while the 1px
border paints outside it — but its root *is* a `<label>` wrapping the input, so
that ring forwards and is fully clickable. `m3e-switch` was the only control
with painted pixels that nothing could activate.

### Expected files

- Modified: `src/components/Switch/Switch.css`,
  `tests/components/Switch/Switch.css.test.ts`,
  `tests/components/Switch/Switch.conformance.md`,
  `scripts/audit-rendering.mjs`, `docs/SPEC.md`, `docs/ACTIVE_TASK.md`.
- No component, token, type, example, or site file changes: the token values
  are already correct and the repair is one sizing rule.
- No export, prop type, or token value changes, so
  `docs/component-inventory.json` is unchanged.

### Acceptance checks

- A bare, unlabelled `Switch` flips when tapped at both visible ends of its
  track in a real browser, not only at its centre.
- The measured target is 52×48, matching the source.
- The new audit gate fails against the unrepaired stylesheet, proving it is not
  vacuous.
- The gate does not fire on `SegmentedButton`, whose overhang is label-forwarded
  rather than dead.
- `npm run verify` passes, plus the rendering audit.

### Completion evidence

- The defect was reproduced before the repair, on the built stylesheet with the
  exact DOM `Switch.tsx` renders, by clicking three points on a bare Switch:
  `far left: MISS / centre: FLIP / far right: MISS`, wrapper 48×48 under a 52×32
  track, 2.0px overhanging each side. After the repair the same three clicks read
  `FLIP / FLIP / FLIP`, the wrapper measures 52×48, and the overhang is 0.0px on
  both sides.
- The audit's new hit-containment gate was run against the unrepaired stylesheet
  and failed with six findings (one per Switch on the page, reported deduplicated
  by geometry), then passed after the repair. The findings named the measured
  geometry — `48x48 under a 52x32 visual, overhanging by 2px` — rather than
  restating the rule.
- The gate carries a census guard: it exits non-zero if fewer than 20 overlay
  inputs were measurable, so a playground that failed to render cannot let it
  pass silently. The playground renders 56.
- All twelve `SwitchTokens.kt` dimension constants at the pinned revision
  (`TrackWidth` 52, `TrackHeight` 32, `TrackOutlineWidth` 2, unselected/selected/
  pressed handle 16/24/28, both icon sizes 16, `StateLayerSize` 40, and the
  24dp icon-handle pair) match the registration. No token value changed.
- 32 Switch tests pass across its five files. `npm run verify` passes all 13
  gates, and the rendering audit passes in real Chromium after a production
  package and playground build.
- The defect predates `1.0.0`. `033772b` ("feat: add v1 expressive switch", the
  T13 commit) already carries the clamp, at the pre-cutover path
  `src/v1/components/Switch/Switch.css`. `git log -S` against the current path
  reports `a3411f9` instead, which is the 1.0 cutover that moved the file, not
  the introduction. Every published version to date has a Switch whose visible
  ends do not respond to a bare tap.

### Not done

- No release. The registry holds `1.2.1`; publishing this repair is a separate
  task, the same separation T33/T36/T57 used.
- The playground examples still wrap every `Switch` in a `<label>`. That is
  legitimate consumer markup and correct to demonstrate, but it means the tap
  path exercised there is the forwarded one. The audit gate closes the coverage
  gap geometrically instead, which is why it was written to be independent of
  label forwarding rather than to tap.


---

## T60 — 1.2.2 patch release

Status: complete
Approved: 2026-08-13 (owner request: ship the T59 repair to npm)
Completed: 2026-08-13

### Scope

Prepare the T59 `Switch` hit-surface repair for the registry.

The registry holds `1.0.0-next.0`, `1.0.0`, `1.0.2`, `1.0.3`, `1.1.0`, `1.2.0`,
and `1.2.1`, with `latest` at `1.2.1`. `1.2.2` is an ordinary next patch — no
gap to explain, unlike T34's skip over the never-published `1.0.1`.

The `v1.2.1` tag T58 recorded as owed now exists locally and on `origin`,
pointing at `b4c853c`, the commit `1.2.1` was published from. That drift is
closed, so this release starts from a repository whose tags and registry agree.

Every published version to date carries the T59 defect, so this is the first
release in which a bare, unlabelled `Switch` responds to a tap on the visible
ends of its track.

No export, prop, token value, or dependency changes. One rendered dimension
moves — a `Switch` occupies 52px of inline space rather than 48px, which is the
source's own geometry — so the release notes call it out for consumers laying
switches out in a fixed-width column.

### Expected files

- Modified: `package.json`, `package-lock.json`, `scripts/check-release.mjs`
  (its `releaseVersion` constant gates the version and must move in step),
  `docs/RELEASE_NOTES.md`, `docs/RELEASE_READINESS.md`, `docs/SPEC.md`,
  `docs/ACTIVE_TASK.md`.
- No file under `src/`, `tests/`, `playground/`, or `site/` changes. This task
  alters no behavior; T59 already landed the repair.

### Acceptance checks

- `npm run verify` passes at `1.2.2`, including `check:release`.
- The readiness report carries the three strings the release gate matches for
  `1.2.2`.
- Publication and the `v1.2.2` tag are performed by the owner, not from here.

### Completion evidence

- The first publish attempt failed with `E404` on the registry `PUT`; the
  cause was an expired local npm session (`npm whoami` also returned `401`),
  not a permissions or token-scope problem — npm answers an unauthenticated
  publish to a *scoped* package with `404` rather than `401`, so it read like
  a missing-package error. `npm login` cleared it and the retry succeeded,
  matching the T34 precedent for this exact symptom.
- Published by the owner 2026-08-13 from commit `00a7406`. `npm view
  @language-lit/material3-expressive versions` confirms the registry holds
  `1.0.0-next.0`, `1.0.0`, `1.0.2`, `1.0.3`, `1.1.0`, `1.2.0`, `1.2.1`, and
  `1.2.2`, with `dist-tags.latest` at `1.2.2`.
- The published artifact was verified rather than assumed: `npm pack
  @language-lit/material3-expressive@1.2.2` re-downloaded a 476,487-byte
  tarball — matching the size `npm run verify`'s consumer-fixture gate
  measured before publish — with shasum `0ee59b899912d52f0acd1809a55daaf2fdcd9bcd`,
  identical to the one `npm publish` reported at push time. Its extracted
  `dist/styles.css` was inspected directly: `.m3e-switch` carries
  `block-size:max(var(--m3e-comp-switch-minimum-interactive-target), var(--m3e-comp-switch-track-height))`
  and the matching `inline-size:max(...)` rule, and the old clamped
  `inline-size:var(--m3e-comp-switch-minimum-interactive-target)` declaration
  is absent. A release that shipped only the version bump would have passed
  every other check here.
- `git tag -l` and `git ls-remote --tags origin` both show `v1.2.2` present
  and pushed, pointing at `00a7406`, the commit this was published from — no
  repeat of the T30/T58 tagging gap.

### Not done

- The rendering audit was not re-run for the release, for the same reason
  T34/T37 did not run it for theirs: `npm run verify` at `1.2.2` already
  passed with no `src/`, `tests/`, or `playground/` change since T59's own
  audited repair, so there is no new geometry, elevation, or state-layer
  surface for a real browser to check.

## T61 — Material 3 Expressive homepage positioning and live showcase

Status: complete
Approved: 2026-09-10 (owner approved the researched homepage refactor)
Completed: 2026-09-10

### Scope

Lead with Google's Material 3 Expressive for React, explicitly identify this
as an independent implementation, and demonstrate supported components in the
hero. Reorder the homepage around experience, design context, customization,
web behavior, and a complete setup example. Align metadata and social copy,
remove the stale metadata count, and keep measurable claims inventory-backed.
The source-color generator remains a site demonstration, not a package API claim.

### Expected files

- `site/app/page.tsx`, `site/app/globals.css`, `site/ui/ThemeShowcase.tsx`.
- New `site/ui/HeroShowcase.tsx` for the interactive hero composition.
- `site/content/site.ts`, `site/app/opengraph-image.tsx` and metadata if needed.
- `docs/ACTIVE_TASK.md` for authorization and completion evidence.
- No library API, component implementation, or generated inventory change.

### Acceptance checks

- `npm run check:site`, `npm run verify`, and `npm run site:build` pass.
- Desktop and mobile production-page checks: no horizontal overflow, readable
  light/dark themes and source-color presets, working CTAs, keyboard-operable
  demos, reduced-motion behavior, and no browser errors.
- Hero and social preview name Google Material 3 Expressive and React; visible
  independent-implementation attribution and accurate dependency claims.
- Setup snippet includes the provider and complete stylesheet import; metadata
  has no manually maintained component count.
- Run `npm run build && npm run playground:build` and `audit:rendering` with
  Chromium to confirm the showcased controls retain their rendering contracts.

### Completion evidence

- Homepage and social preview lead with “Google’s Material 3 Expressive.
  Built for React.” Both identify the implementation as independent.
- Hero uses public Button, LoadingIndicator, and Switch components. Animation
  is opt-in and can be stopped; reduced motion preserves a static indicator.
- Theme demo now switches the actual light/dark/system preference instead of
  offering density labels that changed no layout. Palette details are disclosed
  on demand; setup includes React peers, stylesheet, provider, and a Next.js guide.
- Metadata omits the old hand-maintained count. Visible component figures and
  social-card figures still derive from the conformant inventory (41 entries).
- Google’s 46 studies / 18,000+ participants are explicitly attributed and link
  to https://design.google/library/expressive-material-design-google-research.
  These describe the design research, not measured adoption or conversion gains.
- `npm run verify` passed all 14 gates, including 225 test files / 1,632 tests,
  the package and playground builds, and packed Next.js/Vite consumer fixtures.
  The first sandboxed run could not write npm’s cache; the authorized retry passed.
- `npm run site:build` passed. The initial sandboxed font fetch was blocked;
  the authorized build succeeded. Its typecheck caught a missing controlled
  Switch callback, corrected to the public `onCheckedChange` API before completion.
- Production Chrome checks passed at 320, 390, 768, 1024, and 1440px with no
  horizontal overflow. All six source-color presets passed in light and dark
  modes without theme errors. Keyboard activation, the animation toggle,
  reduced-motion CSS, palette disclosure, metadata, and every homepage local
  link passed; no page errors were reported.
- Visual review covered desktop, mobile, dark mode, and the generated social
  image. It caught an inherited inverse-section code color that made the install
  command unreadable; the corrected command passes 4.5:1 contrast in all twelve
  preset/mode combinations. Headline sizing was adjusted for desktop wrapping.
- A final copy pass kept the promotional positioning while replacing stacked
  slogan fragments, vague filler, repeated calls to “Explore,” and em dashes in
  homepage prose with shorter, concrete descriptions of what the library does.
  The production page was rebuilt and rechecked at desktop and mobile widths.
- `M3E_CHROMIUM_PATH=... npm run audit:rendering` passed against the production
  playground, including elevation, target size, hit containment, and source geometry.
- No public API, component implementation, inventory, or package dependency changed.
  No deployment or publication was performed.
