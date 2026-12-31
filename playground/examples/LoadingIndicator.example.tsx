import { LoadingIndicator, Surface, Text } from '@language-lit/material3-expressive'

export function LoadingIndicatorExample() {
  return (
    <Surface
      as="section"
      aria-labelledby="loading-indicator-example-title"
      color="surface-container-low"
      shape="extra-large"
      className="loading-indicator-example"
    >
      <Text as="h2" id="loading-indicator-example-title" variant="titleLarge" emphasis="emphasized">
        Loading indicator
      </Text>
      <Text as="p" variant="bodyMedium">
        Determinate progress morphs from a circle to a soft burst. Indeterminate
        indicators cycle through seven shapes. Both modes support a circular container.
      </Text>

      <div className="loading-indicator-example__row">
        <LoadingIndicator aria-label="Loading, empty" value={0} />
        <LoadingIndicator aria-label="Loading, low" value={0.05} />
        <LoadingIndicator aria-label="Loading, mid" value={0.45} />
        <LoadingIndicator aria-label="Loading, high" value={0.98} />
        <LoadingIndicator aria-label="Loading, complete" value={1} />
        <LoadingIndicator aria-label="Loading, custom max" value={150} max={200} />
        <LoadingIndicator aria-label="Loading" />
      </div>
      <div className="loading-indicator-example__row" role="group" aria-label="Contained indicators">
        <LoadingIndicator variant="contained" aria-label="Contained loading, empty" value={0} />
        <LoadingIndicator variant="contained" aria-label="Contained loading, halfway" value={0.5} />
        <LoadingIndicator variant="contained" aria-label="Contained loading" />
      </div>
    </Surface>
  )
}
