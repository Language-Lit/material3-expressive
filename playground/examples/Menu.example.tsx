import { useId, useRef, useState } from 'react'
import { Button, Icon, Menu, Surface, Text, type MenuItem } from '@language-lit/material3-expressive'

export function MenuExample() {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'grouped' | 'flat' | 'standard'>('grouped')
  const [wordWrap, setWordWrap] = useState(true)
  const [lastSelected, setLastSelected] = useState<string | null>(null)
  const editingItems: readonly MenuItem[] = [
    {
      value: 'copy',
      label: 'Copy',
      leadingIcon: <Icon source="content_copy" />,
      onSelect: () => setLastSelected('Copy'),
    },
    {
      value: 'paste',
      label: 'Paste',
      leadingIcon: <Icon source="content_paste" />,
      onSelect: () => setLastSelected('Paste'),
    },
    {
      value: 'share',
      label: 'Share',
      supportingText: 'Copy a public link',
      leadingIcon: <Icon source="share" />,
      trailingIcon: <Icon source="chevron_right" />,
      onSelect: () => setLastSelected('Share'),
    },
    {
      value: 'delete',
      label: 'Delete',
      leadingIcon: <Icon source="delete" />,
      disabled: true,
    },
  ]
  const viewItems: readonly MenuItem[] = [
    {
      value: 'word-wrap',
      label: 'Word wrap',
      leadingIcon: <Icon source="settings" />,
      checked: wordWrap,
      onCheckedChange: setWordWrap,
    },
  ]

  return (
    <Surface
      as="section"
      aria-labelledby="menu-example-title"
      color="surface-container-low"
      shape="extra-large"
      className="menu-example"
    >
      <Text as="h2" id="menu-example-title" variant="titleLarge" emphasis="emphasized">
        Menu
      </Text>
      <div className="menu-example__row">
        {([
          ['grouped', 'Grouped vibrant menu'],
          ['flat', 'Flat Expressive menu'],
          ['standard', 'Standard menu'],
        ] as const).map(([value, label]) => (
          <Button
            key={value}
            id={`${menuId}-${value}`}
            variant="outlined"
            aria-haspopup="menu"
            aria-expanded={open && mode === value}
            aria-controls={open && mode === value ? menuId : undefined}
            onClick={(event) => {
              anchorRef.current = event.currentTarget
              setMode(value)
              setOpen(true)
            }}
          >
            {label}
          </Button>
        ))}
        {lastSelected != null && (
          <Text as="p" variant="bodySmall">
            Last selected: {lastSelected}
          </Text>
        )}
      </div>

      <Menu
        {...(mode === 'grouped'
          ? { groups: [
              { id: 'editing', label: 'Editing', items: editingItems },
              { id: 'view', label: 'View', items: viewItems },
            ] }
          : { items: [...editingItems, ...viewItems] })}
        id={menuId}
        aria-labelledby={`${menuId}-${mode}`}
        anchorRef={anchorRef}
        open={open}
        onOpenChange={setOpen}
        appearance={mode === 'standard' ? 'standard' : 'expressive'}
        colorStyle={mode === 'grouped' ? 'vibrant' : 'standard'}
      />
    </Surface>
  )
}
