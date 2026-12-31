// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import { afterEach } from 'vitest'
import {
  FloatingActionButton,
  Icon,
  Material3Provider,
  createTheme,
  defaultTheme,
} from '../../../src'

afterEach(cleanup)

function withFloatingActionButtonToken(name: string, value: number | string) {
  return defaultTheme.componentTokens.map((registration) =>
    registration.component === 'floating-action-button'
      ? {
          ...registration,
          tokens: {
            ...registration.tokens,
            [name]: {
              ...registration.tokens[name],
              value,
            },
          },
        }
      : registration,
  )
}

describe('FloatingActionButton theme integration', () => {
  it('ships sourced size, extended, toggle, color, and elevation defaults', () => {
    const tokens = defaultTheme.componentTokens.find(
      (registration) => registration.component === 'floating-action-button',
    )?.tokens

    expect(tokens?.['standard-container-size'].value).toBe('56px')
    expect(tokens?.['medium-container-size'].value).toBe('80px')
    expect(tokens?.['large-container-size'].value).toBe('96px')
    expect(tokens?.['large-icon-size'].value).toBe('36px')
    expect(tokens?.['medium-extended-icon-label-space'].value).toBe('12px')
    expect(tokens?.['toggle-selected-container-size'].value).toBe('56px')
    expect(tokens?.['toggle-selected-icon-size'].value).toBe('20px')
    expect(tokens?.['container-color'].value).toEqual({
      $ref: 'sys.color.primaryContainer',
    })
    expect(tokens?.['default-hover-container-shadow'].value).toEqual({
      $ref: 'sys.elevation.level4.shadow',
    })
  })

  it('ships the Material container and content role for each color treatment', () => {
    const tokens = defaultTheme.componentTokens.find(
      (registration) => registration.component === 'floating-action-button',
    )?.tokens
    const roles = [
      ['', 'primaryContainer', 'onPrimaryContainer'],
      ['secondary-container-', 'secondaryContainer', 'onSecondaryContainer'],
      ['tertiary-container-', 'tertiaryContainer', 'onTertiaryContainer'],
      ['primary-', 'primary', 'onPrimary'],
      ['secondary-', 'secondary', 'onSecondary'],
      ['tertiary-', 'tertiary', 'onTertiary'],
      ['toggle-selected-', 'primary', 'onPrimary'],
      ['toggle-secondary-selected-', 'secondary', 'onSecondary'],
      ['toggle-tertiary-selected-', 'tertiary', 'onTertiary'],
    ]
    for (const [prefix, container, content] of roles) {
      expect(tokens?.[`${prefix}container-color`].value).toEqual({ $ref: `sys.color.${container}` })
      expect(tokens?.[`${prefix}content-color`].value).toEqual({ $ref: `sys.color.${content}` })
    }
  })

  it('supports scoped FAB token overrides without style injection', () => {
    const theme = createTheme({
      componentTokens: withFloatingActionButtonToken('toggle-secondary-selected-container-color', '#123456'),
    })
    render(
      <Material3Provider data-testid="provider" theme={theme} colorMode="dark">
        <FloatingActionButton aria-label="Custom" icon={<Icon source="tune" />} toggle defaultSelected colorStyle="secondaryContainer" />
      </Material3Provider>,
    )

    expect(
      screen
        .getByTestId('provider')
        .style.getPropertyValue('--m3e-comp-floating-action-button-toggle-secondary-selected-container-color'),
    ).toBe('#123456')
    expect(document.querySelector('style')).toBeNull()
  })

  it('keeps nested FAB overrides on their own provider scopes', () => {
    const outerTheme = createTheme({
      componentTokens: withFloatingActionButtonToken('focus-ring-width', '3px'),
    })
    const innerTheme = createTheme({
      componentTokens: withFloatingActionButtonToken('focus-ring-width', '4px'),
    })
    render(
      <Material3Provider data-testid="outer" theme={outerTheme} colorMode="light">
        <FloatingActionButton aria-label="Outer" icon={<Icon source="add" />} />
        <Material3Provider data-testid="inner" theme={innerTheme} colorMode="light">
          <FloatingActionButton aria-label="Inner" icon={<Icon source="add" />} />
        </Material3Provider>
      </Material3Provider>,
    )

    expect(
      screen.getByTestId('outer').style.getPropertyValue('--m3e-comp-floating-action-button-focus-ring-width'),
    ).toBe('3px')
    expect(
      screen.getByTestId('inner').style.getPropertyValue('--m3e-comp-floating-action-button-focus-ring-width'),
    ).toBe('4px')
  })
})
