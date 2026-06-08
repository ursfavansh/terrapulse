import { describe, it, expect } from 'vitest'
import { calcFootprint, getGrade, toPct, sanitiseInput, BENCHMARKS } from '../utils/carbon.js'

describe('calcFootprint', () => {
  it('returns zero for all-zero inputs', () => {
    const result = calcFootprint({
      car_km: 0, flights: 0, meat_days: 0, local_food: 0,
      electricity_kwh: 0, renewable: 0, new_clothes: 0, electronics: 0,
    })
    expect(result.total).toBe(0)
    expect(result.transport).toBe(0)
    expect(result.food).toBe(0)
    expect(result.home).toBe(0)
    expect(result.shopping).toBe(0)
  })

  it('calculates transport correctly', () => {
    const result = calcFootprint({
      car_km: 100, flights: 0, meat_days: 0, local_food: 0,
      electricity_kwh: 0, renewable: 0, new_clothes: 0, electronics: 0,
    })
    // 100 km/week * 52 weeks * 0.21 kg/km / 1000 = 1.092 t
    expect(result.transport).toBeCloseTo(1.092, 2)
  })

  it('reduces home emissions with renewable energy', () => {
    const noRenewable = calcFootprint({
      car_km: 0, flights: 0, meat_days: 0, local_food: 0,
      electricity_kwh: 300, renewable: 0, new_clothes: 0, electronics: 0,
    })
    const fullRenewable = calcFootprint({
      car_km: 0, flights: 0, meat_days: 0, local_food: 0,
      electricity_kwh: 300, renewable: 100, new_clothes: 0, electronics: 0,
    })
    expect(fullRenewable.home).toBe(0)
    expect(noRenewable.home).toBeGreaterThan(0)
  })

  it('handles missing fields gracefully with defaults', () => {
    const result = calcFootprint({})
    expect(result.total).toBe(0)
  })

  it('all category totals sum to overall total', () => {
    const input = {
      car_km: 200, flights: 3, meat_days: 5, local_food: 20,
      electricity_kwh: 400, renewable: 20, new_clothes: 4, electronics: 1,
    }
    const result = calcFootprint(input)
    const summed = result.transport + result.food + result.home + result.shopping
    expect(result.total).toBeCloseTo(summed, 5)
  })
})

describe('getGrade', () => {
  it('returns Excellent for very low footprint', () => {
    expect(getGrade(1).label).toBe('Excellent')
  })
  it('returns Good for low-moderate footprint', () => {
    expect(getGrade(3).label).toBe('Good')
  })
  it('returns Moderate for average footprint', () => {
    expect(getGrade(5).label).toBe('Moderate')
  })
  it('returns High for above-average footprint', () => {
    expect(getGrade(9).label).toBe('High')
  })
  it('returns Very high for extreme footprint', () => {
    expect(getGrade(14).label).toBe('Very high')
  })
})

describe('toPct', () => {
  it('returns 0 for 0 tonnes', () => {
    expect(toPct(0)).toBe(0)
  })
  it('returns 50 for 8 tonnes (half of 16)', () => {
    expect(toPct(8)).toBe(50)
  })
  it('caps at 100 for values above 16', () => {
    expect(toPct(20)).toBe(100)
  })
})

describe('BENCHMARKS', () => {
  it('has Paris target at 2.0', () => {
    expect(BENCHMARKS.paris).toBe(2.0)
  })
  it('has all required keys', () => {
    expect(BENCHMARKS).toHaveProperty('paris')
    expect(BENCHMARKS).toHaveProperty('world')
    expect(BENCHMARKS).toHaveProperty('eu')
  })
})

describe('sanitiseInput', () => {
  it('strips HTML tags', () => {
    expect(sanitiseInput('<script>alert(1)</script>hello')).toBe('hello')
  })
  it('trims whitespace', () => {
    expect(sanitiseInput('  hello  ')).toBe('hello')
  })
  it('truncates long input to 500 chars', () => {
    const long = 'a'.repeat(600)
    expect(sanitiseInput(long).length).toBe(500)
  })
  it('returns empty string for empty input', () => {
    expect(sanitiseInput('')).toBe('')
  })
})
