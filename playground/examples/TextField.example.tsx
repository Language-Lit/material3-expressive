import { useState, type CSSProperties } from 'react'
import { Icon, IconButton, Surface, Text, TextField } from '@language-lit/material3-expressive'

const connectedTopStyle = {
  '--m3e-comp-text-field-expressive-container-shape': '16px 16px 4px 4px',
} as CSSProperties

const connectedBottomStyle = {
  '--m3e-comp-text-field-expressive-container-shape': '4px 4px 16px 16px',
} as CSSProperties

export function TextFieldExample() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('ada@example.com')
  const [query, setQuery] = useState('Material 3')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [budget, setBudget] = useState('1200')

  return (
    <Surface
      as="section"
      aria-labelledby="text-field-example-title"
      color="surface-container-low"
      shape="extra-large"
      className="text-field-example"
    >
      <Text as="h2" id="text-field-example-title" variant="titleLarge" emphasis="emphasized">
        Text fields
      </Text>
      <Text as="p" variant="bodyMedium">
        Material 3 Expressive filled and outlined inputs with rounded 16px
        containers, inside floating labels, inset focus outlines, affixes,
        counters, interactive trailing buttons, connected grouping, and
        baseline opt-in.
      </Text>

      <div className="text-field-example__row">
        <TextField
          label="Full name"
          value={name}
          onChange={(event) => setName(event.currentTarget.value)}
          supportingText="As it appears on your ticket"
          counter={`${name.length} / 40`}
          maxLength={40}
        />
        <TextField
          variant="outlined"
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.currentTarget.value)}
          leadingIcon={<Icon source="mail" />}
        />
      </div>

      <div className="text-field-example__row">
        <TextField
          variant="outlined"
          label="Search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          leadingIcon={<Icon source="search" />}
          trailingIcon={
            query ? (
              <IconButton
                aria-label="Clear search"
                size="small"
                onClick={() => setQuery('')}
              >
                <Icon source="close" />
              </IconButton>
            ) : null
          }
        />
        <TextField
          label="Budget"
          prefix="$"
          suffix="USD"
          value={budget}
          onChange={(event) => setBudget(event.currentTarget.value)}
          supportingText="Monthly limit"
        />
        <TextField
          label="Promo code"
          error
          defaultValue="EXPIRED10"
          supportingText="This code has expired"
        />
      </div>

      <div className="text-field-example__row">
        <div style={{ display: 'grid', gap: '2px' }}>
          <TextField
            label="First name"
            value={firstName}
            onChange={(event) => setFirstName(event.currentTarget.value)}
            style={connectedTopStyle}
          />
          <TextField
            label="Last name"
            value={lastName}
            onChange={(event) => setLastName(event.currentTarget.value)}
            style={connectedBottomStyle}
          />
        </div>
        <TextField
          appearance="standard"
          label="Baseline filled"
          defaultValue="Indicator line"
        />
        <TextField
          variant="outlined"
          appearance="standard"
          label="Baseline outlined"
          defaultValue="Cutout notch"
        />
      </div>

      <div className="text-field-example__row">
        <TextField label="Unavailable" disabled defaultValue="Locked" />
        <TextField variant="outlined" label="Unavailable" disabled placeholder="Locked" />
      </div>

      <div className="text-field-example__row">
        <TextField
          label="Password"
          type="password"
          leadingIcon={<Icon source="lock" />}
          defaultValue="hunter2"
        />
        <TextField label="Phone" type="tel" placeholder="(555) 123-4567" />
        <TextField variant="outlined" label="Website" type="url" placeholder="https://example.com" />
        <TextField label="Quantity" type="number" defaultValue="1" />
      </div>

      <div className="text-field-example__row">
        <TextField
          variant="outlined"
          label="Coupon"
          error
          defaultValue="EXPIRED10"
          supportingText="This code has expired"
        />
        <TextField
          variant="outlined"
          label="Card number"
          error
          leadingIcon={<Icon source="credit_card" />}
          defaultValue="4111 1111 1111 1111"
          supportingText="This card was declined"
        />
        <TextField
          label="Locked field"
          disabled
          error
          defaultValue="Invalid"
          supportingText="Contact support"
        />
      </div>
    </Surface>
  )
}
