# @language-lit/material3-expressive

[![npm version](https://img.shields.io/npm/v/%40language-lit%2Fmaterial3-expressive)](https://www.npmjs.com/package/@language-lit/material3-expressive)
[![CI](https://github.com/Language-Lit/material3-expressive/actions/workflows/ci.yml/badge.svg)](https://github.com/Language-Lit/material3-expressive/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A framework-neutral React 18 and 19 implementation of **Google's Material 3
Expressive**, derived directly from pinned **AndroidX Jetpack Compose** tokens
and spring physics. It ships **41 conformant components**, precompiled
namespaced CSS, typed theme and design-token APIs, native HTML semantics, and
**zero runtime dependencies**.

[Live playground & docs](https://m3e.language-lit.com) ·
[41 Components](https://m3e.language-lit.com/components/) ·
[AG-UI demo](https://m3e.language-lit.com/ag-ui/) ·
[A2UI demo](https://m3e.language-lit.com/a2ui/) ·
[MCP Apps demo](https://m3e.language-lit.com/mcp-apps/) ·
[日本語ドキュメント](https://m3e.language-lit.com/ja/)

This is an independent community implementation of Google's design system.

[![Material 3 Expressive for React interactive landing showcase with expressive typography, press-and-hold shape-morphing button, morphing LoadingIndicator, Switch, and navigation to AG-UI, A2UI, and MCP Apps demos](https://raw.githubusercontent.com/Language-Lit/material3-expressive/main/docs/assets/m3e-preview.webp)](https://m3e.language-lit.com)

*Interactive components and dynamic theme playground at [m3e.language-lit.com](https://m3e.language-lit.com).*

## Why this library

- **Straight from Jetpack Compose Material 3 Expressive.** Color, typography,
  shape, elevation, component metrics, and Expressive spring physics
  (`ExpressiveMotionTokens.kt`, `MotionScheme.kt`, `SwitchTokens.kt`, and
  siblings) are traced commit-by-commit in
  [TOKEN_PROVENANCE.md](docs/TOKEN_PROVENANCE.md) and compiled to deterministic
  CSS `linear()` curves — not an MUI reskin and not a wrapper over
  `@material/web`.
- **Real Expressive components.** Includes the newer Material 3 Expressive
  primitives alongside the core catalog: `WavyProgress`, morphing
  `LoadingIndicator`, connected `ButtonGroup`, `SplitButton`,
  `FloatingToolbar`, `FabMenu`, `Carousel`, `BottomSheet`, `NavigationSuite`,
  and `SegmentedButtonGroup`.
- **Zero runtime dependencies.** React 18 or 19 and React DOM are the only
  peers. The library does not require Tailwind, a content glob, a preset,
  runtime style injection, Shadow DOM, or framework-specific adapters.
- **Native web semantics & real-browser audits.** Buttons are `<button>`,
  inputs participate in native HTML forms, keyboard/RTL/reduced-motion/forced
  colors are built in, and every component is verified with a real Chromium
  rendering audit (`scripts/audit-rendering.mjs`) for shadows, hit targets, and
  state layers — not jsdom alone.
- **Tracked bundle budgets.** ~115 kB gzipped JavaScript + ~60 kB gzipped
  complete CSS (`~13.5 kB` gzipped for `tokens.css` alone) for the entire
  41-component library, enforced in CI alongside packed Vite and Next.js SSR
  consumer fixtures.

## AI & Agent UI companions

Render agent-driven interfaces with the exact same Material 3 Expressive theme
and tokens as the rest of your app. Every companion has zero runtime
dependencies and a **live, zero-API-key browser demo**:

| Protocol | Package | Live Demo | What it adds |
| --- | --- | --- | --- |
| **Google A2UI v1.0** | [`@language-lit/material3-expressive-a2ui`](https://github.com/Language-Lit/material3-expressive-a2ui) | [Try A2UI demo](https://m3e.language-lit.com/a2ui/) | Full A2UI v1.0 basic catalog + 9 Material extensions, two-way bindings, validation, and bidirectional RPCs on `@a2ui/web_core`. |
| **AG-UI / CopilotKit** | [`@language-lit/material3-expressive-ag-ui`](https://github.com/Language-Lit/material3-expressive-ag-ui) | [Try AG-UI demo](https://m3e.language-lit.com/ag-ui/) | Streaming agent chat, reasoning, tool cards, generative UI, shared drafts, human approvals, and a CopilotKit preset. |
| **MCP Apps** | [`@language-lit/material3-expressive-mcp-apps`](https://github.com/Language-Lit/material3-expressive-mcp-apps) | [Try MCP Apps demo](https://m3e.language-lit.com/mcp-apps/) | Sandboxed cross-origin `McpAppFrame` host + `McpAppProvider` for building and embedding interactive MCP tool UIs. |

## Install

```bash
npm install @language-lit/material3-expressive
```

React 18 or React 19 is the only peer requirement.

## Use

Import components from the package root and the complete stylesheet once:

```tsx
import {
  Button,
  Material3Provider,
} from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

export function App() {
  return (
    <Material3Provider colorMode="system">
      <Button>Continue</Button>
    </Material3Provider>
  )
}
```

The library does not require Tailwind, a content glob, a preset, runtime style
injection, or framework-specific adapters. `Material3Provider` defaults to the
complete theme and system color mode.

## Entry points

| Entry | Purpose |
| --- | --- |
| `@language-lit/material3-expressive` | React components, provider, and hooks |
| `@language-lit/material3-expressive/theme` | Theme creation and types; React-free |
| `@language-lit/material3-expressive/tokens` | Token schemas, defaults, and CSS generation; React-free |
| `@language-lit/material3-expressive/styles.css` | Complete tokens and component styles |

## Documentation

The full documentation, with live component demos and an interactive theme
playground, is at **[m3e.language-lit.com](https://m3e.language-lit.com)** (also
available in **[Japanese](https://m3e.language-lit.com/ja/)** and as
[`llms.txt`](https://m3e.language-lit.com/llms.txt)). It is built from this
repository — see [`site/`](site/README.md).

- [Documentation index](docs/README.md)
- [Getting started](docs/GETTING_STARTED.md)
- [Theming](docs/THEMING.md)
- [SSR and system color mode](docs/SSR.md)
- [Supported components](docs/SUPPORTED_COMPONENTS.md)
- [Token provenance (AndroidX Jetpack Compose & Material Web)](docs/TOKEN_PROVENANCE.md)
- [AG-UI guide](docs/AG_UI_GETTING_STARTED.md) · [A2UI guide](docs/A2UI_GETTING_STARTED.md) · [MCP Apps guide](docs/MCP_APPS_GETTING_STARTED.md)
- [Migrating from 0.3](docs/MIGRATION.md)
- [Web deviations](docs/WEB_DEVIATIONS.md)
- [Release notes and breaking changes](docs/RELEASE_NOTES.md)

The supported-component matrix is generated from the machine-readable inventory.
Only entries marked `conformant` are part of the advertised support surface.

T66 currently stages the [date-picker family](docs/components/DatePicker.md),
[time picker](docs/components/TimePicker.md), and
[civil date-time composition](docs/components/DateTimePicker.md) as
`experimental`. Their public APIs and examples are available for task
verification, but they do not enter the advertised support count until the
aggregate and real-browser promotion gates pass.

## Upgrading from 0.3

`1.0.0` replaces the 0.3 API entirely. The Tailwind preset, the
`components/*` subpaths, the `./styles` export, and the legacy hooks and
utilities are gone; imports move to the root entry and CSS moves to
`/styles.css`. Read the [migration guide](docs/MIGRATION.md) before upgrading.
Applications that are not ready can stay on `0.3.x`, which remains published.

## Development

```bash
npm install
npm run playground
npm run check:docs
npm run verify
```

The playground runs at `http://localhost:5173`. The aggregate verification
checks types, tests, package output, architecture, documentation, CSS, tokens,
the release contract, bundle budgets, and packed Vite/Next consumer fixtures.

## License

Created by Romullo Queiroz de Assis Bernardo, as part of
[Language Lit](https://github.com/Language-Lit).

[MIT](LICENSE). Feedback and issues are welcome in
[GitHub Issues](https://github.com/Language-Lit/material3-expressive/issues).
