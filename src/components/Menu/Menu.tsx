import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type KeyboardEventHandler,
  type ReactElement,
} from 'react'
import { createPortal } from 'react-dom'
import { composeRefs } from '../../internal/composeRefs'
import { useAnchoredOverlay } from '../../internal/useAnchoredOverlay'
import { useControllableState } from '../../internal/useControllableState'
import { usePortalThemeScope } from '../../theme/contexts'
import type { MenuItem, MenuProps } from './Menu.types'

interface MenuComponent {
  (props: MenuProps): ReactElement | null
  displayName?: string
}

const TYPEAHEAD_RESET_MS = 500

function enabledIndicesOf(items: readonly MenuItem[]): number[] {
  const indices: number[] = []
  items.forEach((item, index) => {
    if (!item.disabled) indices.push(index)
  })
  return indices
}

function MenuRender(
  {
    open,
    defaultOpen = false,
    onOpenChange,
    anchorRef,
    items: flatItems,
    groups,
    appearance = 'expressive',
    colorStyle = 'standard',
    className,
    style,
    id: idProp,
    ...divProps
  }: MenuProps,
  forwardedRef: ForwardedRef<HTMLDivElement>,
) {
  const [resolvedOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const {
    mounted,
    entered,
    popoverRef,
    style: overlayStyle,
    handleTransitionEnd,
    restoreFocus,
  } = useAnchoredOverlay({
    open: resolvedOpen,
    anchorRef,
    onRequestClose: () => setOpen(false),
  })

  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const rootRef = useRef<HTMLDivElement>(null)
  const contentId = useId()
  const [focusedIndex, setActiveIndex] = useState(0)
  const typeaheadRef = useRef<{ buffer: string; timeout: ReturnType<typeof setTimeout> | undefined }>({
    buffer: '',
    timeout: undefined,
  })

  const items = useMemo(() => groups?.flatMap((group) => group.items) ?? flatItems ?? [], [flatItems, groups])
  const enabledIndices = useMemo(() => enabledIndicesOf(items), [items])
  const firstEnabledIndex = enabledIndices[0]
  const activeIndex = enabledIndices.includes(focusedIndex) ? focusedIndex : firstEnabledIndex
  const themeScope = usePortalThemeScope()

  // Reset focus and typeahead for each open session, including a reopen during exit.
  useEffect(() => {
    if (!mounted || !resolvedOpen) return
    if (firstEnabledIndex === undefined) {
      rootRef.current?.focus()
    } else {
      setActiveIndex(firstEnabledIndex)
      itemRefs.current[firstEnabledIndex]?.focus()
    }
    const state = typeaheadRef.current
    return () => {
      clearTimeout(state.timeout)
      state.buffer = ''
    }
    // Item updates should not steal focus during an open session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, resolvedOpen])

  if (!mounted) return null

  const moveFocus = (index: number) => {
    setActiveIndex(index)
    itemRefs.current[index]?.focus()
  }

  const focusRelative = (step: 1 | -1) => {
    if (enabledIndices.length === 0) return
    const position = activeIndex === undefined ? -1 : enabledIndices.indexOf(activeIndex)
    const nextPosition = (position + step + enabledIndices.length) % enabledIndices.length
    moveFocus(enabledIndices[nextPosition])
  }

  const activate = (item: MenuItem) => {
    if (item.disabled) return
    if (item.checked !== undefined) {
      item.onCheckedChange?.(!item.checked)
      return
    }
    item.onSelect?.()
    restoreFocus()
    setOpen(false)
  }

  const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (!resolvedOpen) return
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusRelative(1)
        return
      case 'ArrowUp':
        event.preventDefault()
        focusRelative(-1)
        return
      case 'Home':
        event.preventDefault()
        if (enabledIndices.length > 0) moveFocus(enabledIndices[0])
        return
      case 'End':
        event.preventDefault()
        if (enabledIndices.length > 0) moveFocus(enabledIndices[enabledIndices.length - 1])
        return
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (activeIndex !== undefined) activate(items[activeIndex])
        return
      case 'Tab':
        // Resume native tab order from the trigger instead of the portal.
        restoreFocus()
        setOpen(false)
        return
      default:
        if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
          const state = typeaheadRef.current
          clearTimeout(state.timeout)
          state.buffer += event.key.toLowerCase()
          state.timeout = setTimeout(() => {
            state.buffer = ''
          }, TYPEAHEAD_RESET_MS)
          const position = activeIndex === undefined ? -1 : enabledIndices.indexOf(activeIndex)
          const ordered = [...enabledIndices.slice(position + 1), ...enabledIndices.slice(0, position + 1)]
          const match = ordered.find((index) => {
            const { label } = items[index]
            return typeof label === 'string' && label.toLowerCase().startsWith(state.buffer)
          })
          if (match !== undefined) moveFocus(match)
        }
    }
  }

  const renderItem = (item: MenuItem, index: number) => {
    const isCheckable = item.checked !== undefined
    const hasSupportingText = item.supportingText != null
    const itemId = `${contentId}-item-${index}`
    const labelId = hasSupportingText ? `${itemId}-label` : undefined
    const descriptionId = hasSupportingText ? `${itemId}-description` : undefined
    const label = <span id={labelId} className="m3e-menu__item-label">{item.label}</span>
    return (
      <div
        key={item.value}
        ref={(node) => {
          itemRefs.current[index] = node
        }}
        role={isCheckable ? 'menuitemcheckbox' : 'menuitem'}
        aria-checked={isCheckable ? item.checked : undefined}
        aria-disabled={item.disabled || undefined}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        tabIndex={resolvedOpen && index === activeIndex ? 0 : -1}
        className="m3e-menu__item"
        data-m3e-checked={isCheckable ? item.checked : undefined}
        onClick={() => activate(item)}
        onFocus={() => setActiveIndex(index)}
      >
        {item.leadingIcon != null && (
          <span className="m3e-menu__item-icon" data-m3e-position="leading" aria-hidden="true">
            {item.leadingIcon}
          </span>
        )}
        {hasSupportingText ? (
          <span className="m3e-menu__item-content">
            {label}
            <span id={descriptionId} className="m3e-menu__supporting-text">{item.supportingText}</span>
          </span>
        ) : label}
        {item.trailingIcon != null && (
          <span className="m3e-menu__item-icon" data-m3e-position="trailing" aria-hidden="true">
            {item.trailingIcon}
          </span>
        )}
      </div>
    )
  }

  let itemIndex = 0
  return createPortal(
    <div
      {...divProps}
      ref={composeRefs(forwardedRef, popoverRef, rootRef)}
      id={idProp}
      role="menu"
      className={[themeScope?.className, 'm3e-menu', className].filter(Boolean).join(' ')}
      data-m3e-color-mode={themeScope?.colorMode}
      data-m3e-open={entered}
      data-m3e-appearance={appearance}
      data-m3e-color-style={colorStyle}
      data-m3e-grouped={groups?.length ? 'true' : undefined}
      tabIndex={divProps.tabIndex ?? (activeIndex === undefined ? -1 : undefined)}
      style={{ ...themeScope?.style, ...overlayStyle, ...(style as CSSProperties) }}
      onTransitionEnd={handleTransitionEnd}
      onKeyDown={handleKeyDown}
    >
      {groups ? groups.map((group, index) => {
        const labelId = group.label != null ? `${contentId}-group-${index}` : undefined
        return (
          <div key={group.id ?? index} role="group" aria-labelledby={labelId} className="m3e-menu__group">
            {labelId && <div id={labelId} className="m3e-menu__group-label">{group.label}</div>}
            {group.items.map((item) => renderItem(item, itemIndex++))}
          </div>
        )
      }) : items.map(renderItem)}
    </div>,
    document.body,
  )
}

const ForwardedMenu = forwardRef<HTMLDivElement, MenuProps>(MenuRender)
ForwardedMenu.displayName = 'Menu'

export const Menu = ForwardedMenu as MenuComponent
