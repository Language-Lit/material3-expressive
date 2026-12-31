// @vitest-environment jsdom

import { act } from '@testing-library/react'
import { getByRole } from '@testing-library/dom'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { Button } from '../../../src/components/Button'
import { ButtonGroup } from '../../../src/components/ButtonGroup'

describe('ButtonGroup server rendering', () => {
  it('renders deterministic markup with no inline styles injected as <style> tags', () => {
    const render = () =>
      renderToString(
        <ButtonGroup aria-label="Actions">
          <Button>One</Button>
          <Button>Two</Button>
        </ButtonGroup>,
      )
    const first = render()
    expect(first).toBe(render())
    expect(first).toContain('role="group"')
    expect(first).not.toContain('<style')
  })

  it('hydrates a closed overflow trigger with stable IDs and no markup delta', async () => {
    const tree = (
      <ButtonGroup aria-label="Actions" variant="connected" size="large" overflowItems={[{ value: 'copy', label: 'Copy' }]}>
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>
    )
    const container = document.createElement('div')
    container.innerHTML = renderToString(tree)
    document.body.append(container)
    const serverHtml = container.innerHTML
    expect(serverHtml).toContain('data-m3e-variant="connected"')
    expect(serverHtml).toContain('aria-haspopup="menu"')
    expect(serverHtml).toContain('aria-expanded="false"')

    const recoverableErrors: unknown[] = []
    const root = hydrateRoot(container, tree, {
      onRecoverableError: (error) => recoverableErrors.push(error),
    })

    await act(async () => {})
    expect(recoverableErrors).toEqual([])
    expect(document.querySelector('style')).toBeNull()
    expect(container.innerHTML).toBe(serverHtml)

    await act(async () => root.unmount())
    container.remove()
  })

  it('portals an initially open menu after hydration and links it to the server-rendered trigger', async () => {
    const tree = (
      <ButtonGroup defaultOverflowExpanded overflowItems={[{ value: 'copy', label: 'Copy' }]}>
        <Button>Paste</Button>
      </ButtonGroup>
    )
    const container = document.createElement('div')
    container.innerHTML = renderToString(tree)
    document.body.append(container)
    const trigger = getByRole(container, 'button', { name: 'More options', expanded: true })
    expect(container.querySelector('[role="menu"]')).toBeNull()
    const recoverableErrors: unknown[] = []
    const root = hydrateRoot(container, tree, {
      onRecoverableError: (error) => recoverableErrors.push(error),
    })

    await act(async () => {})
    const menu = getByRole(document.body, 'menu', { name: 'More options' })
    expect(menu.parentElement).toBe(document.body)
    expect(trigger.getAttribute('aria-controls')).toBe(menu.id)
    expect(recoverableErrors).toEqual([])

    await act(async () => root.unmount())
    container.remove()
  })
})
