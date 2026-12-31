import { createRef } from 'react'
import { Button, type ButtonProps } from '../../../src'

;<Button ref={createRef<HTMLButtonElement>()} type="submit" toggle={false}>Send</Button>
;<Button toggle defaultSelected selectedLeadingIcon={<svg />} selectedTrailingIcon={<svg />}>Pin</Button>
;<Button toggle selected={false} onSelectedChange={(selected) => { const value: boolean = selected; void value }}>Pin</Button>

const controlled: ButtonProps = { children: 'Wrap', toggle: true, selected: true, onSelectedChange: () => {} }
;<Button {...controlled} />

// @ts-expect-error controlled selection requires a callback
;<Button toggle selected>Pin</Button>

// @ts-expect-error selected and defaultSelected cannot be combined
;<Button toggle selected={false} defaultSelected onSelectedChange={() => {}}>Pin</Button>

// @ts-expect-error toggle mode is required for defaultSelected
;<Button defaultSelected>Pin</Button>

// @ts-expect-error selected artwork requires toggle mode
;<Button selectedLeadingIcon={<svg />}>Pin</Button>

// @ts-expect-error a momentary button does not accept a selection callback
;<Button toggle={false} onSelectedChange={() => {}}>Pin</Button>
