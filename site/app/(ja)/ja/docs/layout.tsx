import type { ReactNode } from 'react'
import { DocsShell } from '../../../../ui/DocsShell'

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell locale="ja">{children}</DocsShell>
}
