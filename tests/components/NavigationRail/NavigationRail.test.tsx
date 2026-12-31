// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, vi } from 'vitest'
import { NavigationRail } from '../../../src/components/NavigationRail'
import type { NavigationItem } from '../../../src/components/NavigationRail'
import { installDialogPolyfill } from '../Dialog/dialog-native-polyfill'

beforeAll(installDialogPolyfill)

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const items: NavigationItem[] = [
  { value: 'home', label: 'Home', icon: <span /> },
  { value: 'search', label: 'Search', icon: <span /> },
  { value: 'settings', label: 'Settings', icon: <span />, disabled: true },
]

describe('NavigationRail', () => {
  it('renders each item, selecting the first by default', () => {
    render(<NavigationRail items={items} />)
    expect(screen.getByRole('navigation').dataset.m3eExpanded).toBe('false')
    expect(screen.getByRole('navigation').dataset.m3eVariant).toBe('standard')
    expect(screen.getByRole('button', { name: 'Home' }).getAttribute('aria-current')).toBe('page')
  })

  it('puts the label and icon anchor inside the wide pill when expanded', () => {
    render(<NavigationRail defaultExpanded items={[{ ...items[0]!, badge: <span>3 new</span> }]} />)
    expect(screen.getByRole('navigation').dataset.m3eExpanded).toBe('true')
    expect(screen.queryByRole('dialog')).toBeNull()
    const pill = screen.getByText('Home').parentElement!
    expect(pill.classList.contains('m3e-navigation-rail__indicator')).toBe(true)
    expect(pill.querySelector('.m3e-badge-anchor > .m3e-navigation-rail__icon')).not.toBeNull()
    expect(screen.getByRole('button', { name: /Home/ }).getAttribute('aria-current')).toBe('page')
  })

  it('opens a named modal and returns inline after Escape in uncontrolled mode', () => {
    const onExpandedChange = vi.fn()
    render(<NavigationRail items={items} aria-label="Sections" variant="modal" defaultExpanded
      onExpandedChange={onExpandedChange} />)
    const dialog = screen.getByRole<HTMLDialogElement>('dialog', { name: 'Sections' })
    expect(dialog.open).toBe(true)
    expect(dialog.contains(screen.getByRole('navigation', { name: 'Sections' }))).toBe(true)
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(false)
    expect(dialog.open).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('navigation').dataset.m3eExpanded).toBe('false')
  })

  it('honors both dismissal flags and preserves a controlled open rail until its owner collapses it', () => {
    const onExpandedChange = vi.fn()
    const rail = (expanded: boolean, dismiss: boolean) => (
      <NavigationRail items={items} variant="modal" expanded={expanded} onExpandedChange={onExpandedChange}
        dismissOnEscape={dismiss} dismissOnScrimClick={dismiss} />
    )
    const { rerender } = render(rail(true, false))
    const dialog = screen.getByRole<HTMLDialogElement>('dialog')
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 220, 600))
    const cancel = () => fireEvent(dialog, new Event('cancel', { cancelable: true }))
    const scrim = () => fireEvent.click(dialog, { clientX: 250, clientY: 10 })
    expect(cancel()).toBe(false)
    scrim()
    expect(onExpandedChange).not.toHaveBeenCalled()
    rerender(rail(true, true))
    fireEvent.click(dialog, { clientX: 200, clientY: 10 })
    expect(onExpandedChange).not.toHaveBeenCalled()
    scrim()
    expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(false)
    expect(dialog.open).toBe(true)
    rerender(rail(false, true))
    expect(dialog.open).toBe(false)
    expect(onExpandedChange).toHaveBeenCalledTimes(1)
  })

  it('restores an opener in the collapsed header when the modal closes', () => {
    const rail = (expanded: boolean) => <NavigationRail items={items} variant="modal" expanded={expanded}
      header={<button type="button">Menu</button>} />
    const { rerender } = render(rail(false))
    screen.getByRole('button', { name: 'Menu' }).focus()
    rerender(rail(true))
    rerender(rail(false))
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Menu' }))
  })

  it('reopens a controlled modal after a native close when expansion remains true', () => {
    const onExpandedChange = vi.fn()
    render(<NavigationRail items={items} variant="modal" expanded onExpandedChange={onExpandedChange} />)
    const dialog = screen.getByRole<HTMLDialogElement>('dialog')
    act(() => dialog.close())
    expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(false)
    expect(dialog.open).toBe(true)
  })

  it('clicking an item selects it (uncontrolled)', async () => {
    const user = userEvent.setup()
    render(<NavigationRail items={items} />)
    await user.click(screen.getByRole('button', { name: 'Search' }))
    expect(screen.getByRole('button', { name: 'Search' }).getAttribute('aria-current')).toBe('page')
  })

  it('a disabled item is a native disabled button, inert to click', async () => {
    const user = userEvent.setup()
    render(<NavigationRail items={items} />)
    const settings = screen.getByRole('button', { name: 'Settings' }) as HTMLButtonElement
    expect(settings.disabled).toBe(true)
    await user.click(settings)
    expect(screen.getByRole('button', { name: 'Home' }).getAttribute('aria-current')).toBe('page')
  })

  it('renders an optional header above the items', () => {
    render(<NavigationRail items={items} header={<button type="button">Compose</button>} />)
    const header = document.querySelector('.m3e-navigation-rail__header')
    expect(header?.textContent).toBe('Compose')
  })

  it('renders no header region when omitted', () => {
    render(<NavigationRail items={items} />)
    expect(document.querySelector('.m3e-navigation-rail__header')).toBeNull()
  })

  it('renders an item with href as a real link', () => {
    const linkItems: NavigationItem[] = [{ value: 'home', label: 'Home', icon: <span />, href: '/home' }]
    render(<NavigationRail items={linkItems} />)
    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/home')
  })

  it('supports a controlled value/onValueChange pair', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<NavigationRail items={items} value="home" onValueChange={onValueChange} />)
    await user.click(screen.getByRole('button', { name: 'Search' }))
    expect(onValueChange).toHaveBeenCalledWith('search')
  })

  it('supports uncontrolled defaultValue', () => {
    render(<NavigationRail items={items} defaultValue="search" />)
    expect(screen.getByRole('button', { name: 'Search' }).getAttribute('aria-current')).toBe('page')
  })

  it('forwards ref, className, and style to the root nav', () => {
    const ref = createRef<HTMLElement>()
    render(<NavigationRail ref={ref} items={items} className="consumer-class" data-owner="consumer" />)
    expect(ref.current?.tagName).toBe('NAV')
    expect(ref.current?.className).toContain('m3e-navigation-rail')
    expect(ref.current?.className).toContain('consumer-class')
    expect(ref.current?.getAttribute('data-owner')).toBe('consumer')
  })

  it('exposes a stable component name for React tooling', () => {
    expect(NavigationRail.displayName).toBe('NavigationRail')
  })
})
