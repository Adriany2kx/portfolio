/** A ruled line that behaves like a taut string. */
export interface Line {
  /** How far it dips, in pixels, and where */
  dip: number
  speed: number
  x: number
}

const REACH = 190

export const still = (): Line => ({ dip: 0, speed: 0, x: 0 })

/** Moves the line towards `rest`, wobbling on the way. */
export function settle(line: Line, rest: number, dt: number): Line {
  const speed = line.speed + ((rest - line.dip) * 520 - line.speed * 10) * dt
  const dip = Math.max(-9, Math.min(13, line.dip + speed * dt))
  return { ...line, speed, dip }
}

/** How far the line has dipped at any point along it. */
export function dipAt({ dip, x }: Line, at: number, width: number): number {
  const reach = Math.max(1, Math.min(REACH, at < x ? x : width - x))
  const away = Math.min(1, Math.abs(at - x) / reach)
  return dip * (1 - away * away * (3 - 2 * away))
}

export function linePath({ dip, x }: Line, width: number): string {
  const [left, right] = [Math.min(REACH, x), Math.min(REACH, width - x)]
  const low = (0.5 + dip).toFixed(2)
  return `M0 .5H${(x - left).toFixed(1)}c${(left / 3).toFixed(1)} 0 ${((left * 2) / 3).toFixed(1)} ${dip.toFixed(2)} ${left.toFixed(1)} ${dip.toFixed(2)}C${(x + right / 3).toFixed(1)} ${low} ${(x + (right * 2) / 3).toFixed(1)} .5 ${(x + right).toFixed(1)} .5H${width}`
}
