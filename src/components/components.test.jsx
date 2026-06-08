import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import React from 'react'
import { BreathOrb } from '../components/BreathOrb.jsx'
import { BenchmarkBar } from '../components/BenchmarkBar.jsx'

describe('BreathOrb', () => {
  it('renders the footprint value', () => {
    render(<BreathOrb tonnes={5.3} />)
    expect(screen.getByText('5.3')).toBeTruthy()
  })

  it('has an accessible aria-label', () => {
    render(<BreathOrb tonnes={3.0} />)
    const orb = screen.getByRole('img')
    expect(orb.getAttribute('aria-label')).toContain('3.0 tonnes')
  })

  it('shows grade label', () => {
    render(<BreathOrb tonnes={1.0} />)
    expect(screen.getByText('Excellent')).toBeTruthy()
  })
})

describe('BenchmarkBar', () => {
  it('shows Paris success message for low footprint', () => {
    render(<BenchmarkBar tonnes={1.5} />)
    expect(screen.getByText(/Paris Agreement/)).toBeTruthy()
  })

  it('shows gap message for high footprint', () => {
    render(<BenchmarkBar tonnes={8.0} />)
    expect(screen.getByText(/above the Paris goal/)).toBeTruthy()
  })

  it('has progressbar role with correct values', () => {
    render(<BenchmarkBar tonnes={4.0} />)
    const bar = screen.getByRole('progressbar')
    expect(bar.getAttribute('aria-valuenow')).toBe('4')
  })
})
