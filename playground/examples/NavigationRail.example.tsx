import { useState } from 'react'
import { Badge, Button, FloatingActionButton, Icon, NavigationRail, Surface, Text } from '@language-lit/material3-expressive'

export function NavigationRailExample() {
  const [expanded, setExpanded] = useState(false)
  const [modalExpanded, setModalExpanded] = useState(false)

  return (
    <Surface
      as="section"
      aria-labelledby="navigation-rail-example-title"
      color="surface-container-low"
      shape="extra-large"
      className="navigation-rail-example"
    >
      <Text as="h2" id="navigation-rail-example-title" variant="titleLarge" emphasis="emphasized">
        Navigation rail
      </Text>
      <Text as="p" variant="bodyMedium">
        Expand the rail to place the icon and label inside the same pill.
      </Text>

      <div>
        <Button variant="outlined" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Collapse rail' : 'Expand rail'}
        </Button>
      </div>
      <div className="navigation-rail-example__frame">
        <NavigationRail
          aria-label="Example sections"
          expanded={expanded}
          header={<FloatingActionButton aria-label="Compose" icon={<Icon source="add" />} size="medium" />}
          items={[
            {
              value: 'home',
              label: 'Home',
              icon: <Icon source="home" />,
              selectedIcon: <Icon source="home" fill={1} />,
            },
            { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" />, badge: <Badge>3</Badge> },
            { value: 'trash', label: 'Trash', icon: <Icon source="delete" />, disabled: true },
            { value: 'docs', label: 'Docs', icon: <Icon source="description" />, href: '#' },
          ]}
        />
      </div>

      <div>
        <Button variant="outlined" onClick={() => setModalExpanded(true)} aria-haspopup="dialog" aria-expanded={modalExpanded}>
          Open modal rail
        </Button>
      </div>
      <div className="navigation-rail-example__frame">
        <NavigationRail
          aria-label="Modal example sections"
          variant="modal"
          expanded={modalExpanded}
          onExpandedChange={setModalExpanded}
          items={[
            { value: 'home', label: 'Home', icon: <Icon source="home" /> },
            { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
            { value: 'trash', label: 'Trash', icon: <Icon source="delete" />, disabled: true },
          ]}
        />
      </div>
    </Surface>
  )
}
