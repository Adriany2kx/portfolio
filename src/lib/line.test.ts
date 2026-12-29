import { expect, test } from 'vitest'
import { gait } from './gaits'
import { dipAt, settle, still, type Line } from './line'

test('a line dips where it is hit, stays put at its ends and comes back flat', () => {
  let line: Line = { ...still(), x: 60, speed: 260 }
  line = settle(line, 0, 0.016)
  expect(dipAt(line, 60, 1000)).toBeCloseTo(line.dip)
  expect(line.dip).toBeGreaterThan(1)
  expect(dipAt(line, 0, 1000)).toBeCloseTo(0)
  expect(dipAt(line, 900, 1000)).toBeCloseTo(0)
  for (let i = 0; i < 240; i++) line = settle(line, 0, 0.016)
  expect(Math.abs(line.dip)).toBeLessThan(0.05)
})

test('shapes without their own way of moving hop', () => {
  expect(gait('teapot').move).toBe('hop')
  expect(gait('ball').move).toBe('roll')
  expect(gait('rabbit').spring).toBeGreaterThan(1)
})
