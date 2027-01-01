# TextField

`TextField` is a native `input` with a Material label, container/outline,
icon slots, and supporting/error text, in the `filled` and `outlined`
variants. By default it renders the Material 3 Expressive style
(`appearance="expressive"`), with `appearance="standard"` available for M3
baseline compatibility. It shares its field decoration with `TextArea` and
`Select`, since the pinned source itself reuses one decoration layer for both
single- and multi-line fields.

```tsx
import { TextField } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<TextField
  label="Email"
  variant="outlined"
  type="email"
  value={email}
  onChange={(event) => setEmail(event.currentTarget.value)}
/>
```

## Contract

- The rendered control is one native `input`, associated with a native
  `label` through `htmlFor`/`id` (generated with `useId()` when the caller
  supplies none). Its ref, `name`, `value`/`defaultValue`, `form`,
  `required`, ARIA and data attributes, and native handlers are forwarded to
  that input.
- `className` and `style` describe the field root.
- `variant` selects `filled` (default) or `outlined`.
- `appearance` selects `expressive` (default) or `standard` (baseline M3
  bottom indicator and outlined cutout notch).
- Optional `prefix` and `suffix` render inline beside the input once the label
  floats; optional `counter` aligns to the trailing edge of the supporting row
  and joins `aria-describedby`.
- Interactive controls passed to `leadingIcon` or `trailingIcon` (such as an
  `IconButton` to clear text or toggle password visibility) remain clickable
  and focusable while decorative icons continue to forward clicks to the input.
- Value state is left entirely to native controlled/uncontrolled `input`
  behavior. This component owns no derived value state, so React's own
  development warnings for conflicting `value`/`defaultValue` already apply.
- `type` accepts text-like values (`text`, `email`, `password`, `search`,
  `tel`, `url`, `number`); types with incompatible browser-owned chrome are
  excluded at the type level.
- `error` sets `aria-invalid` (unless the caller already set their own) and
  recolors the container/outline, label, trailing icon, and supporting text.
  It does not alter `supportingText` content; the caller owns the message.

## Floating label

The label floats between a large resting position/type size and a small
top-aligned position/type size, driven by the input's own native
`:focus`/`:placeholder-shown` pseudo classes rather than React-rendered
state. That means the label repositions correctly even when the value
changes outside a normal input event (browser autofill, a form reset, or an
imperative ref write), following the same native-truth precedent established for
Radio's checked state.

A caller-supplied `placeholder` is shown only once the label has floated
clear of the input's resting position, matching the pinned source's own
placeholder slot. When no `placeholder` is supplied, the native attribute
still resolves to a single space internally (so `:placeholder-shown` keeps
working), and nothing is visibly shown.

## Variants

| Appearance | Variant | Container | Border / focus affordance |
| --- | --- | --- | --- |
| `expressive` (default) | `filled` (default) | `surface-container` (`error-container` on error), 16px rounded | No bottom indicator; 3px inset `primary` focus outline and state layer |
| `expressive` (default) | `outlined` | transparent, 16px rounded, inside floating label | 1px `outline-variant` border, 3px inset `primary` focus outline and state layer |
| `standard` (baseline) | `filled` | `surface-container-highest`, top-only 4px rounded | 1px bottom indicator, 2px focused |
| `standard` (baseline) | `outlined` | transparent, 4px rounded | 1px `outline` border with a label-sized notch, 2px focused |

In `appearance="expressive"`, both filled and outlined fields place the
floating label inside the container and keep label text `on-surface-variant`
on focus. Supporting text uses a 2px top gap (4px in `standard`).

In `appearance="standard"`, the outlined notch uses three CSS flex panels. A
hidden body-small label clone gives the middle panel its intrinsic width, and
that panel's top stroke scales away when the visible label floats without JS
measurement.

### Connected text fields

Material 3 Expressive models connected text fields (up to three related fields)
as a composition rather than a separate component. Group Expressive fields in a
`2px` stack and override `--m3e-comp-text-field-expressive-container-shape` to
`16px 16px 4px 4px` (top), `4px` (middle), and `4px 4px 16px 16px` (bottom),
reverting a field's shape to `16px` when it shows error text.

## Icons and supporting text

```tsx
<TextField
  variant="outlined"
  label="Search"
  leadingIcon={<Icon source="search" />}
  supportingText="Press enter to search"
/>
```

`leadingIcon`/`trailingIcon` render inside a 48px touch target at the
field's edges. The field owns separate logical start, native-input, and end
regions: an ordinary edge reserves 16px, while an icon edge reserves the 48px
target plus a 4px content gap. The input occupies only the middle region, so
its caret, placeholder, text, and browser-owned affordances cannot move under
an icon when downstream CSS resets native input padding. A transparent native
label keeps the complete field surface clickable without expanding the input
back beneath those regions. `supportingText` renders below the field and is
associated through `aria-describedby`, composed with any caller-supplied
`aria-describedby` rather than replacing it.

The field also owns explicit top, input-content, and bottom rows instead of
using native-control block padding for vertical placement. Expressive filled,
Expressive outlined, and baseline filled resolve to 24/24/8px (8px top inset
plus the minimized 16px label line, 24px input line, 8px bottom inset);
baseline outlined resolves to 16/24/16px. Consequently, unlayered
native-control padding resets cannot move a populated value or caret into its
label.

## Tokens and boundaries

`TextField`, `TextArea`, and `Select` share one `--m3e-comp-text-field-*`
registration covering both the Expressive defaults (`expressive-container-shape`,
`expressive-filled-container-color`, `expressive-filled-error-container-color`,
`expressive-disabled-container-opacity`, `expressive-disabled-outline-opacity`,
`expressive-outlined-outline-color`, `expressive-focus-outline-color`,
`expressive-focus-outline-width`, `expressive-state-layer-color`,
`expressive-error-state-layer-color`, `expressive-affix-color`,
`expressive-supporting-text-top-gap`, `supporting-text-gap`, `prefix-color`)
and the baseline `standard` tokens.

Theme overrides remain scoped to `Material3Provider`; `TextField` injects no
runtime styles. It imports no Next.js, Vite, router, animation
library, or private application code.
