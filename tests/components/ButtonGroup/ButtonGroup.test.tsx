// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { afterEach, vi } from 'vitest'
import { Button } from '../../../src/components/Button'
import { ButtonGroup } from '../../../src/components/ButtonGroup'

afterEach(cleanup)

describe('ButtonGroup', () => {
  it('renders children in a group role', () => {
    render(
      <ButtonGroup aria-label="Formatting">
        <Button>Bold</Button>
        <Button>Italic</Button>
      </ButtonGroup>,
    )
    const group = screen.getByRole('group', { name: 'Formatting' })
    expect(group.getAttribute('class')).toBe('m3e-button-group')
    expect(group.dataset.m3eVariant).toBe('standard')
    expect(group.dataset.m3eSize).toBe('small')
    expect(screen.getByRole('button', { name: 'Bold' })).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Italic' })).not.toBeNull()
  })

  it('allows the role to be overridden by the consumer', () => {
    render(
      <ButtonGroup role="toolbar" aria-label="Actions">
        <Button>One</Button>
      </ButtonGroup>,
    )
    expect(screen.getByRole('toolbar', { name: 'Actions' })).not.toBeNull()
  })

  it('forwards ref, className, and style to the root', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ButtonGroup
        ref={ref}
        aria-label="Actions"
        className="consumer-class"
        data-owner="consumer"
      >
        <Button>One</Button>
      </ButtonGroup>,
    )
    expect(ref.current?.getAttribute('role')).toBe('group')
    expect(ref.current?.className).toContain('m3e-button-group')
    expect(ref.current?.className).toContain('consumer-class')
    expect(ref.current?.getAttribute('data-owner')).toBe('consumer')
  })

  it('renders an arbitrary number of children directly, with no wrapper per item', () => {
    render(
      <ButtonGroup aria-label="Actions">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>,
    )
    const group = screen.getByRole('group', { name: 'Actions' })
    expect(group.children).toHaveLength(3)
    for (const child of Array.from(group.children)) {
      expect(child.className).toContain('m3e-button')
    }
  })

  it('exposes a stable component name for React tooling', () => {
    expect(ButtonGroup.displayName).toBe('ButtonGroup')
  })

  it.each(['extra-small', 'small', 'medium', 'large', 'extra-large'] as const)(
    'exposes connected %s geometry and sizes the trailing overflow trigger',
    (size) => {
      render(
        <ButtonGroup variant="connected" size={size} overflowItems={[{ value: 'edit', label: 'Edit' }]}>
          <Button toggle defaultSelected>Pin</Button>
        </ButtonGroup>,
      )
      const group = screen.getByRole('group')
      const trigger = screen.getByRole('button', { name: 'More options', expanded: false })
      expect(group.dataset.m3eVariant).toBe('connected')
      expect(group.dataset.m3eSize).toBe(size)
      expect(group.lastElementChild).toBe(trigger)
      expect(trigger.dataset.m3eSize).toBe(size)
      expect(trigger.querySelectorAll('svg circle')).toHaveLength(3)
    },
  )

  it('does not render a trigger for an empty overflow list', () => {
    render(<ButtonGroup overflowItems={[]} defaultOverflowExpanded>{null}</ButtonGroup>)
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('opens the anchored overflow and closes it after selecting an enabled action', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onDisabledSelect = vi.fn()
    const onOverflowExpandedChange = vi.fn()
    render(
      <ButtonGroup
        overflowItems={[
          { value: 'copy', label: 'Copy', icon: <svg data-testid="copy-icon" />, onSelect },
          { value: 'paste', label: 'Paste', disabled: true, onSelect: onDisabledSelect },
        ]}
        overflowLabel="Other actions"
        overflowIcon={<svg data-testid="custom-overflow" />}
        onOverflowExpandedChange={onOverflowExpandedChange}
      >
        <Button>Share</Button>
      </ButtonGroup>,
    )
    const trigger = screen.getByRole('button', { name: 'Other actions' })
    expect(trigger.contains(screen.getByTestId('custom-overflow'))).toBe(true)
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
    await user.click(trigger)

    const menu = screen.getByRole('menu', { name: 'Other actions' })
    expect(menu.parentElement).toBe(document.body)
    expect(trigger.getAttribute('aria-controls')).toBe(menu.id)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByTestId('copy-icon').closest('[aria-hidden="true"]')).not.toBeNull()

    const disabled = screen.getByRole('menuitem', { name: 'Paste' })
    expect(disabled.getAttribute('aria-disabled')).toBe('true')
    await user.click(disabled)
    expect(onDisabledSelect).not.toHaveBeenCalled()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')

    await user.click(screen.getByRole('menuitem', { name: 'Copy' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('aria-controls')).toBe(false)
    expect(document.activeElement).toBe(trigger)
    expect(onOverflowExpandedChange.mock.calls).toEqual([[true], [false]])
  })

  it('keeps the menu open while a controlled checkable item changes state', async () => {
    const user = userEvent.setup()
    function Actions() {
      const [checked, setChecked] = useState(false)
      return (
        <ButtonGroup
          defaultOverflowExpanded
          overflowItems={[{ value: 'wrap', label: 'Wrap text', checked, onCheckedChange: setChecked }]}
        >
          {null}
        </ButtonGroup>
      )
    }
    render(<Actions />)
    const item = screen.getByRole('menuitemcheckbox', { name: 'Wrap text', checked: false })
    await user.keyboard(' ')
    expect(screen.getByRole('menuitemcheckbox', { name: 'Wrap text', checked: true })).toBe(item)
    expect(screen.getByRole('button', { expanded: true })).not.toBeNull()
  })

  it('requests controlled visibility changes without applying them locally', async () => {
    const user = userEvent.setup()
    const onOverflowExpandedChange = vi.fn()
    const tree = (open: boolean) => (
      <ButtonGroup
        overflowExpanded={open}
        onOverflowExpandedChange={onOverflowExpandedChange}
        overflowItems={[{ value: 'copy', label: 'Copy' }]}
      >
        {null}
      </ButtonGroup>
    )
    const { rerender } = render(tree(false))
    const trigger = screen.getByRole('button', { expanded: false })
    await user.click(trigger)
    expect(screen.queryByRole('menu')).toBeNull()
    expect(onOverflowExpandedChange.mock.calls).toEqual([[true]])

    rerender(tree(true))
    expect(screen.getByRole('menu')).not.toBeNull()
    await user.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(onOverflowExpandedChange.mock.calls).toEqual([[true], [false]])
  })
})
