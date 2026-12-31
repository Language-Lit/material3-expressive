import {
  forwardRef,
  useEffect,
  useRef,
  type ChangeEvent,
  type CSSProperties,
  type ForwardedRef,
  type InputHTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { composeEventHandlers } from '../../internal/composeEventHandlers'
import { composeRefs } from '../../internal/composeRefs'
import { useControllableState } from '../../internal/useControllableState'
import type { SwitchProps } from './Switch.types'

interface SwitchImplementationProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'role' | 'size' | 'type'> {
  readonly thumbIcon?: ReactNode
  readonly onCheckedChange?: (checked: boolean) => void
}

interface SwitchComponent {
  (props: SwitchProps): ReactElement | null
  displayName?: string
}

interface DragSession {
  readonly pointerId: number
  readonly startX: number
  readonly startY: number
  readonly direction: number
  readonly trackTravel: number
  readonly startChecked: boolean
  dragging: boolean
}

const DRAG_SLOP = 4

function dragProgress(session: DragSession, clientX: number): number {
  const travel = (clientX - session.startX) * session.direction
  return Math.min(1, Math.max(0, Number(session.startChecked) + travel / session.trackTravel))
}

function warn(message: string): void {
  if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
    console.warn(`Switch: ${message}`)
  }
}

function warnForInvalidProps({
  checked,
  defaultChecked,
  onChange,
  onCheckedChange,
}: {
  readonly checked: boolean | undefined
  readonly defaultChecked: boolean | undefined
  readonly onChange: ((event: ChangeEvent<HTMLInputElement>) => void) | undefined
  readonly onCheckedChange: ((checked: boolean) => void) | undefined
}): void {
  if (checked !== undefined && defaultChecked !== undefined) {
    warn('use either checked or defaultChecked, not both.')
  }
  if (checked !== undefined && onCheckedChange === undefined && onChange === undefined) {
    warn('a controlled checked value requires onCheckedChange or onChange.')
  }
}

function SwitchRender(
  {
    checked,
    defaultChecked,
    onCheckedChange,
    thumbIcon,
    disabled = false,
    className,
    style,
    onChange,
    onClickCapture,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerLeave,
    onPointerCancel,
    onLostPointerCapture,
    ...inputProps
  }: SwitchImplementationProps,
  forwardedRef: ForwardedRef<HTMLInputElement>,
) {
  warnForInvalidProps({ checked, defaultChecked, onChange, onCheckedChange })

  const inputRef = useRef<HTMLInputElement | null>(null)
  const rootRef = useRef<HTMLSpanElement | null>(null)
  const trackRef = useRef<HTMLSpanElement | null>(null)
  const dragRef = useRef<DragSession | null>(null)
  const draggedPointer = useRef<number | null>(null)
  const controlled = checked !== undefined
  const [resolvedChecked, setChecked] = useControllableState({
    value: checked,
    defaultValue: defaultChecked ?? false,
    onChange: onCheckedChange,
  })

  // Native form reset restores the input's default checkedness without a
  // React update, so uncontrolled visual state resynchronizes from the same
  // event.
  useEffect(() => {
    const form = inputRef.current?.form
    if (controlled || !form) return undefined
    const handleReset = () => setChecked(defaultChecked ?? false)
    form.addEventListener('reset', handleReset)
    return () => form.removeEventListener('reset', handleReset)
  }, [controlled, defaultChecked, setChecked])

  const state = resolvedChecked ? 'checked' : 'unchecked'
  const mergedClassName = className ? `m3e-switch ${className}` : 'm3e-switch'
  const handleChange = composeEventHandlers<ChangeEvent<HTMLInputElement>>(
    onChange,
    (event) => setChecked(event.currentTarget.checked),
  )

  const handlePointerDown = (event: PointerEvent<HTMLInputElement>) => {
    if (event.button !== 0 || dragRef.current) return
    draggedPointer.current = null
    const input = event.currentTarget
    const track = trackRef.current?.getBoundingClientRect()
    const trackTravel = track ? track.width - track.height : 0
    if (input.matches(':disabled') || trackTravel <= 0) return
    const direction = getComputedStyle(input).direction || input.closest('[dir]')?.getAttribute('dir')
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      direction: direction === 'rtl' ? -1 : 1,
      trackTravel,
      startChecked: input.checked,
      dragging: false,
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLInputElement>) => {
    const session = dragRef.current
    if (!session || session.pointerId !== event.pointerId) return
    const input = event.currentTarget
    if (input.matches(':disabled')) {
      endDrag(event)
      return
    }
    if (!session.dragging) {
      const horizontalTravel = Math.abs(event.clientX - session.startX)
      const verticalTravel = Math.abs(event.clientY - session.startY)
      if (verticalTravel >= DRAG_SLOP && verticalTravel > horizontalTravel) {
        dragRef.current = null
        return
      }
      if (horizontalTravel < DRAG_SLOP) return
      session.dragging = true
      input.setPointerCapture?.(event.pointerId)
      rootRef.current?.setAttribute('data-m3e-dragging', 'true')
    }
    rootRef.current?.style.setProperty('--m3e-switch-drag-progress', String(dragProgress(session, event.clientX)))
  }

  const endDrag = (event: PointerEvent<HTMLInputElement>, commit = false) => {
    const session = dragRef.current
    if (!session || session.pointerId !== event.pointerId) return
    dragRef.current = null
    if (!session.dragging) return

    const input = event.currentTarget
    draggedPointer.current = session.pointerId
    rootRef.current?.removeAttribute('data-m3e-dragging')
    rootRef.current?.style.removeProperty('--m3e-switch-drag-progress')
    if (input.hasPointerCapture?.(event.pointerId)) input.releasePointerCapture(event.pointerId)

    const progress = dragProgress(session, event.clientX)
    const nextChecked = progress === 0.5 ? session.startChecked : progress > 0.5
    // Native activation delivers click, input, and change through the same path as a tap.
    if (commit && !event.defaultPrevented && nextChecked !== input.checked) input.click()
  }

  const handleClickCapture = (event: MouseEvent<HTMLInputElement>) => {
    const pointerId = (event.nativeEvent as globalThis.PointerEvent).pointerId
    if (draggedPointer.current !== null && event.detail > 0
      && (pointerId === undefined || pointerId === draggedPointer.current)) {
      draggedPointer.current = null
      event.preventDefault()
      event.stopPropagation()
      return
    }
    onClickCapture?.(event)
  }

  return (
    <span
      className={mergedClassName}
      ref={rootRef}
      dir={inputProps.dir}
      style={style as CSSProperties}
      data-m3e-state={state}
      data-m3e-disabled={disabled}
      data-m3e-has-thumb-icon={thumbIcon != null}
    >
      <input
        {...inputProps}
        ref={composeRefs(forwardedRef, inputRef)}
        type="checkbox"
        role="switch"
        className="m3e-switch__input"
        disabled={disabled}
        {...(controlled
          ? { checked: resolvedChecked }
          : { defaultChecked: defaultChecked ?? false })}
        onChange={handleChange}
        onClickCapture={handleClickCapture}
        onPointerDown={composeEventHandlers(onPointerDown, handlePointerDown)}
        onPointerMove={composeEventHandlers(onPointerMove, handlePointerMove)}
        onPointerUp={(event) => {
          onPointerUp?.(event)
          endDrag(event, true)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          if (!dragRef.current?.dragging) endDrag(event)
        }}
        onPointerCancel={(event) => {
          onPointerCancel?.(event)
          endDrag(event)
        }}
        onLostPointerCapture={(event) => {
          onLostPointerCapture?.(event)
          endDrag(event)
        }}
      />
      <span ref={trackRef} className="m3e-switch__track" aria-hidden="true">
        <span className="m3e-switch__thumb">
          {thumbIcon != null ? <span className="m3e-switch__thumb-icon">{thumbIcon}</span> : null}
        </span>
      </span>
    </span>
  )
}

const ForwardedSwitch = forwardRef<HTMLInputElement, SwitchImplementationProps>(SwitchRender)
ForwardedSwitch.displayName = 'Switch'

export const Switch = ForwardedSwitch as SwitchComponent
