import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Button } from '../Button'
import { Text } from '../Text'
import {
  formatDialNumber,
  isTimeWithinBounds,
  nearestMinuteInHour,
  type ParsedTime,
} from './timeValue'

const HOURS = Array.from({ length: 24 }, (_, hour) => hour)
const MINUTES = Array.from({ length: 60 }, (_, minute) => minute)
const SCROLL_IDLE_MS = 150

function itemStride(column: HTMLElement): number {
  return column.children[1].getBoundingClientRect().top -
    column.children[0].getBoundingClientRect().top
}

function centerOption(column: HTMLElement, index: number, stride = itemStride(column)): void {
  if (stride <= 0) return
  const top = index * stride
  if (Math.abs(column.scrollTop - top) > 0.5) column.scrollTop = top
}

function ScrollColumn({
  label,
  values,
  candidates,
  selected,
  digits,
  locale,
  onChange,
}: {
  readonly label: string
  readonly values: readonly number[]
  readonly candidates: readonly (ParsedTime | null)[]
  readonly selected: number
  readonly digits: number
  readonly locale: string | readonly string[] | undefined
  readonly onChange: (next: ParsedTime) => void
}) {
  const columnRef = useRef<HTMLDivElement>(null)
  const enabled = candidates.map(Boolean)
  const firstEnabled = enabled.indexOf(true)
  const tabStop = enabled[selected] ? selected : firstEnabled
  const aligned = tabStop < 0 ? selected : tabStop
  const current = useRef({ aligned, candidates, onChange })

  useEffect(() => {
    current.current = { aligned, candidates, onChange }
  })

  useEffect(() => {
    const column = columnRef.current
    if (!column) return
    const stride = itemStride(column)
    if (tabStop >= 0 && column.contains(column.ownerDocument.activeElement)) {
      const option = column.children[tabStop] as HTMLButtonElement
      option.focus({ preventScroll: true })
    }
    if (stride > 0) {
      centerOption(column, aligned, stride)
      return
    }
    // A native Dialog opens in its own effect after its children mount.
    const frame = requestAnimationFrame(() => centerOption(column, aligned))
    return () => cancelAnimationFrame(frame)
  }, [aligned, tabStop, values.length])

  useEffect(() => {
    const column = columnRef.current
    if (!column) return
    let timeout: ReturnType<typeof setTimeout> | undefined
    let frame = 0
    const settle = () => {
      clearTimeout(timeout)
      const stride = itemStride(column)
      if (stride <= 0) return
      const position = column.scrollTop / stride
      const { aligned, candidates, onChange } = current.current
      let nearest = aligned
      let distance = Number.POSITIVE_INFINITY
      candidates.forEach((candidate, index) => {
        const nextDistance = Math.abs(position - index)
        if (candidate && nextDistance < distance) {
          nearest = index
          distance = nextDistance
        }
      })
      const next = candidates[nearest]
      if (nearest !== aligned && next) onChange(next)

      // Reconcile scroll with the committed selection, including a controlled
      // owner that declines the proposed value.
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => centerOption(column, current.current.aligned))
    }
    const waitForIdle = () => {
      clearTimeout(timeout)
      timeout = setTimeout(settle, SCROLL_IDLE_MS)
    }
    column.addEventListener('scrollend', settle)
    if (!Reflect.has(column, 'onscrollend')) {
      column.addEventListener('scroll', waitForIdle, { passive: true })
    }
    return () => {
      column.removeEventListener('scrollend', settle)
      column.removeEventListener('scroll', waitForIdle)
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
    }
  }, [])

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number
    switch (event.key) {
      case 'Home':
        next = firstEnabled
        break
      case 'End':
        next = enabled.lastIndexOf(true)
        break
      case 'ArrowUp':
      case 'ArrowDown': {
        const direction = event.key === 'ArrowUp' ? -1 : 1
        next = index
        do {
          next = (next + direction + values.length) % values.length
        } while (!enabled[next] && next !== index)
        break
      }
      default:
        return
    }
    event.preventDefault()
    const candidate = candidates[next]
    if (candidate) onChange(candidate)
  }

  return (
    <div className="m3e-time-picker__scroll-field">
      <Text as="span" variant="labelLarge" aria-hidden="true">{label}</Text>
      <div
        ref={columnRef}
        className="m3e-time-picker__scroll-column"
        role="radiogroup"
        aria-label={label}
        aria-disabled={firstEnabled < 0 || undefined}
        tabIndex={-1}
      >
        {values.map((value, index) => (
          <Button
            key={value}
            type="button"
            variant="tonal"
            size="small"
            className="m3e-time-picker__scroll-option"
            role="radio"
            aria-checked={index === selected}
            disabled={!enabled[index]}
            tabIndex={index === tabStop ? 0 : -1}
            onClick={() => {
              const candidate = candidates[index]
              if (candidate) onChange(candidate)
            }}
            onKeyDown={(event) => move(event, index)}
          >
            <Text as="span" variant="titleLarge">{formatDialNumber(value, locale, digits)}</Text>
          </Button>
        ))}
      </div>
    </div>
  )
}

export function TimeScroll({
  value,
  min,
  max,
  hour12,
  locale,
  disabled,
  onChange,
}: {
  readonly value: ParsedTime
  readonly min: string | undefined
  readonly max: string | undefined
  readonly hour12: boolean
  readonly locale: string | readonly string[] | undefined
  readonly disabled: boolean
  readonly onChange: (next: ParsedTime) => void
}) {
  const hours = hour12 ? HOURS.slice(1, 13) : HOURS
  const periodOffset = value.hour >= 12 ? 12 : 0
  const selectedHour = hour12 ? value.hour % 12 || 12 : value.hour
  return (
    <>
      <ScrollColumn
        label="Hour"
        values={hours}
        candidates={hours.map((displayHour) => {
          if (disabled) return null
          const hour = hour12 ? displayHour % 12 + periodOffset : displayHour
          const minute = nearestMinuteInHour(hour, value.minute, min, max)
          return minute === null ? null : { hour, minute }
        })}
        selected={hours.indexOf(selectedHour)}
        digits={hour12 ? 1 : 2}
        locale={locale}
        onChange={onChange}
      />
      <ScrollColumn
        label="Minute"
        values={MINUTES}
        candidates={MINUTES.map((minute) => {
          const next = { ...value, minute }
          return !disabled && isTimeWithinBounds(next, min, max) ? next : null
        })}
        selected={value.minute}
        digits={2}
        locale={locale}
        onChange={onChange}
      />
    </>
  )
}
