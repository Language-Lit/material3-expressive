import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const css = readFileSync(
  fileURLToPath(new URL('../../../src/components/FabMenu/FabMenu.css', import.meta.url)),
  'utf8',
)

describe('FabMenu stylesheet contract', () => {
  it('maps sourced color and geometry through stable component variables', () => {
    expect(css).toContain('var(--m3e-comp-fab-menu-trigger-container-color-collapsed)')
    expect(css).toContain('var(--m3e-comp-fab-menu-trigger-container-color-expanded)')
    expect(css).toContain('var(--m3e-comp-fab-menu-trigger-shape-collapsed)')
    expect(css).toContain('var(--m3e-comp-fab-menu-trigger-shape-expanded)')
    expect(css).toContain('var(--m3e-comp-fab-menu-item-container-color)')
    expect(css).not.toMatch(/#[0-9a-f]{3,8}/i)
  })

  it('animates the trigger size and shape with spatial motion and its colors with effects motion', () => {
    for (const property of ['inline-size', 'block-size', 'border-radius']) {
      expect(css).toContain(`${property} var(--m3e-sys-motion-expressive-fast-spatial-duration)`)
    }
    expect(css).toContain('background-color var(--m3e-sys-motion-expressive-fast-effects-duration)')
    expect(css).toContain('--m3e-fab-menu-trigger-size: var(--m3e-comp-fab-menu-trigger-size-expanded)')
  })

  it('stages each item slot with a per-item transition-delay set from the component', () => {
    expect(css).toContain('.m3e-fab-menu__item-slot')
    expect(css).toContain('transition-delay')
  })

  it('contains the state paint within the corners while keeping the trigger shadow visible', () => {
    expect(css).toMatch(/\.m3e-fab-menu__trigger::before,\s*\.m3e-fab-menu-item::before\s*\{[^}]*background: currentColor;[^}]*border-radius: inherit/)
    expect(css).not.toMatch(/\.m3e-fab-menu__trigger\s*\{[^}]*overflow\s*:/)
    for (const state of ['hover', 'focus', 'pressed']) {
      expect(css).toContain(`opacity: var(--m3e-sys-state-${state})`)
    }
  })

  it('cross-fades the trigger icon between collapsed and expanded state', () => {
    expect(css).toContain('[data-m3e-icon="default"]')
    expect(css).toContain('[data-m3e-icon="close"]')
  })

  it('becomes immediate under reduced motion', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
    expect(css).toContain('transition: none')
  })

  it('keeps every part visibly distinct in forced colors', () => {
    expect(css).toContain('@media (forced-colors: active)')
    expect(css).toContain('ButtonText')
    expect(css).toContain('forced-color-adjust: none')
  })
})
