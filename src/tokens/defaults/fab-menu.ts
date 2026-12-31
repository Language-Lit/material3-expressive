import type { ComponentTokenRegistration } from '../schema'

/**
 * FAB menu geometry and color roles from FabBaselineTokens and the three
 * FabMenu container palettes. Each trigger morphs to the same close button.
 * See ADR 0024 and the T78 follow-up in ADR 0047.
 */
export const defaultFabMenuTokens = {
  component: 'fab-menu',
  task: 'T24',
  source: {
    id: 'androidx-material3-fab-menu',
    url: 'https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt',
    revision: '35c039a510f61d107b3d6d3abc110e730960613d',
    accessed: '2026-12-31',
  },
  tokens: {
    'trigger-size': { kind: 'dimension', value: '56px' },
    'trigger-size-expanded': { kind: 'dimension', value: '56px' },
    'trigger-size-medium': { kind: 'dimension', value: '80px' },
    'trigger-size-large': { kind: 'dimension', value: '96px' },
    'trigger-shape-medium': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.largeIncreased' } },
    'trigger-shape-large': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.extraLarge' } },
    'trigger-icon-size-medium': { kind: 'dimension', value: '28px' },
    'trigger-icon-size-large': { kind: 'dimension', value: '36px' },
    'trigger-shape-collapsed': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.large' } },
    'trigger-shape-expanded': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'trigger-icon-size-collapsed': { kind: 'dimension', value: '24px' },
    'trigger-icon-size-expanded': { kind: 'dimension', value: '20px' },
    'trigger-container-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.primaryContainer' } },
    'trigger-container-color-expanded': { kind: 'color', value: { $ref: 'sys.color.primary' } },
    'trigger-content-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.onPrimaryContainer' } },
    'trigger-content-color-expanded': { kind: 'color', value: { $ref: 'sys.color.onPrimary' } },
    'trigger-elevation': { kind: 'shadow', value: { $ref: 'sys.elevation.level3.shadow' } },

    'button-gap': { kind: 'dimension', value: '8px' },

    'item-height': { kind: 'dimension', value: '56px' },
    'item-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'item-icon-size': { kind: 'dimension', value: '24px' },
    'item-leading-space': { kind: 'dimension', value: '24px' },
    'item-trailing-space': { kind: 'dimension', value: '24px' },
    'item-icon-label-gap': { kind: 'dimension', value: '8px' },
    'item-gap': { kind: 'dimension', value: '4px' },
    'item-container-color': { kind: 'color', value: { $ref: 'sys.color.primaryContainer' } },
    'item-content-color': { kind: 'color', value: { $ref: 'sys.color.onPrimaryContainer' } },
    'item-elevation': { kind: 'shadow', value: { $ref: 'sys.elevation.level0.shadow' } },

    'secondary-trigger-container-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.secondaryContainer' } },
    'secondary-trigger-content-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.onSecondaryContainer' } },
    'secondary-trigger-container-color-expanded': { kind: 'color', value: { $ref: 'sys.color.secondary' } },
    'secondary-trigger-content-color-expanded': { kind: 'color', value: { $ref: 'sys.color.onSecondary' } },
    'secondary-item-container-color': { kind: 'color', value: { $ref: 'sys.color.secondaryContainer' } },
    'secondary-item-content-color': { kind: 'color', value: { $ref: 'sys.color.onSecondaryContainer' } },

    'tertiary-trigger-container-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.tertiaryContainer' } },
    'tertiary-trigger-content-color-collapsed': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
    'tertiary-trigger-container-color-expanded': { kind: 'color', value: { $ref: 'sys.color.tertiary' } },
    'tertiary-trigger-content-color-expanded': { kind: 'color', value: { $ref: 'sys.color.onTertiary' } },
    'tertiary-item-container-color': { kind: 'color', value: { $ref: 'sys.color.tertiaryContainer' } },
    'tertiary-item-content-color': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
  },
} as const satisfies ComponentTokenRegistration
