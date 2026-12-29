import { expect, test } from 'vitest'
import projects from '../data/projects.json'
import { align, bend, leap, placeEyes, stand, type Point } from './shapes'
import { createShake } from './shake'
import { thingNames, things } from './things'

test('the slime can turn into exactly 100 things, each one closed outline', () => {
  expect(thingNames).toHaveLength(100)
  for (const d of Object.values(things)) expect(d).toMatch(/^M[^Mz]+Z$/)
})

test('a leap lands exactly on its target', () => {
  for (const to of [[300, 100], [-80, 420], [10, 260]] as Point[]) {
    const from: Point = [10, 260]
    const { vx, vy, time } = leap(from, to, 60, 2600)
    expect(from[0] + vx * time).toBeCloseTo(to[0])
    expect(from[1] + vy * time + 1300 * time ** 2).toBeCloseTo(to[1])
  }
})

test('the feet never leave the line, however the body bends', () => {
  expect(bend([50, 100], { stretch: 0.4, lean: 1, ripple: 1, time: 3 })).toEqual([50, 100])
})

test('aligning undoes a rotated start point', () => {
  const square: Point[] = [[0, 0], [10, 0], [10, 10], [0, 10]]
  expect(align([...square.slice(2), ...square.slice(0, 2)], square)).toEqual(square)
})

test('shapes stand on the line with the face inside them', () => {
  const box = stand([[0, 0], [40, 0], [40, 40], [0, 40]])
  expect(Math.max(...box.map(([, y]) => y))).toBe(100)
  const { x, y } = placeEyes(box)
  expect(x).toBeCloseTo(50)
  expect(y > 10 && y < 95).toBe(true)
})

test('every project has a shape for the slime', () => {
  for (const { shape } of projects) expect(thingNames).toContain(shape)
})

test('only fast back-and-forth movement counts as a shake', () => {
  const shaken = createShake(45)
  const moves = (xs: number[], step: number): boolean[] => xs.map((x, i) => shaken(x, i * step))
  expect(moves([0, 100, 200, 300, 400, 500], 60)).not.toContain(true)
  expect(createShakeRun([0, 90, 0, 90, 0, 90, 0], 90)).toContain(true)
  expect(createShakeRun([0, 90, 0, 90, 0, 90, 0], 600)).not.toContain(true)
})

function createShakeRun(xs: number[], step: number): boolean[] {
  const shaken = createShake(45)
  return xs.map((x, i) => shaken(x, i * step))
}
