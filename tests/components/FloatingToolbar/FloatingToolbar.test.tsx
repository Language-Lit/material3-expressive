// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useRef } from 'react'
import { afterEach, vi } from 'vitest'
import { FloatingToolbar } from '../../../src/components/FloatingToolbar'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('FloatingToolbar', () => {
  it('renders role="toolbar" with the sourced defaults', () => {
    render(
      <FloatingToolbar aria-label="Formatting">
        <button type="button">Bold</button>
        <button type="button">Italic</button>
      </FloatingToolbar>,
    )
    const toolbar = screen.getByRole('toolbar', { name: 'Formatting' })
    expect(toolbar.getAttribute('class')).toBe('m3e-floating-toolbar')
    expect(toolbar.getAttribute('aria-orientation')).toBe('horizontal')
    expect(toolbar.getAttribute('data-m3e-orientation')).toBe('horizontal')
    expect(toolbar.getAttribute('data-m3e-variant')).toBe('standard')
    expect(toolbar.getAttribute('data-m3e-expanded')).toBe('true')
    expect(toolbar.getAttribute('data-m3e-layout')).toBe('floating')
    expect(toolbar.getAttribute('data-m3e-scroll-behavior')).toBe('none')
    expect(toolbar.hasAttribute('data-m3e-has-fab')).toBe(false)
  })

  it('keeps a trailing FAB outside the toolbar and reachable when collapsed', async () => {
    const user = userEvent.setup()
    const ref = createRef<HTMLDivElement>()
    render(
      <FloatingToolbar
        ref={ref}
        aria-label="Actions"
        orientation="vertical"
        fab={<button type="button">Create</button>}
        expanded={false}
      >
        <button type="button">Edit</button>
      </FloatingToolbar>,
    )
    const toolbar = screen.getByRole('toolbar', { name: 'Actions' })
    const fab = screen.getByRole('button', { name: 'Create' })
    expect(ref.current).toBe(toolbar)
    expect(toolbar.getAttribute('data-m3e-has-fab')).toBe('true')
    expect(toolbar.parentElement?.className).toBe('m3e-floating-toolbar-group')
    expect(toolbar.parentElement?.dataset.m3eOrientation).toBe('vertical')
    expect(toolbar.contains(fab)).toBe(false)
    expect(screen.queryByRole('button', { name: 'Edit' })).toBeNull()
    await user.tab()
    expect(document.activeElement).toBe(fab)
  })

  it('renders a horizontal docked toolbar and warns about an incompatible FAB', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <FloatingToolbar
        aria-label="Actions"
        layout="docked"
        orientation="vertical"
        fab={<button type="button">Create</button>}
      >
        <button type="button">Edit</button>
      </FloatingToolbar>,
    )
    const toolbar = screen.getByRole('toolbar')
    expect(toolbar.getAttribute('data-m3e-layout')).toBe('docked')
    expect(toolbar.getAttribute('aria-orientation')).toBe('horizontal')
    expect(screen.queryByRole('button', { name: 'Create' })).toBeNull()
    expect(warn).toHaveBeenCalledOnce()
  })

  it('tracks window scroll and reveals when focus enters the FAB group', () => {
    vi.stubGlobal('scrollY', 0)
    const { rerender } = render(
      <FloatingToolbar aria-label="Actions" scrollBehavior="exitAlways" fab={<button>Create</button>}>
        <button type="button">Edit</button>
      </FloatingToolbar>,
    )
    const host = screen.getByRole('toolbar').parentElement!
    vi.stubGlobal('scrollY', 200)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBe('true')
    vi.stubGlobal('scrollY', 150)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBeUndefined()
    vi.stubGlobal('scrollY', 180)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBe('true')
    screen.getByRole('button', { name: 'Create' }).focus()
    expect(host.dataset.m3eScrollHidden).toBeUndefined()
    vi.stubGlobal('scrollY', 200)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBeUndefined()

    ;(document.activeElement as HTMLElement).blur()
    vi.stubGlobal('scrollY', 300)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBe('true')
    rerender(
      <FloatingToolbar aria-label="Actions" fab={<button>Create</button>}>
        <button type="button">Edit</button>
      </FloatingToolbar>,
    )
    expect(host.dataset.m3eScrollHidden).toBeUndefined()
    vi.stubGlobal('scrollY', 400)
    fireEvent.scroll(window)
    expect(host.dataset.m3eScrollHidden).toBeUndefined()
  })

  it('observes the specified scroller for a docked toolbar', () => {
    function Example() {
      const ref = useRef<HTMLDivElement>(null)
      return (
        <div ref={ref} data-testid="scroller">
          <FloatingToolbar aria-label="Actions" layout="docked" scrollBehavior="exitAlways" scrollContainer={ref}>
            <button type="button">Edit</button>
          </FloatingToolbar>
        </div>
      )
    }
    render(<Example />)
    const scroller = screen.getByTestId('scroller')
    const toolbar = screen.getByRole('toolbar')
    scroller.scrollTop = 50
    fireEvent.scroll(window)
    expect(toolbar.hasAttribute('data-m3e-scroll-hidden')).toBe(false)
    fireEvent.scroll(scroller)
    expect(toolbar.getAttribute('data-m3e-scroll-hidden')).toBe('true')
    scroller.scrollTop = 0
    fireEvent.scroll(scroller)
    expect(toolbar.hasAttribute('data-m3e-scroll-hidden')).toBe(false)
  })

  it('reflects orientation and variant attributes', () => {
    render(
      <FloatingToolbar aria-label="Actions" orientation="vertical" variant="vibrant">
        <button type="button">One</button>
      </FloatingToolbar>,
    )
    const toolbar = screen.getByRole('toolbar')
    expect(toolbar.getAttribute('aria-orientation')).toBe('vertical')
    expect(toolbar.getAttribute('data-m3e-orientation')).toBe('vertical')
    expect(toolbar.getAttribute('data-m3e-variant')).toBe('vibrant')
  })

  it('only the first item is in the tab sequence initially, the rest are roving-tabindex -1', () => {
    render(
      <FloatingToolbar aria-label="Actions">
        <button type="button">One</button>
        <button type="button">Two</button>
        <button type="button">Three</button>
      </FloatingToolbar>,
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.tabIndex)).toEqual([0, -1, -1])
  })

  it('moves focus and the roving tabindex with ArrowRight/ArrowLeft when horizontal', async () => {
    const user = userEvent.setup()
    render(
      <FloatingToolbar aria-label="Actions">
        <button type="button">One</button>
        <button type="button">Two</button>
        <button type="button">Three</button>
      </FloatingToolbar>,
    )
    const [one, two, three] = screen.getAllByRole('button')
    one.focus()

    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(two)
    expect(two.tabIndex).toBe(0)
    expect(one.tabIndex).toBe(-1)

    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(three)

    // wraps around
    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(one)

    await user.keyboard('{ArrowLeft}')
    expect(document.activeElement).toBe(three)
  })

  it('moves focus with ArrowUp/ArrowDown when vertical, not ArrowRight/ArrowLeft', async () => {
    const user = userEvent.setup()
    render(
      <FloatingToolbar aria-label="Actions" orientation="vertical">
        <button type="button">One</button>
        <button type="button">Two</button>
      </FloatingToolbar>,
    )
    const [one, two] = screen.getAllByRole('button')
    one.focus()

    await user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(one)

    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(two)
  })

  it('Home/End jump to the first/last item', async () => {
    const user = userEvent.setup()
    render(
      <FloatingToolbar aria-label="Actions">
        <button type="button">One</button>
        <button type="button">Two</button>
        <button type="button">Three</button>
      </FloatingToolbar>,
    )
    const [one, , three] = screen.getAllByRole('button')
    one.focus()

    await user.keyboard('{End}')
    expect(document.activeElement).toBe(three)

    await user.keyboard('{Home}')
    expect(document.activeElement).toBe(one)
  })

  it('supports controlled and uncontrolled expanded state', () => {
    const { rerender } = render(
      <FloatingToolbar aria-label="Actions" expanded={false}>
        <button type="button">One</button>
      </FloatingToolbar>,
    )
    expect(screen.getByRole('toolbar').getAttribute('data-m3e-expanded')).toBe('false')

    rerender(
      <FloatingToolbar aria-label="Actions" expanded={true}>
        <button type="button">One</button>
      </FloatingToolbar>,
    )
    expect(screen.getByRole('toolbar').getAttribute('data-m3e-expanded')).toBe('true')
  })

  it('forwards ref, className, and style to the root', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <FloatingToolbar ref={ref} aria-label="Actions" className="consumer-class" data-owner="consumer">
        <button type="button">One</button>
      </FloatingToolbar>,
    )
    expect(ref.current?.getAttribute('role')).toBe('toolbar')
    expect(ref.current?.className).toContain('m3e-floating-toolbar')
    expect(ref.current?.className).toContain('consumer-class')
    expect(ref.current?.getAttribute('data-owner')).toBe('consumer')
  })

  it('exposes a stable component name for React tooling', () => {
    expect(FloatingToolbar.displayName).toBe('FloatingToolbar')
  })
})
