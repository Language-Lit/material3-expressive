// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach } from 'vitest'
import { Button } from '../../../src/components/Button'
import { ButtonGroup } from '../../../src/components/ButtonGroup'

afterEach(cleanup)

describe('ButtonGroup accessibility', () => {
  it('supports aria-label for the group as a whole', () => {
    render(
      <ButtonGroup aria-label="Text formatting">
        <Button>Bold</Button>
      </ButtonGroup>,
    )
    expect(screen.getByRole('group', { name: 'Text formatting' })).not.toBeNull()
  })

  it('supports aria-labelledby as an alternative accessible name', () => {
    render(
      <>
        <h2 id="group-heading">Text formatting</h2>
        <ButtonGroup aria-labelledby="group-heading">
          <Button>Bold</Button>
        </ButtonGroup>
      </>,
    )
    expect(screen.getByRole('group', { name: 'Text formatting' })).not.toBeNull()
  })

  it('keeps every child independently focusable and clickable via native tab order', async () => {
    const user = userEvent.setup()
    render(
      <ButtonGroup aria-label="Actions">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    )
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'One' }))
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Two' }))
  })

  it('keeps the group readable inside an RTL scope', () => {
    render(
      <div dir="rtl">
        <ButtonGroup aria-label="Actions">
          <Button>One</Button>
          <Button>Two</Button>
        </ButtonGroup>
      </div>,
    )
    expect(screen.getByRole('group', { name: 'Actions' })).not.toBeNull()
  })

  it.each(['{Enter}', ' ', '{ArrowDown}'])('opens with %j and restores focus on Escape', async (key) => {
    const user = userEvent.setup()
    render(
      <ButtonGroup overflowItems={[
        { value: 'paste', label: 'Paste', disabled: true },
        { value: 'copy', label: 'Copy' },
        { value: 'cut', label: 'Cut' },
      ]}>
        {null}
      </ButtonGroup>,
    )
    const trigger = screen.getByRole('button', { name: 'More options' })
    await user.tab()
    expect(document.activeElement).toBe(trigger)
    await user.keyboard(key)
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Copy' }))
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Cut' }))
    await user.keyboard('{Escape}')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger)
  })

  it.each(['tab', 'shift-tab', 'click'])('dismisses on %s and prepares focus to continue in page order', async (action) => {
    const user = userEvent.setup()
    render(
      <>
        <button type="button">Previous</button>
        <ButtonGroup defaultOverflowExpanded overflowItems={[{ value: 'copy', label: 'Copy' }]}>
          {null}
        </ButtonGroup>
        <button type="button">Next</button>
      </>,
    )
    const trigger = screen.getByRole('button', { name: 'More options' })
    const item = screen.getByRole('menuitem', { name: 'Copy' })
    const next = screen.getByRole('button', { name: 'Next' })
    expect(document.activeElement).toBe(item)
    if (action === 'click') {
      await user.click(next)
    } else {
      expect(fireEvent.keyDown(item, { key: 'Tab', shiftKey: action === 'shift-tab' })).toBe(true)
    }
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(action === 'click' ? next : trigger)
  })
})
