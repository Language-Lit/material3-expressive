import { createRef } from 'react'
import type { LoadingIndicatorVariant } from '../../../src'
import { LoadingIndicator } from '../../../src/components/LoadingIndicator'

const ref = createRef<HTMLDivElement>()
const variant: LoadingIndicatorVariant = 'contained'

;<LoadingIndicator ref={ref} aria-label="Loading" value={0.5} />
;<LoadingIndicator aria-label="Loading" />
;<LoadingIndicator aria-label="Loading" value={50} max={200} />
;<LoadingIndicator aria-label="Loading" variant={variant} />

// @ts-expect-error only contained and uncontained are supported
;<LoadingIndicator aria-label="Loading" variant="circular" />

// @ts-expect-error value must be a number
;<LoadingIndicator aria-label="Loading" value="0.5" />

// @ts-expect-error LoadingIndicator renders no children of its own
;<LoadingIndicator aria-label="Loading" value={0.5}>
  <span />
</LoadingIndicator>
