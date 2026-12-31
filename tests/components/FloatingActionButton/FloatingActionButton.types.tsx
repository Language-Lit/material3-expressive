import type { FloatingActionButtonColorStyle } from '../../../src'
import { FloatingActionButton } from '../../../src/components/FloatingActionButton'

const colorStyle: FloatingActionButtonColorStyle = 'tertiaryContainer'

;<FloatingActionButton icon={null} aria-label="Create" colorStyle={colorStyle} />
;<FloatingActionButton icon={null} label="Compose" colorStyle="secondary" />
;<FloatingActionButton icon={null} aria-label="Options" toggle colorStyle="primary" />

// @ts-expect-error the FAB accepts only the six Material color styles
;<FloatingActionButton icon={null} aria-label="Create" colorStyle="surface" />
