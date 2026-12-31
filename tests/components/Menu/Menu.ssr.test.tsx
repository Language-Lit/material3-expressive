// @vitest-environment jsdom

import { act } from '@testing-library/react'
import { useRef } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { Menu } from '../../../src/components/Menu'
import type { MenuItem } from '../../../src/components/Menu'

const items: MenuItem[] = [{ value: 'copy', label: 'Copy' }]

function Anchored({ open, grouped }: { readonly open: boolean; readonly grouped?: boolean }) {
  const anchorRef = useRef<HTMLButtonElement>(null)
  return (
    <>
      <button type="button" ref={anchorRef}>
        Actions
      </button>
      <Menu
        {...(grouped ? { groups: [{ label: 'Editing', items }] } : { items })}
        anchorRef={anchorRef}
        open={open}
        colorStyle={grouped ? 'vibrant' : undefined}
        onOpenChange={() => undefined}
      />
    </>
  )
}

describe('Menu server rendering', () => {
  it('renders no popover markup at all, open or closed — a portal has no server container', () => {
    const render = () => renderToString(<Anchored open />)
    const first = render()
    expect(first).toBe(render())
    expect(first).not.toContain('role="menu"')
    expect(first).not.toContain('m3e-menu')

    expect(renderToString(<Anchored open={false} />)).not.toContain('role="menu"')
  })

  it.each([false, true])('hydrates and mounts the popover on the client (grouped: %s)', async (grouped) => {
    const tree = <Anchored open grouped={grouped} />
    const container = document.createElement('div')
    container.innerHTML = renderToString(tree)
    document.body.append(container)
    const serverHtml = container.innerHTML

    const recoverableErrors: unknown[] = []
    const root = hydrateRoot(container, tree, {
      onRecoverableError: (error) => recoverableErrors.push(error),
    })

    await act(async () => {})
    expect(recoverableErrors).toEqual([])
    expect(container.innerHTML).toBe(serverHtml)
    expect(document.querySelector('style')).toBeNull()
    // The post-hydration client effect performs the first mount imperatively.
    const menu = document.querySelector('[role="menu"]')
    expect(menu).not.toBeNull()
    if (grouped) {
      expect(menu?.getAttribute('data-m3e-color-style')).toBe('vibrant')
      const group = menu?.querySelector('[role="group"]')
      const label = document.getElementById(group?.getAttribute('aria-labelledby') ?? '')
      expect(label?.textContent).toBe('Editing')
    }

    await act(async () => root.unmount())
    container.remove()
  })
})
