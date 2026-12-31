import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type KeyboardEventHandler,
  type ReactElement,
} from 'react'
import { composeRefs } from '../../internal/composeRefs'
import { composeEventHandlers } from '../../internal/composeEventHandlers'
import { useControllableState } from '../../internal/useControllableState'
import type { FloatingToolbarProps } from './FloatingToolbar.types'

interface FloatingToolbarComponent {
  (props: FloatingToolbarProps): ReactElement | null
  displayName?: string
}

function FloatingToolbarRender(
  {
    children,
    orientation: requestedOrientation = 'horizontal',
    variant = 'standard',
    layout = 'floating',
    fab,
    scrollBehavior = 'none',
    scrollContainer,
    expanded,
    defaultExpanded = true,
    onExpandedChange,
    className,
    style,
    onKeyDown,
    ...divProps
  }: FloatingToolbarProps,
  forwardedRef: ForwardedRef<HTMLDivElement>,
) {
  const [resolvedExpanded] = useControllableState({
    value: expanded,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange,
  })
  const hasFabSlot = fab != null
  const hasFab = layout === 'floating' && hasFabSlot
  const orientation = layout === 'docked' ? 'horizontal' : requestedOrientation
  const toolbarRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const setToolbarRef = useMemo(() => composeRefs(forwardedRef, toolbarRef), [forwardedRef])

  useEffect(() => {
    if (layout === 'docked' && hasFabSlot && typeof process !== 'undefined' &&
        process.env.NODE_ENV !== 'production') {
      console.warn('FloatingToolbar: the fab slot is available with layout="floating".')
    }
  }, [layout, hasFabSlot])

  useEffect(() => {
    const host = (hasFab ? groupRef : toolbarRef).current
    if (!host || scrollBehavior !== 'exitAlways') return
    const container = scrollContainer?.current
    const target = container ?? window
    const readScrollTop = () => Math.max(0, container?.scrollTop ?? window.scrollY)
    let previous = readScrollTop()
    const reveal = () => host.removeAttribute('data-m3e-scroll-hidden')
    const handleScroll = () => {
      const next = readScrollTop()
      if (next > previous && !host.contains(host.ownerDocument.activeElement)) {
        if (!host.hasAttribute('data-m3e-scroll-hidden')) {
          host.setAttribute('data-m3e-scroll-hidden', 'true')
        }
      } else if (next < previous || next === 0) {
        reveal()
      }
      previous = next
    }
    target.addEventListener('scroll', handleScroll, { passive: true })
    host.addEventListener('focusin', reveal)
    return () => {
      target.removeEventListener('scroll', handleScroll)
      host.removeEventListener('focusin', reveal)
      reveal()
    }
  }, [hasFab, scrollBehavior, scrollContainer])

  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const items = Children.toArray(children).filter(isValidElement)
  const forward = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
  const backward = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'

  const focusAt = (index: number) => {
    setActiveIndex(index)
    itemRefs.current[index]?.focus()
  }

  const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (items.length === 0) return
    switch (event.key) {
      case forward:
        event.preventDefault()
        focusAt((activeIndex + 1) % items.length)
        return
      case backward:
        event.preventDefault()
        focusAt((activeIndex - 1 + items.length) % items.length)
        return
      case 'Home':
        event.preventDefault()
        focusAt(0)
        return
      case 'End':
        event.preventDefault()
        focusAt(items.length - 1)
        return
      default:
        return
    }
  }

  const toolbar = (
    <div
      {...divProps}
      ref={setToolbarRef}
      role="toolbar"
      aria-orientation={orientation}
      className={className ? `m3e-floating-toolbar ${className}` : 'm3e-floating-toolbar'}
      style={style as CSSProperties}
      data-m3e-orientation={orientation}
      data-m3e-variant={variant}
      data-m3e-expanded={resolvedExpanded}
      data-m3e-layout={layout}
      data-m3e-has-fab={hasFabSlot ? 'true' : undefined}
      data-m3e-scroll-behavior={scrollBehavior}
      onKeyDown={composeEventHandlers(onKeyDown, handleKeyDown)}
    >
      <div
        className="m3e-floating-toolbar__content"
        aria-hidden={!resolvedExpanded || undefined}
        ref={(node) => { if (node) node.inert = !resolvedExpanded }}
      >
        {items.map((item, index) => {
          const element = item as ReactElement<{
            tabIndex?: number
            ref?: ForwardedRef<HTMLElement>
          }>
          return cloneElement(element, {
            key: element.key ?? index,
            tabIndex: resolvedExpanded && index === activeIndex ? 0 : -1,
            ref: composeRefs<HTMLElement>(element.props.ref, (node) => {
              itemRefs.current[index] = node
            }),
          })
        })}
      </div>
    </div>
  )
  return hasFab ? (
    <div
      ref={groupRef}
      className="m3e-floating-toolbar-group"
      data-m3e-orientation={orientation}
      data-m3e-scroll-behavior={scrollBehavior}
    >
      {toolbar}
      <div className="m3e-floating-toolbar__fab">{fab}</div>
    </div>
  ) : toolbar
}

const ForwardedFloatingToolbar = forwardRef<HTMLDivElement, FloatingToolbarProps>(
  FloatingToolbarRender,
)
ForwardedFloatingToolbar.displayName = 'FloatingToolbar'

export const FloatingToolbar = ForwardedFloatingToolbar as FloatingToolbarComponent
