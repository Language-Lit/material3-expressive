import { defaultTokenSet, generateTokenCss } from '../../src/tokens'
import { generateTokenStyle } from '../../src/tokens/css'

describe('token CSS generation', () => {
  const css = generateTokenCss(defaultTokenSet)

  it('is deterministic and fully namespaced', () => {
    expect(generateTokenCss(defaultTokenSet)).toBe(css)
    expect(css).toContain('@layer m3e.tokens')
    expect(css).not.toContain('--md-')
    expect(css).not.toMatch(/--(?!m3e-)[a-z]/)
  })

  it('emits reference and system layers for all color modes', () => {
    expect(css).toContain('--m3e-ref-palette-primary-40: #6750a4;')
    expect(css).toContain('--m3e-sys-color-primary: var(--m3e-ref-palette-primary-40);')
    expect(css).toContain('[data-m3e-color-mode="light"], [data-m3e-color-mode="system"]')
    expect(css).toContain('[data-m3e-color-mode="dark"]')
    expect(css).toContain('.m3e-theme[data-m3e-color-mode="system"]')
    expect(css).toContain('--m3e-theme-color-dark-primary: var(--m3e-ref-palette-primary-80);')
    expect(css).toContain('@media (prefers-color-scheme: dark)')
  })

  it('emits connected group geometry and selected Button shapes and colors', () => {
    expect(css).toContain('--m3e-comp-button-group-between-space: 12px;')
    expect(css).toContain('--m3e-comp-button-group-connected-between-space: 2px;')
    expect(css).toContain('--m3e-comp-button-group-connected-extra-large-inner-corner: var(--m3e-sys-shape-corner-value-large-increased);')
    expect(css).toContain('--m3e-comp-button-group-connected-medium-pressed-inner-corner: var(--m3e-sys-shape-corner-value-extra-small);')
    expect(css).toContain('--m3e-comp-button-group-connected-selected-corner: var(--m3e-sys-shape-corner-full);')
    expect(css).toContain('--m3e-comp-button-extra-small-selected-container-shape-round: var(--m3e-sys-shape-corner-medium);')
    expect(css).toContain('--m3e-comp-button-extra-large-selected-container-shape-square: 68px;')
    expect(css).toContain('--m3e-comp-button-filled-unselected-container-color: var(--m3e-sys-color-surface-container);')
    expect(css).toContain('--m3e-comp-button-tonal-selected-content-color: var(--m3e-sys-color-on-secondary);')
    expect(css).toContain('--m3e-comp-button-outlined-selected-outline-color: transparent;')
  })

  it('emits Menu grouping, item shapes, and vibrant color aliases', () => {
    expect(css).toContain('--m3e-comp-menu-expressive-container-color: var(--m3e-sys-color-surface-container-low);')
    expect(css).toContain('--m3e-comp-menu-expressive-container-shape: var(--m3e-sys-shape-corner-large);')
    expect(css).toContain('--m3e-comp-menu-expressive-group-shape: var(--m3e-sys-shape-corner-small);')
    expect(css).toContain('--m3e-comp-menu-expressive-group-gap: 2px;')
    expect(css).toContain('--m3e-comp-menu-expressive-group-padding: 4px;')
    expect(css).toContain('--m3e-comp-menu-expressive-item-shape: var(--m3e-sys-shape-corner-small);')
    expect(css).toContain('--m3e-comp-menu-expressive-item-hovered-shape: var(--m3e-sys-shape-corner-medium);')
    expect(css).toContain('--m3e-comp-menu-expressive-item-pressed-shape: var(--m3e-sys-shape-corner-medium);')
    expect(css).toContain('--m3e-comp-menu-expressive-item-selected-shape: var(--m3e-sys-shape-corner-full);')
    expect(css).toContain('--m3e-comp-menu-expressive-item-supporting-text-color: var(--m3e-sys-color-on-surface-variant);')
    expect(css).toContain('--m3e-comp-menu-vibrant-container-color: var(--m3e-sys-color-tertiary-container);')
    expect(css).toContain('--m3e-comp-menu-vibrant-item-checked-container-color: var(--m3e-sys-color-tertiary);')
    expect(css).toContain('--m3e-comp-menu-vibrant-item-checked-icon-color: var(--m3e-sys-color-on-tertiary);')
  })

  it('emits floating toolbar FAB and docked tokens and scroll time-picker tokens', () => {
    expect(css).toContain('--m3e-comp-floating-toolbar-vertical-screen-offset: 24px;')
    expect(css).toContain('--m3e-comp-floating-toolbar-container-elevation: var(--m3e-sys-elevation-level3-shadow);')
    expect(css).toContain('--m3e-comp-floating-toolbar-with-fab-elevation: var(--m3e-sys-elevation-level1-shadow);')
    expect(css).toContain('--m3e-comp-floating-toolbar-fab-gap: 8px;')
    expect(css).toContain('--m3e-comp-floating-toolbar-docked-container-height: 64px;')
    expect(css).toContain('--m3e-comp-floating-toolbar-docked-padding-inline: 16px;')
    expect(css).toContain('--m3e-comp-floating-toolbar-docked-container-shape: var(--m3e-sys-shape-corner-none);')
    expect(css).toContain('--m3e-comp-time-picker-scroll-container-height: 120px;')
    expect(css).toContain('--m3e-comp-time-picker-scroll-item-height: 40px;')
    expect(css).toContain('--m3e-comp-time-picker-scroll-item-gap: 16px;')
    expect(css).toContain('--m3e-comp-time-picker-scroll-selected-container-color: var(--m3e-sys-color-primary-container);')
    expect(css).toContain('--m3e-comp-time-picker-scroll-selected-label-color: var(--m3e-sys-color-on-primary-container);')
    expect(css).toContain('--m3e-comp-time-picker-scroll-container-shape: var(--m3e-sys-shape-corner-medium);')
  })

  it('emits typography, shape, motion, elevation, state, and density tokens', () => {
    expect(css).toContain('--m3e-sys-typescale-emphasized-display-large-font-weight')
    expect(css).toContain('--m3e-sys-shape-corner-extra-extra-large: 48px;')
    expect(css).toContain('--m3e-sys-motion-expressive-fast-spatial-damping-ratio: 0.6;')
    expect(css).toContain('--m3e-sys-motion-expressive-default-effects-duration: 231ms;')
    expect(css).toContain('--m3e-sys-motion-expressive-default-effects-easing: linear(')
    expect(css).toMatch(
      /--m3e-sys-motion-expressive-default-spatial-easing: linear\([^;]*1\.01/,
    )
    expect(css).toContain('--m3e-sys-elevation-level0-shadow:')
    expect(css).toContain('--m3e-sys-state-hover: 0.08;')
    expect(css).toContain('--m3e-sys-density-minimum-interactive-target: 48px;')
    expect(css).toContain(
      '--m3e-comp-surface-container-color: var(--m3e-sys-color-surface);',
    )
    expect(css).toContain(
      '--m3e-comp-surface-container-shadow: var(--m3e-sys-elevation-level0-shadow);',
    )
    expect(css).toContain('--m3e-comp-icon-size: 24px;')
    expect(css).toContain('--m3e-comp-icon-symbol-roundness: 50;')
    expect(css).toContain('--m3e-comp-button-extra-small-container-height: 32px;')
    expect(css).toContain('--m3e-comp-button-extra-large-container-height: 136px;')
    expect(css).toContain('--m3e-comp-button-text-content-color: var(--m3e-sys-color-primary);')
    expect(css).toContain('--m3e-comp-button-text-disabled-content-color: var(--m3e-sys-color-on-surface);')
    expect(css).toContain('--m3e-comp-split-button-minimum-interactive-target: var(--m3e-sys-density-minimum-interactive-target);')
    expect(css).toContain('--m3e-comp-split-button-extra-small-icon-spacing: 4px;')
    expect(css).toContain('--m3e-comp-fab-menu-trigger-size-medium: 80px;')
    expect(css).toContain('--m3e-comp-fab-menu-item-elevation: var(--m3e-sys-elevation-level0-shadow);')
    expect(css).toContain('--m3e-comp-date-picker-navigation-content-color: var(--m3e-sys-color-on-surface-variant);')
    expect(css).toContain('--m3e-comp-icon-button-extra-small-container-width-narrow: 28px;')
    expect(css).toContain('--m3e-comp-icon-button-extra-large-container-width-wide: 184px;')
    expect(css).toContain('--m3e-comp-floating-action-button-medium-container-size: 80px;')
    expect(css).toContain('--m3e-comp-floating-action-button-toggle-selected-icon-size: 20px;')
    expect(css).toContain('--m3e-comp-floating-action-button-secondary-container-container-color: var(--m3e-sys-color-secondary-container);')
    expect(css).toContain('--m3e-comp-floating-action-button-toggle-tertiary-selected-content-color: var(--m3e-sys-color-on-tertiary);')
    expect(css).toContain('--m3e-comp-loading-indicator-active-size: 38px;')
    expect(css).toContain('--m3e-comp-loading-indicator-container-shape: var(--m3e-sys-shape-corner-full);')
    expect(css).toContain('--m3e-comp-loading-indicator-contained-container-color: var(--m3e-sys-color-primary-container);')
    expect(css).toContain('--m3e-comp-loading-indicator-contained-active-indicator-color: var(--m3e-sys-color-on-primary-container);')
    expect(css).toContain(
      '--m3e-comp-card-filled-container-color: var(--m3e-sys-color-surface-container-highest);',
    )
    expect(css).toContain(
      '--m3e-comp-card-elevated-hover-container-shadow: var(--m3e-sys-elevation-level2-shadow);',
    )
    expect(css).toContain('--m3e-comp-card-outlined-outline-width: 1px;')
    expect(css).toContain('--m3e-comp-chip-container-height: 32px;')
    expect(css).toContain('--m3e-comp-chip-icon-size: 18px;')
    expect(css).toContain(
      '--m3e-comp-chip-expressive-selected-shape: var(--m3e-sys-shape-corner-full);',
    )
    expect(css).toContain(
      '--m3e-comp-chip-filter-elevated-hover-shadow: var(--m3e-sys-elevation-level2-shadow);',
    )
    expect(css).toContain('--m3e-comp-list-item-one-line-container-height: 56px;')
    expect(css).toContain('--m3e-comp-list-item-segmented-gap: 2px;')
    expect(css).toContain(
      '--m3e-comp-list-item-selected-container-color: var(--m3e-sys-color-secondary-container);',
    )
    expect(css).toContain(
      '--m3e-comp-list-item-reorder-dragged-container-shadow: var(--m3e-sys-elevation-level4-shadow);',
    )
    expect(css).toContain('--m3e-comp-slider-track-height: 16px;')
    expect(css).toContain('--m3e-comp-slider-handle-width: 4px;')
    expect(css).toContain(
      '--m3e-comp-slider-active-track-color: var(--m3e-sys-color-primary);',
    )
    expect(css).toContain('--m3e-comp-checkbox-container-size: 18px;')
    expect(css).toContain(
      '--m3e-comp-checkbox-checked-container-color: var(--m3e-sys-color-primary);',
    )
    expect(css).toContain('--m3e-comp-radio-container-size: 20px;')
    expect(css).toContain(
      '--m3e-comp-radio-selected-icon-color: var(--m3e-sys-color-primary);',
    )
    expect(css).toContain('--m3e-comp-switch-track-width: 52px;')
    expect(css).toContain(
      '--m3e-comp-switch-selected-track-color: var(--m3e-sys-color-primary);',
    )
    expect(css).toContain('--m3e-comp-text-field-min-container-block-size: 56px;')
    expect(css).toContain(
      '--m3e-comp-text-field-label-color: var(--m3e-sys-color-on-surface-variant);',
    )
    expect(css).toContain(
      '--m3e-comp-text-field-filled-container-color: var(--m3e-sys-color-surface-container-highest);',
    )
    expect(css).toContain(
      '--m3e-comp-text-field-outlined-outline-color: var(--m3e-sys-color-outline);',
    )
    expect(css).toContain('--m3e-comp-segmented-button-group-container-height: 40px;')
    expect(css).toContain(
      '--m3e-comp-segmented-button-group-active-container-color: var(--m3e-sys-color-secondary-container);',
    )
    expect(css).toContain(
      '--m3e-comp-segmented-button-group-border-color: var(--m3e-sys-color-outline);',
    )
    expect(css).toContain(
      '--m3e-comp-dialog-container-color: var(--m3e-sys-color-surface-container-high);',
    )
    expect(css).toContain(
      '--m3e-comp-dialog-container-shape: var(--m3e-sys-shape-corner-extra-large);',
    )
    expect(css).toContain('--m3e-comp-dialog-scrim-opacity: 0.32;')
    expect(css).toContain(
      '--m3e-comp-menu-container-color: var(--m3e-sys-color-surface-container);',
    )
    expect(css).toContain(
      '--m3e-comp-menu-container-shape: var(--m3e-sys-shape-corner-extra-small);',
    )
    expect(css).toContain(
      '--m3e-comp-menu-item-checked-container-color: var(--m3e-sys-color-tertiary-container);',
    )
    expect(css).toContain(
      '--m3e-comp-tooltip-plain-container-color: var(--m3e-sys-color-inverse-surface);',
    )
    expect(css).toContain(
      '--m3e-comp-tooltip-rich-container-shape: var(--m3e-sys-shape-corner-medium);',
    )
    expect(css).toContain(
      '--m3e-comp-snackbar-container-color: var(--m3e-sys-color-inverse-surface);',
    )
    expect(css).toContain(
      '--m3e-comp-snackbar-action-label-color: var(--m3e-sys-color-inverse-primary);',
    )
    expect(css).toContain(
      '--m3e-comp-tabs-indicator-color: var(--m3e-sys-color-primary);',
    )
    expect(css).toContain(
      '--m3e-comp-tabs-secondary-active-label-color: var(--m3e-sys-color-on-surface);',
    )
    expect(css).toContain(
      '--m3e-comp-navigation-bar-item-active-indicator-color: var(--m3e-sys-color-secondary-container);',
    )
    expect(css).toContain(
      '--m3e-comp-navigation-bar-item-horizontal-active-label-color: var(--m3e-sys-color-on-secondary-container);',
    )
    expect(css).toContain('--m3e-comp-navigation-bar-item-horizontal-active-indicator-height: 40px;')
    expect(css).toContain(
      '--m3e-comp-navigation-rail-item-active-label-color: var(--m3e-sys-color-secondary);',
    )
    expect(css).toContain(
      '--m3e-comp-navigation-rail-expanded-item-active-label-color: var(--m3e-sys-color-on-secondary-container);',
    )
    expect(css).toContain('--m3e-comp-navigation-rail-expanded-item-height: 56px;')
    expect(css).toContain('--m3e-comp-navigation-rail-expanded-modal-container-shape: var(--m3e-sys-shape-corner-large-end);')
    expect(css).toContain('--m3e-comp-navigation-rail-scrim-opacity: 0.32;')
    expect(css).toContain(
      '--m3e-comp-navigation-drawer-container-width: 360px;',
    )
    expect(css).toContain(
      '--m3e-comp-divider-color: var(--m3e-sys-color-outline-variant);',
    )
    expect(css).toContain('--m3e-comp-divider-thickness: 1px;')
  })

  it('contains no unresolved custom-property references', () => {
    const definitions = new Set(
      [...css.matchAll(/(--m3e-[a-z0-9-]+)\s*:/g)].map((match) => match[1]),
    )
    expect(definitions.size).toBe(2043)
    for (const match of css.matchAll(/var\(\s*(--m3e-[a-z0-9-]+)/g)) {
      expect(definitions.has(match[1]), match[1]).toBe(true)
    }
  })

  it('creates deterministic React-free custom-property maps for a resolved mode', () => {
    const style = generateTokenStyle(defaultTokenSet, 'dark')
    expect(style['--m3e-sys-color-primary']).toBe('var(--m3e-ref-palette-primary-80)')
    expect(style['--m3e-sys-density-scale']).toBe('0')
    expect(Object.isFrozen(style)).toBe(true)
    expect(generateTokenStyle(defaultTokenSet, 'dark')).toEqual(style)
  })
})
