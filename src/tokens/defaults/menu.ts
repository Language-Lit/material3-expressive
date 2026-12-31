import type { ComponentTokenRegistration } from '../schema'

/** Baseline Menu and Select share the T17 roles. ADR 0047 records the
 * Expressive roles from StandardMenuTokens, VibrantMenuTokens and SegmentedMenuTokens. */
export const defaultMenuTokens = {
  component: 'menu',
  task: 'T17',
  source: {
    id: 'androidx-material3-menu',
    url: 'https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt',
    revision: '35c039a510f61d107b3d6d3abc110e730960613d',
    accessed: '2026-12-31',
  },
  tokens: {
    'container-color': {
      kind: 'color', value: { $ref: 'sys.color.surfaceContainer' },
    },
    'container-shape': {
      kind: 'shape', value: { $ref: 'sys.shape.corners.cornerExtraSmall' },
    },
    'container-shadow': {
      kind: 'shadow', value: { $ref: 'sys.elevation.level2.shadow' },
    },
    'container-padding-block': { kind: 'dimension', value: '8px' },
    'container-min-width': { kind: 'dimension', value: '112px' },
    'container-max-width': { kind: 'dimension', value: '280px' },
    'viewport-margin': { kind: 'dimension', value: '8px' },
    'item-min-height': { kind: 'dimension', value: '48px' },
    'item-padding-inline': { kind: 'dimension', value: '12px' },
    'item-container-shape': {
      kind: 'shape', value: { $ref: 'sys.shape.corners.cornerNone' },
    },
    'item-focus-ring-color': { kind: 'color', value: { $ref: 'sys.color.secondary' } },
    'item-label-color': { kind: 'color', value: { $ref: 'sys.color.onSurface' } },
    'item-leading-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onSurfaceVariant' },
    },
    'item-trailing-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onSurfaceVariant' },
    },
    'item-icon-size': { kind: 'dimension', value: '24px' },
    'item-disabled-label-color': { kind: 'color', value: { $ref: 'sys.color.onSurface' } },
    'item-disabled-label-opacity': { kind: 'opacity', value: 0.38 },
    'item-disabled-leading-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onSurface' },
    },
    'item-disabled-leading-icon-opacity': { kind: 'opacity', value: 0.38 },
    'item-disabled-trailing-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onSurface' },
    },
    'item-disabled-trailing-icon-opacity': { kind: 'opacity', value: 0.38 },
    'item-checked-container-color': {
      kind: 'color', value: { $ref: 'sys.color.tertiaryContainer' },
    },
    'item-checked-label-color': {
      kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' },
    },
    'item-checked-leading-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' },
    },
    'item-checked-trailing-icon-color': {
      kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' },
    },
    'item-checked-disabled-container-color': {
      kind: 'color', value: { $ref: 'sys.color.tertiaryContainer' },
    },
    'item-checked-disabled-container-opacity': { kind: 'opacity', value: 0.38 },
    'item-checked-disabled-label-color': {
      kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' },
    },
    'item-checked-disabled-label-opacity': { kind: 'opacity', value: 0.38 },
    'expressive-container-color': { kind: 'color', value: { $ref: 'sys.color.surfaceContainerLow' } },
    'expressive-container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerLarge' } },
    'expressive-group-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerSmall' } },
    'expressive-group-padding': { kind: 'dimension', value: '4px' },
    'expressive-group-gap': { kind: 'dimension', value: '2px' },
    'expressive-item-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerSmall' } },
    'expressive-item-hovered-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerMedium' } },
    'expressive-item-pressed-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerMedium' } },
    'expressive-item-selected-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'expressive-item-supporting-text-color': { kind: 'color', value: { $ref: 'sys.color.onSurfaceVariant' } },
    'vibrant-container-color': { kind: 'color', value: { $ref: 'sys.color.tertiaryContainer' } },
    'vibrant-item-label-color': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
    'vibrant-item-icon-color': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
    'vibrant-item-disabled-color': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
    'vibrant-item-checked-container-color': { kind: 'color', value: { $ref: 'sys.color.tertiary' } },
    'vibrant-item-checked-label-color': { kind: 'color', value: { $ref: 'sys.color.onTertiary' } },
    'vibrant-item-checked-icon-color': { kind: 'color', value: { $ref: 'sys.color.onTertiary' } },
  },
} as const satisfies ComponentTokenRegistration
