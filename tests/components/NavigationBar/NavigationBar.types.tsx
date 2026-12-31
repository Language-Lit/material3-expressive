import { createRef } from 'react'
import { NavigationBar } from '../../../src/components/NavigationBar'
import type { NavigationItem } from '../../../src/components/NavigationBar'
import type { NavigationBarItemLayout } from '../../../src'

const navRef = createRef<HTMLElement>()

const items: NavigationItem[] = [
  { value: 'home', label: 'Home', icon: <span />, selectedIcon: <span /> },
  { value: 'search', label: 'Search', icon: <span />, disabled: true },
  { value: 'link', label: 'External', icon: <span />, href: '/external' },
]

;<NavigationBar ref={navRef} items={items} />
;<NavigationBar items={items} defaultValue="search" onValueChange={(value) => value} />
const itemLayout: NavigationBarItemLayout = 'adaptive'
;<NavigationBar items={items} itemLayout={itemLayout} />

// @ts-expect-error itemLayout uses the supported vertical, horizontal and adaptive values
;<NavigationBar items={items} itemLayout="stacked" />

// @ts-expect-error items is required
;<NavigationBar />

// @ts-expect-error onValueChange must accept a string, not a number
;<NavigationBar items={items} onValueChange={(value: number) => value} />

// @ts-expect-error NavigationBar renders no children of its own — items own their content
;<NavigationBar items={items}>
  <span />
</NavigationBar>
