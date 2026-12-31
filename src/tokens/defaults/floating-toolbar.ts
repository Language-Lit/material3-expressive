import type { ComponentTokenRegistration } from '../schema'

/**
 * v41.1.19 floating, docked, and FAB-pairing tokens. The plain toolbar
 * retains the Level 0 Compose default. The FAB pairing uses Level 1
 * for the expanded pill and leaves the FAB's own elevation to its slot.
 * External offsets and the generated Level 3 elevation are themeable
 * tokens for consumers that position and style a toolbar.
 */
export const defaultFloatingToolbarTokens = {
  component: 'floating-toolbar',
  task: 'T24',
  source: {
    id: 'androidx-material3-floating-toolbar',
    url: 'https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingToolbar.kt',
    revision: '35c039a510f61d107b3d6d3abc110e730960613d',
    accessed: '2026-12-31',
  },
  tokens: {
    'container-height': { kind: 'dimension', value: '64px' },
    'container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'content-padding': { kind: 'dimension', value: '8px' },
    'item-gap': { kind: 'dimension', value: '4px' },
    'screen-offset': { kind: 'dimension', value: '16px' },
    'vertical-screen-offset': { kind: 'dimension', value: '24px' },
    'container-elevation': { kind: 'shadow', value: { $ref: 'sys.elevation.level3.shadow' } },
    'with-fab-elevation': { kind: 'shadow', value: { $ref: 'sys.elevation.level1.shadow' } },
    'fab-gap': { kind: 'dimension', value: '8px' },
    'docked-container-height': { kind: 'dimension', value: '64px' },
    'docked-padding-inline': { kind: 'dimension', value: '16px' },
    'docked-container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerNone' } },

    'standard-container-color': { kind: 'color', value: { $ref: 'sys.color.surfaceContainer' } },
    'standard-content-color': { kind: 'color', value: { $ref: 'sys.color.onSurface' } },
    'vibrant-container-color': { kind: 'color', value: { $ref: 'sys.color.primaryContainer' } },
    'vibrant-content-color': { kind: 'color', value: { $ref: 'sys.color.onPrimaryContainer' } },
  },
} as const satisfies ComponentTokenRegistration
