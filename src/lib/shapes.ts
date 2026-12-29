import { SLIME, things, type Thing } from './things'

export type Point = readonly [x: number, y: number]

const POINTS = 200

export type Shape = Thing | 'slime'

export interface Eyes {
  x: number
  y: number
  /** Distance from the middle to each eye */
  gap: number
  size: number
}

export interface Outline {
  points: Point[]
  eyes: Eyes
}

/** Averages neighbours, which rounds the corners. */
export const soften = (shape: Point[]): Point[] =>
  shape.map(([x, y], i) => {
    const [ax, ay] = shape[(i + shape.length - 1) % shape.length]
    const [bx, by] = shape[(i + 1) % shape.length]
    return [(ax + 2 * x + bx) / 4, (ay + 2 * y + by) / 4]
  })

/** Rotates the start point so the points travel the shortest total distance. */
export function align(shape: Point[], target: Point[]): Point[] {
  let best = 0
  let lowest = Infinity
  for (let offset = 0; offset < shape.length; offset++) {
    const cost = target.reduce((sum, [x, y], i) => {
      const [px, py] = shape[(i + offset) % shape.length]
      return sum + (px - x) ** 2 + (py - y) ** 2
    }, 0)
    if (cost < lowest) [best, lowest] = [offset, cost]
  }
  return shape.map((_, i) => shape[(i + best) % shape.length])
}

/** Scales a shape to stand on y = 100, centred on x = 50. */
export function stand(shape: Point[]): Point[] {
  const xs = shape.map(([x]) => x)
  const ys = shape.map(([, y]) => y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const scale = Math.min(98 / (right - left), 94 / (bottom - top))
  return shape.map(([x, y]) => [50 + (x - (left + right) / 2) * scale, 100 - (bottom - y) * scale])
}

/** Widest stretch of the body at a given height, as [from, to]. */
function widest(shape: Point[], y: number): [number, number] {
  const cuts = shape.flatMap(([x, py], i) => {
    const [nx, ny] = shape[(i + 1) % shape.length]
    return py <= y !== ny <= y ? [x + ((nx - x) * (y - py)) / (ny - py)] : []
  }).sort((a, b) => a - b)
  let best: [number, number] = [50, 50]
  for (let i = 0; i + 1 < cuts.length; i += 2) if (cuts[i + 1] - cuts[i] > best[1] - best[0]) best = [cuts[i], cuts[i + 1]]
  return best
}

/** Finds a roomy spot for the face, a little above the middle if there is a choice. */
export function placeEyes(shape: Point[]): Eyes {
  const spots = Array.from({ length: 66 }, (_, i) => {
    const y = 20 + i
    const cuts = [y - 9, y, y + 9].map((at) => widest(shape, at))
    const from = Math.max(...cuts.map(([a]) => a))
    const to = Math.min(...cuts.map(([, b]) => b))
    return { x: (from + to) / 2, y, room: to - from, score: Math.min(to - from, 56) - Math.abs(y - 56) * 0.35 }
  })
  const { x, y, room } = spots.reduce((a, b) => (b.score > a.score ? b : a))
  return { x, y, gap: Math.max(6, Math.min(11, room * 0.24)), size: Math.max(0.7, Math.min(1, room / 40)) }
}

const cache = new Map<Shape, Outline>()

/** Turns an outline into evenly spaced points. Needs a browser. */
export function outline(name: Shape): Outline {
  const known = cache.get(name)
  if (known) return known
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', name === 'slime' ? SLIME : things[name])
  const length = path.getTotalLength()
  let points = Array.from({ length: POINTS }, (_, i): Point => {
    const { x, y } = path.getPointAtLength((i / POINTS) * length)
    return [x, y]
  })
  for (let i = 0; i < 3; i++) points = soften(points)
  const made: Outline = name === 'slime'
    ? { points, eyes: { x: 50, y: 68, gap: 11, size: 1 } }
    : { points: stand(points), eyes: placeEyes(stand(points)) }
  cache.set(name, made)
  return made
}

export const toPath = (points: Point[]): string => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`

export interface Jelly {
  /** Above 0 is tall and thin, below 0 is short and wide */
  stretch: number
  lean: number
  ripple: number
  time: number
}

/** Bends a point as if the body were jelly standing on y = 100. */
export function bend([x, y]: Point, { stretch, lean, ripple, time }: Jelly): Point {
  const height = (100 - y) / 100
  return [
    50 + (x - 50) * (1 - stretch * 0.7) + lean * height * height * 60 + Math.sin(height * 6 - time * 20) * ripple * height * 9,
    100 - (100 - y) * (1 + stretch),
  ]
}

export interface Leap {
  vx: number
  vy: number
  time: number
}

/** The push needed to land on a target, clearing the higher end by `clearance`. */
export function leap(from: Point, to: Point, clearance: number, gravity: number): Leap {
  const peak = Math.min(from[1], to[1]) - clearance
  const vy = -Math.sqrt(2 * gravity * (from[1] - peak))
  const time = -vy / gravity + Math.sqrt((2 * (to[1] - peak)) / gravity)
  return { vx: (to[0] - from[0]) / time, vy, time }
}
