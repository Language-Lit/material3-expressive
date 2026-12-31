import { readFile } from 'node:fs/promises'
import { inventoryPath } from './paths'
import { defaultLocale, type Locale } from '../i18n/locales'
import { shellMessages } from '../i18n/messages/shell'

export type ComponentKind =
  | 'foundation'
  | 'action'
  | 'containment'
  | 'input'
  | 'overlay'
  | 'feedback'
  | 'navigation'

export interface InventoryComponent {
  name: string
  kind: ComponentKind
  task: string
  path: string
  status: string
  dependencies: readonly string[]
  publicExports: readonly string[]
}

interface Inventory {
  schemaVersion: number
  components: InventoryComponent[]
}

let cached: Inventory | null = null

async function load(): Promise<Inventory> {
  if (!cached) cached = JSON.parse(await readFile(inventoryPath, 'utf8')) as Inventory
  return cached
}

/**
 * The stable, conformant component surface. Used where the site reports the
 * package's conformant support count (such as the home page and Open Graph card).
 */
export async function getConformantComponents(): Promise<InventoryComponent[]> {
  const { components } = await load()
  return components
    .filter((component) => component.status === 'conformant')
    .sort((left, right) => left.name.localeCompare(right.name))
}

/**
 * The full site-published component surface: `conformant` components plus
 * `experimental` previews that carry a visible Experimental badge and notice
 * (SPEC.md §12, ADR 0028 amended in T79). `planned` components stay excluded.
 */
export async function getPublishedComponents(): Promise<InventoryComponent[]> {
  const { components } = await load()
  return components
    .filter((component) => component.status === 'conformant' || component.status === 'experimental')
    .sort((left, right) => left.name.localeCompare(right.name))
}

export function isExperimental(component: Pick<InventoryComponent, 'status'>): boolean {
  return component.status === 'experimental'
}

export async function getComponent(name: string): Promise<InventoryComponent | undefined> {
  const components = await getPublishedComponents()
  return components.find((component) => component.name === name)
}

/** Display order for the sidebar: grouped by kind, then alphabetical. */
export const kindOrder: readonly ComponentKind[] = [
  'foundation',
  'action',
  'containment',
  'input',
  'overlay',
  'feedback',
  'navigation',
]

export const kindLabels: Record<ComponentKind, string> = shellMessages[defaultLocale].kinds

export async function getComponentsByKind(locale: Locale = defaultLocale): Promise<
  { kind: ComponentKind; label: string; components: InventoryComponent[] }[]
> {
  const components = await getPublishedComponents()
  return kindOrder
    .map((kind) => ({
      kind,
      label: shellMessages[locale].kinds[kind],
      components: components.filter((component) => component.kind === kind),
    }))
    .filter((group) => group.components.length > 0)
}
