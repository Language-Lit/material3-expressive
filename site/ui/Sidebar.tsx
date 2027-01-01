'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '../i18n/useLocale'
import { shellMessages } from '../i18n/messages/shell'

import type { NavigationGroup } from '../content/navigation'

export type SidebarGroup = NavigationGroup

/**
 * Preserves the sidebar's scroll offset across section layout transitions
 * (`/components/*` <-> `/docs/*`), where Next.js swaps section layouts.
 */
let savedScrollTop: number | null = null

export function Sidebar({ groups }: { groups: SidebarGroup[] }) {
  const pathname = usePathname()
  const t = shellMessages[useLocale()]
  const navRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (nav && savedScrollTop !== null) {
      nav.scrollTop = savedScrollTop
    }
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]')
    if (!active) return

    const navRect = nav.getBoundingClientRect()
    const linkRect = active.getBoundingClientRect()
    if (navRect.height === 0) return

    if (linkRect.top < navRect.top) {
      nav.scrollTop -= navRect.top - linkRect.top + 16
      savedScrollTop = nav.scrollTop
    } else if (linkRect.bottom > navRect.bottom) {
      nav.scrollTop += linkRect.bottom - navRect.bottom + 16
      savedScrollTop = nav.scrollTop
    }
  }, [pathname])

  return (
    <nav
      ref={navRef}
      className="sidebar"
      aria-label={t.documentationNav}
      onScroll={(event) => {
        savedScrollTop = event.currentTarget.scrollTop
      }}
    >
      {groups.map((group) => (
        <div className="sidebar__group" key={group.label}>
          {/*
           * A group label, not a section heading. As an `h2` it entered the
           * document outline ahead of the page's own `h1` — nine of them, on
           * every route — so anything reading the page by its headings met
           * "Guides, Overview, Foundations…" before it met the subject. The
           * label is carried on the list instead, which keeps the accessible
           * name without claiming to start a section.
           */}
          <p className="sidebar__title">{group.label}</p>
          <ul className="sidebar__list" aria-label={group.label}>
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={link.badge ? 'sidebar__link sidebar__link--badged' : 'sidebar__link'}
                  aria-current={pathname === link.href ? 'page' : undefined}
                >
                  <span>{link.label}</span>
                  {link.badge && <span className="status-badge status-badge--compact">{link.badge}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
