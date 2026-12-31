import type { ComponentTokenRegistration } from '../schema'

/**
 * Standard and connected button group spacing and shape tokens.
 * The standard scales are the CSS approximation documented in ADR 0023.
 */
export const defaultButtonGroupTokens = {
  component: 'button-group',
  task: 'T23',
  source: {
    id: 'androidx-material3-button-group',
    url: 'https://android.googlesource.com/platform/frameworks/support/+/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ButtonGroup.kt',
    revision: '35c039a510f61d107b3d6d3abc110e730960613d',
    accessed: '2026-12-31',
  },
  tokens: {
    'between-space': { kind: 'dimension', value: '12px' },
    'pressed-scale': { kind: 'string', value: '1.08' },
    'neighbor-scale': { kind: 'string', value: '0.94' },
    'connected-between-space': { kind: 'dimension', value: '2px' },
    'connected-extra-small-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.small' } },
    'connected-extra-small-pressed-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.extraSmall' } },
    'connected-small-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.small' } },
    'connected-small-pressed-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.extraSmall' } },
    'connected-medium-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.small' } },
    'connected-medium-pressed-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.extraSmall' } },
    'connected-large-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.large' } },
    'connected-large-pressed-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.medium' } },
    'connected-extra-large-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.largeIncreased' } },
    'connected-extra-large-pressed-inner-corner': { kind: 'dimension', value: { $ref: 'sys.shape.cornerValues.large' } },
    'connected-outer-corner': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
    'connected-selected-corner': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
  },
} as const satisfies ComponentTokenRegistration
