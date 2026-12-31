import { Button, ButtonGroup, Icon, IconButton, Surface, Text } from '@language-lit/material3-expressive'

export function ButtonGroupExample() {
  return (
    <Surface
      as="section"
      aria-labelledby="button-group-example-title"
      color="surface-container-low"
      shape="extra-large"
      className="button-group-example"
    >
      <Text as="h2" id="button-group-example-title" variant="titleLarge" emphasis="emphasized">
        Button groups
      </Text>
      <Text as="p" variant="bodyMedium">
        Standard groups compress neighboring buttons on press. Connected
        groups morph each button’s corners as it is pressed or selected.
      </Text>

      <div className="button-group-example__row">
        <ButtonGroup aria-label="Text formatting">
          <IconButton aria-label="Bold" variant="tonal">
            <Icon source="format_bold" />
          </IconButton>
          <IconButton aria-label="Italic" variant="tonal">
            <Icon source="format_italic" />
          </IconButton>
          <IconButton aria-label="Underline" variant="tonal">
            <Icon source="format_underlined" />
          </IconButton>
        </ButtonGroup>
      </div>

      <div className="button-group-example__row">
        <ButtonGroup aria-label="Actions">
          <Button variant="outlined">One</Button>
          <Button variant="outlined">Two</Button>
          <Button variant="outlined">Three</Button>
          <Button variant="outlined">Four</Button>
        </ButtonGroup>
      </div>

      <div className="button-group-example__row">
        <ButtonGroup
          variant="connected"
          aria-label="View options"
          overflowItems={[
            { value: 'today', label: 'Jump to today', icon: <Icon source="calendar_month" /> },
            { value: 'saved', label: 'Saved views', icon: <Icon source="bookmark" /> },
          ]}
        >
          <Button toggle>Labels</Button>
          <IconButton toggle defaultSelected variant="filled" aria-label="Favorites">
            <Icon source="favorite" />
          </IconButton>
          <Button toggle variant="tonal">Details</Button>
        </ButtonGroup>
      </div>
    </Surface>
  )
}
