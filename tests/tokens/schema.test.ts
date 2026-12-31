import {
  COLOR_ROLE_NAMES,
  MOTION_CATEGORY_NAMES,
  MOTION_SCHEME_NAMES,
  MOTION_SPEED_NAMES,
  PALETTE_TOKEN_NAMES,
  SHAPE_CORNER_VALUE_NAMES,
  SHAPE_ROLE_NAMES,
  STATE_OPACITY_NAMES,
  TYPOGRAPHY_EMPHASES,
  TYPOGRAPHY_ROLE_NAMES,
  defaultTokenSet,
  isDeeplyFrozen,
  validateTokenSet,
} from '../../src/tokens'

describe('default token schema', () => {
  it('contains every approved foundation domain and role', () => {
    expect(PALETTE_TOKEN_NAMES).toHaveLength(96)
    expect(COLOR_ROLE_NAMES).toHaveLength(49)
    expect(TYPOGRAPHY_EMPHASES).toEqual(['baseline', 'emphasized'])
    expect(TYPOGRAPHY_ROLE_NAMES).toHaveLength(15)
    expect(SHAPE_CORNER_VALUE_NAMES).toHaveLength(9)
    expect(SHAPE_ROLE_NAMES).toHaveLength(15)
    expect(MOTION_SCHEME_NAMES).toEqual(['standard', 'expressive'])
    expect(MOTION_SPEED_NAMES).toEqual(['fast', 'default', 'slow'])
    expect(MOTION_CATEGORY_NAMES).toEqual(['spatial', 'effects'])
    expect(STATE_OPACITY_NAMES).toEqual(['disabled', 'dragged', 'focus', 'hover', 'pressed'])
    expect(defaultTokenSet.system.elevation).toHaveProperty('level5')
    expect(defaultTokenSet.system.density).toEqual({
      scale: 0,
      minimumInteractiveTarget: '48px',
    })
  })

  it('is complete, source-traced, deeply immutable, and serializable', () => {
    expect(validateTokenSet(defaultTokenSet)).toEqual({ success: true, issues: [] })
    expect(defaultTokenSet.metadata.materialVersion).toBe('34.0.21')
    expect(defaultTokenSet.metadata.sources).toHaveLength(2)
    expect(defaultTokenSet.metadata.sources.every((source) => source.accessed === '2026-07-19')).toBe(true)
    expect(isDeeplyFrozen(defaultTokenSet)).toBe(true)
    expect(defaultTokenSet.componentTokens).toHaveLength(38)
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'surface',
      task: 'T04',
      source: expect.objectContaining({ accessed: '2026-07-19' }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'icon',
      task: 'T06',
      source: expect.objectContaining({ accessed: '2026-07-19' }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'button',
      task: 'T07',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'button-group',
      task: 'T23',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'split-button',
      task: 'T23',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'icon-button',
      task: 'T08',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'floating-toolbar',
      task: 'T24',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'time-picker',
      task: 'T66',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'fab-menu',
      task: 'T24',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'floating-action-button',
      task: 'T09',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'card',
      task: 'T10',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'chip',
      task: 'T38',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'list-item',
      task: 'T40',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'slider',
      task: 'T39',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-23',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'checkbox',
      task: 'T11',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'radio',
      task: 'T12',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'switch',
      task: 'T13',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'text-field',
      task: 'T14',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'segmented-button-group',
      task: 'T15',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'dialog',
      task: 'T16',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'menu',
      task: 'T17',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
      tokens: expect.objectContaining({
        'expressive-group-gap': { kind: 'dimension', value: '2px' },
        'expressive-group-padding': { kind: 'dimension', value: '4px' },
        'expressive-container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerLarge' } },
        'expressive-item-selected-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerFull' } },
        'vibrant-item-disabled-color': { kind: 'color', value: { $ref: 'sys.color.onTertiaryContainer' } },
        'vibrant-item-checked-label-color': { kind: 'color', value: { $ref: 'sys.color.onTertiary' } },
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'tooltip',
      task: 'T18',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'snackbar',
      task: 'T18',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'tabs',
      task: 'T19',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'navigation-bar',
      task: 'T20',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
      tokens: expect.objectContaining({
        'item-active-label-color': { kind: 'color', value: { $ref: 'sys.color.secondary' } },
        'item-horizontal-active-label-color': { kind: 'color', value: { $ref: 'sys.color.onSecondaryContainer' } },
        'item-horizontal-active-indicator-height': { kind: 'dimension', value: '40px' },
        'item-horizontal-active-indicator-padding-inline': { kind: 'dimension', value: '16px' },
        'item-horizontal-icon-label-gap': { kind: 'dimension', value: '4px' },
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'navigation-rail',
      task: 'T20',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
      tokens: expect.objectContaining({
        'container-width': { kind: 'dimension', value: '96px' },
        'expanded-container-color': { kind: 'color', value: { $ref: 'sys.color.surface' } },
        'expanded-modal-container-color': { kind: 'color', value: { $ref: 'sys.color.surfaceContainer' } },
        'expanded-modal-container-shadow': { kind: 'shadow', value: { $ref: 'sys.elevation.level2.shadow' } },
        'expanded-modal-container-shape': { kind: 'shape', value: { $ref: 'sys.shape.corners.cornerLargeEnd' } },
        'expanded-container-min-width': { kind: 'dimension', value: '220px' },
        'expanded-container-max-width': { kind: 'dimension', value: '360px' },
        'expanded-item-height': { kind: 'dimension', value: '56px' },
        'expanded-item-padding-inline': { kind: 'dimension', value: '16px' },
        'expanded-item-icon-label-gap': { kind: 'dimension', value: '8px' },
        'expanded-item-active-label-color': { kind: 'color', value: { $ref: 'sys.color.onSecondaryContainer' } },
        'scrim-color': { kind: 'color', value: { $ref: 'sys.color.scrim' } },
        'scrim-opacity': { kind: 'opacity', value: 0.32 },
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'navigation-drawer',
      task: 'T20',
      source: expect.objectContaining({
        revision: '225f50d42bf0adeb2abf4b6109befb5ab6ce4efc',
        accessed: '2026-07-20',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'linear-progress',
      task: 'T21',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'circular-progress',
      task: 'T21',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'wavy-progress',
      task: 'T21',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'loading-indicator',
      task: 'T22',
      source: expect.objectContaining({
        revision: '35c039a510f61d107b3d6d3abc110e730960613d',
        accessed: '2026-12-31',
      }),
    }))
    expect(defaultTokenSet.componentTokens).toContainEqual(expect.objectContaining({
      component: 'divider',
      task: 'T42',
      source: expect.objectContaining({
        revision: 'a90df2fc27e026b9ad2ed569f203a260c1041fab',
        accessed: '2026-07-24',
      }),
    }))

    const roundTrip = JSON.parse(JSON.stringify(defaultTokenSet))
    expect(validateTokenSet(roundTrip)).toEqual({ success: true, issues: [] })
  })

  it('keeps baseline and emphasized typography visually aligned except for emphasis weight', () => {
    for (const role of TYPOGRAPHY_ROLE_NAMES) {
      const baseline = defaultTokenSet.system.typography.baseline[role]
      const emphasized = defaultTokenSet.system.typography.emphasized[role]
      expect(emphasized.fontFamily).toEqual(baseline.fontFamily)
      expect(emphasized.fontSize).toBe(baseline.fontSize)
      expect(emphasized.lineHeight).toBe(baseline.lineHeight)
      expect(emphasized.letterSpacing).toBe(baseline.letterSpacing)
      expect(emphasized.axes.wght).toBeGreaterThan(baseline.axes.wght)
    }
  })
})
