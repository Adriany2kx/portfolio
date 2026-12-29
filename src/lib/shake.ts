const TURNS = 4
const WITHIN = 900 // milliseconds

/** Returns a function that takes positions over time and says when they add up to a shake. */
export function createShake(stroke: number): (position: number, time: number) => boolean {
  let turnedAt: number | null = null
  let last = 0
  let direction = 0
  let turns: number[] = []
  return (position, time) => {
    if (turnedAt === null) turnedAt = last = position
    const next = Math.sign(position - last) || direction
    if (direction && next !== direction) {
      if (Math.abs(last - turnedAt) >= stroke) turns.push(time)
      turnedAt = last
    }
    direction = next
    last = position
    turns = turns.filter((at) => time - at < WITHIN)
    if (turns.length < TURNS) return false
    turns = []
    return true
  }
}

/** Calls back when a phone is shaken. iPhones only allow this after a permission pop-up, so they are left out. */
export function onPhoneShake(run: () => void): () => void {
  let jolts: number[] = []
  const feel = ({ acceleration, timeStamp }: DeviceMotionEvent): void => {
    if (!acceleration) return
    if (Math.hypot(acceleration.x ?? 0, acceleration.y ?? 0, acceleration.z ?? 0) < 14) return
    jolts = [...jolts.filter((at) => timeStamp - at < WITHIN), timeStamp]
    if (jolts.length < TURNS) return
    jolts = []
    run()
  }
  window.addEventListener('devicemotion', feel)
  return () => window.removeEventListener('devicemotion', feel)
}

/** Calls back when a finger taps the same spot twice. Scrolling, links and buttons don't count. */
export function onDoubleTap(run: (x: number, y: number) => void): () => void {
  let start = { x: 0, y: 0, at: 0 }
  let last = { x: 0, y: 0, at: -Infinity }
  const near = (a: { x: number; y: number }, b: { x: number; y: number }, by: number): boolean => Math.hypot(a.x - b.x, a.y - b.y) < by
  const down = ({ clientX: x, clientY: y, timeStamp: at }: PointerEvent): void => { start = { x, y, at } }
  const up = ({ clientX: x, clientY: y, timeStamp: at, pointerType, target }: PointerEvent): void => {
    if (pointerType !== 'touch' || (target instanceof Element && target.closest('a, button, svg'))) return
    const tap = { x, y, at }
    if (at - start.at > 300 || !near(tap, start, 12)) return
    const twice = at - last.at < 380 && near(tap, last, 40)
    last = twice ? { ...tap, at: -Infinity } : tap
    if (twice) run(x, y)
  }
  window.addEventListener('pointerdown', down)
  window.addEventListener('pointerup', up)
  return () => {
    window.removeEventListener('pointerdown', down)
    window.removeEventListener('pointerup', up)
  }
}
