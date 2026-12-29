import { useEffect, useRef, type RefObject } from 'react'
import { setFavicon } from '../lib/favicon'
import { gait, type Gait } from '../lib/gaits'
import { createItem, crumble, foods, ITEM, randomFood, randomKind, type Item, type ItemKind } from '../lib/items'
import { dipAt, linePath, settle as settleLine, still as flat, type Line } from '../lib/line'
import { createShake, onDoubleTap, onPhoneShake } from '../lib/shake'
import { align, bend, leap, outline, toPath, type Eyes, type Jelly, type Outline, type Point, type Shape } from '../lib/shapes'
import { play } from '../lib/sound'
import { thingNames, type Thing } from '../lib/things'

const SIZE = 104
const HALF = SIZE / 2
const GRAVITY = 2600
const ANGRY_AFTER = 30000
const FORM_LASTS = 9000
const MAX_ITEMS = 6

const STARS = 5
const star = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 3.2 : 7.5
  return `${(r * Math.sin((i * Math.PI) / 5)).toFixed(1)} ${(-r * Math.cos((i * Math.PI) / 5)).toFixed(1)}`
}).join('L')
const spiral = Array.from({ length: 40 }, (_, i) => `${(i * 0.21 * Math.cos(i * 0.36)).toFixed(1)} ${(i * 0.21 * Math.sin(i * 0.36)).toFixed(1)}`).join('L')

type Mood = 'calm' | 'angry' | 'dizzy' | 'annoyed'

interface SlimeProps {
  /** Positions are measured from here */
  stage: RefObject<HTMLElement | null>
  /** The project being looked at, if any */
  row: number | null
  shape: Thing | null
}

const rand = (from: number, to: number): number => from + Math.random() * (to - from)
const clamp = (v: number, low: number, high: number): number => Math.max(low, Math.min(high, v))
const shuffled = <T,>(list: T[]): T[] => list.map((item) => ({ item, at: Math.random() })).sort((a, b) => a.at - b.at).map(({ item }) => item)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

export function Slime({ stage, row, shape }: SlimeProps) {
  const button = useRef<HTMLButtonElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const said = useRef<HTMLSpanElement>(null)
  const body = useRef<SVGPathElement>(null)
  const mouth = useRef<SVGEllipseElement>(null)
  const eyes = [useRef<SVGEllipseElement>(null), useRef<SVGEllipseElement>(null)]
  const lids = [useRef<SVGPathElement>(null), useRef<SVGPathElement>(null)]
  const spirals = [useRef<SVGPathElement>(null), useRef<SVGPathElement>(null)]
  const stars = useRef<SVGGElement>(null)
  const [leftEye, rightEye] = eyes
  const [leftSpiral, rightSpiral] = spirals
  const [leftLid, rightLid] = lids
  const wanted = useRef({ row, shape })
  const wake = useRef<() => void>(() => {})

  useEffect(() => {
    wanted.current = { row, shape }
    wake.current()
  }, [row, shape])

  useEffect(() => {
    const area = stage.current
    const el = button.current
    const shelf = layer.current
    if (!area || !el || !shelf) return

    const me = {
      trip: null as { x: number; speed: number; until: number } | null, turn: 0, hover: 0,
      x: 0, y: -SIZE, vx: 0, vy: 0, air: true, thrown: false,
      ledge: 0 as number | 'heading',
      stretch: 0, stretchSpeed: 0, pose: 0, lean: 0, leanSpeed: 0, ripple: 0,
      lookX: 0, lookY: 0, wide: 0, blink: 0, next: 0,
      mood: 'calm' as Mood, moodEnds: Infinity, anger: 0, stomps: 0, dodge: 0,
      mouth: 0, daze: 0, hungry: false, size: 1, floating: 0,
      form: null as Thing | null, formEnds: 0, busy: 0,
    }
    let touched = performance.now()
    let throws: number[] = []
    let items: Item[] = []
    let grip: { item: Item; dx: number; dy: number; vx: number; vy: number; at: number } | null = null
    let deck = shuffled(thingNames)
    const mouse = { x: 0, y: 0, at: performance.now() }
    let hold: { x: number; y: number; moved: boolean; vx: number; vy: number; at: number } | null = null
    const start = outline('slime')
    let points = start.points
    let face: Eyes = start.eyes
    let morph: { name: Shape; from: Point[]; to: Outline; start: number } = { name: 'slime', from: points, to: start, start: -Infinity }
    let timers: number[] = []
    let lines: Line[] = []
    let frame = 0
    let last = 0

    const later = (ms: number, run: () => void): void => { timers.push(window.setTimeout(run, ms)) }
    const rows = (): HTMLElement[] => [...area.querySelectorAll<HTMLElement>('[data-ledge]')]
    const origin = (): DOMRect => area.getBoundingClientRect()

    const ledgeY = (ledge: number | 'heading'): number => {
      const node = ledge === 'heading' ? area.querySelector('[data-perch]') : rows()[ledge]
      if (!node) return 0
      const box = node.getBoundingClientRect()
      return (ledge === 'heading' ? box.bottom - box.height * 0.2 : box.top) - origin().top
    }
    const limits = (): [number, number] => {
      const box = rows()[0].getBoundingClientRect()
      const left = box.left - origin().left
      return [left + HALF, left + box.width - HALF]
    }
    /** The gap between a project's description and its date. */
    const gap = (): number => limits()[1] - 186

    /** The way it moves follows from what it currently is. */
    const walk = (): Gait => gait(morph.name)
    const halt = (): void => {
      if (me.trip) me.vx = 0
      me.trip = null
    }

    const jump = (x: number, ledge: number | 'heading', clearance: number): void => {
      const { move: style, speed, spring } = walk()
      halt()
      if (speed && ledge === me.ledge && Math.abs(x - me.x) > 12) {
        me.trip = { x, speed: speed * (me.mood === 'annoyed' ? 1.7 : 1), until: performance.now() + 2600 }
        me.next = Infinity
        return
      }
      const height = style === 'hop' && !grip ? Math.min(clearance * spring, 260) : clearance
      // Crouch first, then go.
      me.pose = -0.3
      me.next = Infinity
      later(110, () => {
        if (hold) {
          me.next = 0
          return
        }
        me.pose = 0
        const { vx, vy } = leap([me.x, me.y], [x, ledgeY(ledge)], height, GRAVITY)
        Object.assign(me, { vx, vy, ledge, air: true, thrown: false })
      })
    }

    /** Sounds stop when the slime is scrolled out of view. */
    const noise = (...sound: Parameters<typeof play>): void => {
      const top = origin().top + me.y
      if (top > 0 && top - SIZE < innerHeight) play(...sound)
    }

    const become = (thing: Thing, ms = FORM_LASTS): void => {
      me.form = thing
      me.formEnds = performance.now() + ms
      if (said.current) said.current.textContent = `The slime is now a ${thing}`
    }
    const surprise = (): void => {
      const [thing, ...rest] = deck.length ? deck : shuffled(thingNames)
      deck = rest
      become(thing)
    }

    const attend = (): void => {
      touched = performance.now()
      me.stomps = 0
      if (me.mood === 'angry') me.mood = 'calm'
    }

    const daze = (): void => {
      if (me.mood === 'dizzy') return
      throws = []
      Object.assign(me, { mood: 'dizzy', moodEnds: performance.now() + 4200, pose: 0, hungry: false })
      halt()
      noise('dizzy')
    }

    /** Rockets rumble, leave through the top of the page and come back down. */
    const blast = (): void => {
      me.pose = -0.4
      me.next = Infinity
      for (let i = 0; i < 8; i++) later(i * 80, () => { me.leanSpeed += i % 2 ? 7 : -7 })
      later(680, () => {
        if (hold) {
          me.next = 0
          return
        }
        me.pose = 0
        noise('pop')
        Object.assign(me, { vx: 0, vy: -1950, air: true, thrown: false, ripple: 1 })
      })
    }

    const strike = (pose: number, ms: number, then?: () => void): void => {
      me.pose = pose
      me.next = Infinity
      later(ms, () => {
        me.pose = 0
        me.next = performance.now() + rand(300, 900)
        then?.()
      })
    }

    const antics: (() => void)[] = [
      // Stroll
      () => {
        const [low, high] = limits()
        const step = rand(70, 220) * (Math.random() < 0.5 ? -1 : 1)
        jump(clamp(me.x + (me.x + step < low || me.x + step > high ? -step : step), low, high), 0, rand(24, 60))
      },
      // Cross the page in one go
      () => jump(rand(...limits()), 0, rand(110, 170)),
      // Stretch up for a look around
      () => strike(0.42, 700, () => { me.ripple = 0.7 }),
      // Melt, then spring back up
      () => strike(-0.6, 800, () => jump(me.x, 0, 120)),
      // Shimmy
      () => {
        me.next = performance.now() + 1100
        ;[6, -9, 9, -6].forEach((push, i) => later(i * 170, () => { me.leanSpeed += push }))
      },
      // Little excited bounces
      () => {
        jump(me.x, 0, 22)
        later(420, () => { if (!me.air) jump(me.x, 0, 40) })
      },
      // Sit at the end of the headline
      () => {
        const perch = area.querySelector('[data-perch]')?.getBoundingClientRect()
        const x = perch ? perch.right - origin().left + HALF + 14 : Infinity
        if (x < limits()[1]) jump(x, 'heading', 70)
      },
    ]

    const spawn = (x: number, y: number, kind: ItemKind = randomKind(), vx = rand(-60, 60), vy = -260): void => {
      if (items.length >= MAX_ITEMS) return
      const [low, high] = limits()
      const item = createItem(kind, clamp(x, low, high), y, vx, vy)
      items.push(item)
      shelf.append(item.el)
      noise('pop')
      if (me.next !== Infinity || me.trip) me.next = 0
    }

    const letGo = (): void => {
      if (grip) grip.item.held = false
      grip = null
    }

    /** Fed by hand, thrown at the slime, or the slime carried over to it. */
    const touching = (item: Item, now: number): boolean => {
      if (item.leaving || now < item.ready || me.floating || me.mood === 'dizzy') return false
      if (item.kind === 'balloon' && item.uses) return false
      const edible = foods.includes(item.kind) || item.kind === 'key'
      if (!item.held && !item.air && !(hold?.moved && edible)) return false
      return Math.abs(item.x - me.x) < 60 && item.y > me.y - SIZE - 6 && item.y - ITEM < me.y + 4
    }

    const enjoy = (item: Item, now: number): void => {
      attend()
      me.next = now + 700
      item.uses++
      item.ready = now + 500
      const away = Math.sign(item.x - me.x) || 1
      if (item.kind !== 'bell') letGo()
      if (foods.includes(item.kind)) {
        item.leaving = true
        me.hungry = true
        // Snacks make up for everything.
        if (me.mood === 'annoyed') me.mood = 'calm'
        noise('gulp')
        later(200, () => crumble(shelf, { ...item, x: me.x, y: me.y }))
        later(260, () => {
          me.hungry = false
          me.size = Math.min(1.45, me.size + 0.16)
          me.stretchSpeed += 7
          me.ripple = 1
        })
      } else if (item.kind === 'key') {
        // The slime becomes a chest, the key fits, and out come snacks.
        item.leaving = true
        become('treasure chest', 3600)
        me.busy = now + 2400
        later(900, () => {
          noise('chime')
          me.stretchSpeed += 12
          for (const vx of [-240, 40, 260]) spawn(me.x, me.y - 60, randomFood(), vx, -720)
        })
      } else if (item.kind === 'ball') {
        Object.assign(item, { air: true, vx: away * rand(260, 620), vy: -rand(520, 820) })
        me.leanSpeed += away * 9
        me.stretchSpeed += 6
        noise('bounce', 0.6)
        if (item.uses > 6) item.leaving = true
      } else if (item.kind === 'bell') {
        if (!item.held) Object.assign(item, { air: true, vx: away * rand(40, 160), vy: -340 })
        item.squashSpeed += 9
        me.stretchSpeed -= 6
        noise('ding')
        if (item.uses > 5) item.leaving = true
      } else {
        // Balloon: up it goes, until the balloon pops.
        me.floating = now + 3200
        me.air = true
        me.vx = 0
      }
    }

    const decide = (now: number): void => {
      const { row: target } = wanted.current
      const [low, high] = limits()
      const roomy = high - low > 1000
      const here = (x: number): number => clamp(x, low, high)

      const item = grip?.item ?? items.filter(({ leaving, air, kind }) => !leaving && (!air || kind === 'ball'))
        .sort((a, b) => Math.abs(a.x - me.x) - Math.abs(b.x - me.x))[0]
      if (item) {
        // Copy it first, admire the result, then go and get it.
        if (me.form !== item.kind) {
          become(item.kind)
          me.wide = 1
          me.stretchSpeed += 6
          me.next = now + 650
          return
        }
        me.formEnds = now + FORM_LASTS
        const near = Math.abs(item.x - me.x)
        me.hungry = near < 200 && foods.includes(item.kind)
        if (item.held) {
          // Follow it about, and leap for it when it is in reach.
          const under = rows().findIndex((_, i) => ledgeY(i) >= item.y - 24)
          const ledge = under < 0 ? rows().length - 1 : under
          const reach = ledgeY(ledge) - item.y - SIZE * 0.5
          if (near < 90 && reach < 230) jump(here(item.x), ledge, clamp(reach, 16, 200))
          else jump(here(me.x + clamp(item.x - me.x, -240, 240)), ledge, rand(26, 56))
          return
        }
        if (item.ledge === me.ledge && near < 62) enjoy(item, now)
        else if (item.ledge !== me.ledge) jump(here(item.x), item.ledge, 50)
        else jump(here(me.x + clamp(item.x - me.x, -260, 260)), item.ledge, rand(26, 50))
        return
      }
      if (target !== null && (roomy || target === 0)) {
        const x = roomy ? gap() : high
        if (me.ledge !== target || Math.abs(me.x - x) > 8) jump(x, target, 46)
        else {
          me.next = now + rand(700, 1500)
          if (Math.random() < 0.5) jump(me.x, target, rand(10, 26))
          else me.leanSpeed += rand(-8, 8)
        }
        return
      }
      if (me.ledge !== 0 && (me.ledge !== 'heading' || Math.random() < 0.6)) {
        jump(here(me.x + rand(-80, 80)), 0, 60)
        return
      }
      if (me.mood === 'angry') {
        // Stamp about, then sulk with its back to you, then stamp again.
        me.stomps++
        if (me.stomps % 9 < 5) jump(here(me.x + rand(-14, 14)), 0, rand(36, 60))
        else {
          if (me.stomps % 9 === 5) noise('grumble')
          strike(-0.26, 1500)
        }
        return
      }
      const x = here(mouse.x - origin().left)
      if (me.mood === 'calm' && now - mouse.at < 1800 && me.ledge === 0 && Math.abs(x - me.x) > 70) {
        jump(me.x + clamp(x - me.x, -240, 240), 0, rand(28, 64))
        return
      }
      if (me.ledge === 'heading' || me.mood === 'annoyed') me.next = now + 500
      else if (walk().move === 'blast' && Math.random() < 0.6) blast()
      else antics[Math.floor(Math.random() * antics.length)]()
    }

    /** Annoyed slimes keep their distance. */
    const flee = (now: number): void => {
      const [low, high] = limits()
      const dx = me.x - (mouse.x - origin().left)
      const dy = me.y - HALF - (mouse.y - origin().top)
      if (now < me.dodge || (grip && foods.includes(grip.item.kind)) || Math.hypot(dx, dy) > 210) return
      me.dodge = now + 500
      let x = me.x + (Math.sign(dx) || 1) * rand(230, 380)
      // Cornered: go over the top.
      if (x < low || x > high) x = me.x - (Math.sign(dx) || 1) * rand(380, 560)
      jump(clamp(x, low, high), 0, rand(80, 150))
    }

    const feel = (now: number): void => {
      if (me.mood === 'dizzy' && hold?.moved) me.moodEnds = Math.max(me.moodEnds, now + 3000)
      if (me.mood === 'dizzy' && now > me.moodEnds) {
        // Shakes its head clear, then remembers who did this.
        ;[14, -18, 18, -14].forEach((push, i) => later(i * 90, () => { me.leanSpeed += push }))
        Object.assign(me, { mood: 'annoyed', moodEnds: now + 9000, next: now + 600, pose: 0 })
      }
      if (me.mood === 'annoyed' && now > me.moodEnds) {
        me.mood = 'calm'
        touched = now
      } else if (me.mood === 'calm' && now - touched > ANGRY_AFTER) {
        me.mood = 'angry'
        noise('grumble')
        if (me.next !== Infinity) me.next = 0
      }
      if (me.form && now > me.formEnds) me.form = null
    }

    const moveItems = (dt: number): void => {
      const [low, high] = limits()
      for (const item of items) {
        const carried = item.kind === 'balloon' && me.floating > 0 && item.uses > 0
        if (item.held) item.tilt += (clamp((grip?.vx ?? 0) * 0.03, -28, 28) - item.tilt) * 0.2
        else item.tilt += ((item.air ? clamp(item.vx * 0.04, -30, 30) : 0) - item.tilt) * 0.25
        item.squashSpeed += (-item.squash * 460 - item.squashSpeed * 17) * dt
        item.squash = clamp(item.squash + item.squashSpeed * dt, -0.45, 0.45)
        if (carried) Object.assign(item, { x: me.x + me.lean * 40, y: me.y - SIZE * 0.8 })
        else if (item.leaving && foods.includes(item.kind)) {
          item.x += (me.x - item.x) * 0.25
          item.y += (me.y - 28 - item.y) * 0.25
        } else if (item.held) {
          item.ledge = 0
        } else if (item.air) {
          const before = item.y
          item.vy += GRAVITY * (item.kind === 'balloon' ? 0.04 : 0.8) * dt
          item.x += item.vx * dt
          item.y += item.vy * dt
          if (item.x < low - 30 || item.x > high + 30) {
            item.x = clamp(item.x, low - 30, high + 30)
            item.vx *= -0.7
          }
          const lines = rows()
          let under = lines.findIndex((_, i) => item.vy > 0 && before <= ledgeY(i) && item.y >= ledgeY(i))
          if (under < 0 && item.y > ledgeY(lines.length - 1)) under = lines.length - 1
          if (under >= 0) {
            item.y = ledgeY(under)
            item.ledge = under
            const spring = item.kind === 'ball' ? 0.72 : 0.36
            if (item.vy > 140) {
              pluck(under, item.x, Math.min(item.vy, 1400) * 0.05)
              item.squashSpeed -= Math.min(item.vy, 1400) * 0.009
              if (item.kind === 'ball') noise('bounce', Math.min(0.35, item.vy / 3000))
              item.vy *= -spring
              item.vx *= 0.7
            } else Object.assign(item, { air: false, vx: 0, vy: 0 })
          }
        } else item.y = ledgeY(item.ledge)
        item.scale += ((item.leaving ? 0 : 1) - item.scale) * 0.2
        item.el.style.transform = `translate(${item.x - ITEM / 2}px, ${item.y - ITEM + (item.air || item.held ? 0 : sag(item.ledge, item.x))}px) rotate(${item.tilt.toFixed(1)}deg) scale(${(item.scale * (item.held ? 1.12 : 1) * (1 - item.squash * 0.8)).toFixed(3)}, ${(item.scale * (item.held ? 1.12 : 1) * (1 + item.squash)).toFixed(3)})`
        if (touching(item, performance.now())) enjoy(item, performance.now())
        if (item.leaving && item.scale < 0.03) item.el.remove()
      }
      items = items.filter(({ el: node }) => node.isConnected)
    }

    /** Knocks a line. Whoever stands on it decides where it bends. */
    const pluck = (ledge: number, x: number, speed: number): void => {
      const line = lines[ledge]
      if (!line) return
      const occupied = me.ledge === ledge && !me.air
      lines[ledge] = { ...line, x: occupied ? line.x : x - limits()[0] + HALF, speed: line.speed + speed }
    }

    const moveLines = (dt: number): void => {
      const [low] = limits()
      lines = rows().map((row, i) => {
        const before = lines[i] ?? flat()
        const standing = me.ledge === i && !me.air && !hold?.moved
        const load = standing ? 2.6 * walk().weight * (1 - me.pose * 2) * (1 - me.hover) : 0
        const line = settleLine(standing ? { ...before, x: me.x - low + HALF } : before, load, dt)
        const bent = Math.abs(line.dip) > 0.08 || Math.abs(line.speed) > 2
        const [straight, curve] = row.querySelector('[data-line]')?.children ?? []
        straight?.setAttribute('visibility', bent ? 'hidden' : 'visible')
        curve?.setAttribute('d', bent ? linePath(line, row.offsetWidth) : '')
        return line
      })
    }
    const sag = (ledge: number | 'heading', x: number): number => {
      const [low, high] = limits()
      return ledge === 'heading' || !lines[ledge] ? 0 : dipAt(lines[ledge], x - low + HALF, high - low + SIZE)
    }

    const travel = (now: number, dt: number): void => {
      if (!me.trip) return
      const { x, speed, until } = me.trip
      const left = x - me.x
      const moving = walk()
      me.vx += (clamp(left * 5, -speed, speed) - me.vx) * 0.14
      me.x += me.vx * dt
      if (moving.move === 'roll') me.turn += (me.vx * dt) / 49
      if (Math.abs(left) > 4 && now < until && moving.speed) return
      halt()
      me.next = now + rand(200, 700)
    }

    const land = (y: number, ledge: number | 'heading'): void => {
      const force = Math.min(me.vy, 1700)
      Object.assign(me, { y, ledge, air: false, thrown: false, stretchSpeed: -force * 0.0085, leanSpeed: me.vx * 0.014, ripple: force / 1500, vx: 0, vy: 0 })
      me.next = performance.now() + rand(180, 700)
      const { weight } = walk()
      noise('bounce', me.mood === 'angry' ? 0.7 : clamp((force / 1500 - 0.15) * weight, 0.02, 1))
      if (typeof ledge === 'number') pluck(ledge, me.x, force * 0.24 * weight)
      if (throws.length >= 3) daze()
      me.pose = me.mood === 'dizzy' ? -0.28 : 0
    }

    const move = (now: number, dt: number): void => {
      if (hold?.moved) return
      if (me.floating) {
        me.y -= 62 * dt
        me.x = clamp(me.x + Math.sin(now / 500) * 50 * dt, ...limits())
        if (now > me.floating || me.y < SIZE) {
          for (const item of items) if (item.kind === 'balloon' && item.uses) item.leaving = true
          Object.assign(me, { floating: 0, thrown: true, vy: 0, vx: 0, wide: 1 })
          noise('pop')
        }
      } else if (me.air) {
        const before = me.y
        me.vy += GRAVITY * dt
        me.x += me.vx * dt
        me.y += me.vy * dt
        if (me.thrown) {
          const [low, high] = limits()
          if (me.x < low || me.x > high) {
            me.x = clamp(me.x, low, high)
            me.vx *= -0.6
            me.ripple = 0.8
          }
          const under = rows().findIndex((_, i) => me.vy > 0 && before <= ledgeY(i) && me.y >= ledgeY(i))
          if (under >= 0) land(ledgeY(under), under)
          else if (me.y > ledgeY(0) + 900) Object.assign(me, { y: -SIZE, vy: 0, vx: 0, thrown: false, ledge: 0 })
        } else if (me.vy > 0 && me.y >= ledgeY(me.ledge)) land(ledgeY(me.ledge), me.ledge)
      } else {
        me.y = ledgeY(me.ledge)
        travel(now, dt)
        if (me.mood === 'annoyed') flee(now)
        if (me.mood !== 'dizzy' && now > Math.max(me.next, me.busy)) decide(now)
      }
    }

    const draw = (now: number): void => {
      const name: Shape = wanted.current.shape ?? me.form ?? 'slime'
      if (morph.name !== name) {
        const to = outline(name)
        morph = { name, from: align(points, to.points), to, start: now }
        me.ripple = Math.max(me.ripple, 0.6)
        setFavicon(to)
      }
      const t = still ? 1 : Math.min(1, (now - morph.start) / 650)
      const ease = t === 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(9 * t) * (1 - t)
      points = morph.from.map(([x, y], i): Point => [x + (morph.to.points[i][0] - x) * ease, y + (morph.to.points[i][1] - y) * ease])
      const speed = still ? 1 : 0.2
      const goal = morph.to.eyes
      face = { x: face.x + (goal.x - face.x) * speed, y: face.y + (goal.y - face.y) * speed, gap: face.gap + (goal.gap - face.gap) * speed, size: face.size + (goal.size - face.size) * speed }

      const jelly: Jelly = { stretch: me.stretch, lean: me.lean, ripple: me.ripple, time: now / 1000 }
      const [sin, cos] = [Math.sin(me.turn), Math.cos(me.turn)]
      const shape = (point: Point): Point => {
        if (!me.turn) return bend(point, jelly)
        const [x, y] = [point[0] - 50, point[1] - 52]
        return bend([50 + x * cos - y * sin, 52 + x * sin + y * cos], jelly)
      }
      const bent = points.map(shape)
      body.current?.setAttribute('d', toPath(bent))
      ;[leftEye, rightEye].forEach((eye, i) => {
        const side = i ? 1 : -1
        const [x, y] = shape([
          face.x + side * face.gap + me.lookX * 6 * face.size * (1 - me.daze),
          face.y + me.lookY * 5 * face.size * (1 - me.daze),
        ])
        const rx = (4 + me.wide * 1.4) * face.size
        const ry = (6.5 + me.wide * 2.6) * face.size * (1 - me.blink) * (1 + me.stretch * 0.6) * (1 - me.daze)
        eye.current?.setAttribute('cx', x.toFixed(1))
        eye.current?.setAttribute('cy', y.toFixed(1))
        eye.current?.setAttribute('rx', rx.toFixed(2))
        eye.current?.setAttribute('ry', ry.toFixed(2))
        ;[leftSpiral, rightSpiral][i].current?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((now / 2.2) % 360).toFixed(0)}) scale(${(me.daze * face.size * 1.15).toFixed(2)})`)
        // A slanted eyelid in the body's own colour makes the eye look cross.
        const lid = [leftLid, rightLid][i].current
        const drop = me.anger * ry
        const [inner, outer] = [x - side * (rx + 1.5), x + side * (rx + 1.5)]
        lid?.setAttribute('d', `M${outer} ${y - ry - 2}L${inner} ${y - ry - 2}V${y - ry - 2 + drop * 1.7}L${outer} ${y - ry - 2 + drop * 0.5}Z`)
      })
      // Stars circle above the head, smaller as they pass behind it.
      if (stars.current) {
        const head = Math.min(...bent.map(([, y]) => y))
        const [hx] = bend([50, head], jelly)
        ;[...stars.current.children].forEach((node, i) => {
          const angle = now / 330 + (i / STARS) * Math.PI * 2
          const depth = Math.sin(angle)
          node.setAttribute('transform', `translate(${(hx + Math.cos(angle) * 44).toFixed(1)} ${(head - 9 + depth * 9 + Math.sin(now / 160 + i * 2) * 2).toFixed(1)}) rotate(${((now / 5 + i * 40) % 360).toFixed(0)}) scale(${(me.daze * (1 + depth * 0.35)).toFixed(2)})`)
        })
      }
      const stagger = me.air || hold?.moved ? 0 : Math.sin(now / 430) * 20 * me.daze
      const [mx, my] = shape([face.x + me.lookX * 6 * face.size, face.y + 14 * face.size])
      mouth.current?.setAttribute('cx', mx.toFixed(1))
      mouth.current?.setAttribute('cy', my.toFixed(1))
      mouth.current?.setAttribute('rx', (me.mouth * 6 * face.size).toFixed(2))
      mouth.current?.setAttribute('ry', (me.mouth * 5 * face.size).toFixed(2))
      el.style.transform = `translate(${(me.x - HALF + stagger).toFixed(1)}px, ${(me.y - SIZE + (me.air || hold?.moved ? 0 : sag(me.ledge, me.x)) - me.hover * (26 + Math.sin(now / 520) * 7)).toFixed(1)}px) scale(${me.size.toFixed(3)})`
    }

    const tick = (now: number): void => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      const grounded = !me.air && !hold?.moved
      const breath = grounded ? Math.sin(now / (me.mood === 'angry' ? 160 : 380)) * 0.022 : 0
      const rest = me.air ? clamp(Math.abs(me.vy) / 3600, 0, 0.32) : hold?.moved ? 0.28 : me.pose + breath
      me.stretchSpeed += ((rest - me.stretch) * 420 - me.stretchSpeed * 15) * dt
      me.stretch = clamp(me.stretch + me.stretchSpeed * dt, -0.68, 0.6)
      const tilt = me.mood === 'dizzy' && grounded ? Math.sin(now / 290) * 0.5 : Math.sin(now / 480) * (grounded ? walk().sway : 0) + clamp(-(hold?.moved ? hold.vx : me.vx) / 1500, -0.5, 0.5)
      me.leanSpeed += ((tilt - me.lean) * 260 - me.leanSpeed * 9) * dt
      me.lean = clamp(me.lean + me.leanSpeed * dt, -0.7, 0.7)
      me.hover += ((grounded && walk().move === 'float' ? 1 : 0) - me.hover) * 0.08
      // Finish the last turn, so that the face ends up the right way round.
      if (!me.trip && me.turn) {
        const upright = Math.round(me.turn / (Math.PI * 2)) * Math.PI * 2
        me.turn = Math.abs(upright - me.turn) < 0.01 ? 0 : me.turn + (upright - me.turn) * 0.12
      }
      me.ripple *= Math.exp(-3.4 * dt)
      me.wide *= Math.exp(-2.6 * dt)
      const beat = now % 3700
      me.blink = beat < 130 ? Math.sin((beat / 130) * Math.PI) : 0

      const cross = me.mood === 'angry' || me.mood === 'annoyed'
      me.daze += ((me.mood === 'dizzy' ? 1 : 0) - me.daze) * 0.12
      me.anger += ((cross ? 1 : 0) - me.anger) * 0.15
      me.mouth += ((me.hungry ? 1 : 0) - me.mouth) * 0.25
      if (!items.length) me.hungry = false
      me.size += (1 - me.size) * dt * 0.12

      feel(now)
      move(now, dt)
      moveLines(dt)
      moveItems(dt)
      const box = origin()
      const seen = now - mouse.at < 4000
      const snack = grip?.item ?? items.find(({ leaving }) => !leaving)
      const sulking = me.mood === 'angry' && me.stomps % 9 >= 5
      const eyeing = snack ? snack.x - me.x : mouse.x - box.left - me.x
      const lookX = seen || snack ? clamp(eyeing / 260, -1, 1) * (sulking ? -1.4 : 1) : Math.sin(now / 1300)
      const lookY = snack ? clamp((snack.y - me.y) / 200, -1, 1) : seen ? clamp((mouse.y - box.top - me.y + HALF) / 260, -1, 1) : 0
      me.lookX += (lookX - me.lookX) * 0.14
      me.lookY += (lookY - me.lookY) * 0.14
      draw(now)
      frame = requestAnimationFrame(tick)
    }

    const settle = (): void => {
      const { row: target } = wanted.current
      const roomy = limits()[1] - limits()[0] > 1000
      me.ledge = roomy ? target ?? 0 : 0
      Object.assign(me, { x: roomy ? gap() : limits()[1], y: ledgeY(me.ledge), air: false })
      draw(performance.now())
    }

    const shakeX = createShake(45)
    const shakeY = createShake(45)
    let spawned = -Infinity

    const stir = (event: PointerEvent): void => {
      Object.assign(mouse, { x: event.clientX, y: event.clientY, at: performance.now() })
      if (event.type !== 'pointermove' || event.pointerType !== 'mouse' || hold || grip || event.timeStamp - spawned < 1100) return
      const [sideways, upright] = [shakeX(event.clientX, event.timeStamp), shakeY(event.clientY, event.timeStamp)]
      if (!sideways && !upright) return
      spawned = event.timeStamp
      const y = event.clientY - origin().top
      if (y < ledgeY(rows().length - 1)) spawn(event.clientX - origin().left, y)
    }
    let [rattleX, rattleY] = [createShake(30), createShake(30)]
    const down = (event: PointerEvent): void => {
      el.setPointerCapture(event.pointerId)
      ;[rattleX, rattleY] = [createShake(30), createShake(30)]
      hold = { x: event.clientX, y: event.clientY, moved: false, vx: 0, vy: 0, at: event.timeStamp }
    }
    const drag = (event: PointerEvent): void => {
      if (!hold) return
      if (!hold.moved && Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < 6) return
      const ms = Math.max(1, event.timeStamp - hold.at)
      const pull = (before: number, now: number, then: number): number => before * 0.6 + (((now - then) * 1000) / ms) * 0.4
      hold = { x: event.clientX, y: event.clientY, moved: true, vx: pull(hold.vx, event.clientX, hold.x), vy: pull(hold.vy, event.clientY, hold.y), at: event.timeStamp }
      me.x = event.clientX - origin().left
      me.y = event.clientY - origin().top + HALF
      me.wide = 1
      me.pose = 0
      me.floating = 0
      halt()
      attend()
      const [sideways, upright] = [rattleX(event.clientX, event.timeStamp), rattleY(event.clientY, event.timeStamp)]
      if (sideways || upright) daze()
    }
    const drop = (event: PointerEvent): void => {
      if (hold?.moved) {
        const resting = event.timeStamp - hold.at > 80
        const now = performance.now()
        if (!resting && Math.hypot(hold.vx, hold.vy) > 450) throws = [...throws.filter((at) => now - at < 12000), now]
        Object.assign(me, { air: true, thrown: true, vx: resting ? 0 : clamp(hold.vx, -1600, 1600), vy: resting ? 0 : clamp(hold.vy, -1600, 1600) })
        // Outlives the click that follows a drag, so that letting go is not also a poke.
        window.setTimeout(() => { hold = null })
      } else hold = null
    }
    const pick = (event: PointerEvent): void => {
      const item = items.find(({ el: node, leaving }) => !leaving && event.target instanceof Node && node.contains(event.target))
      if (!item) return
      event.preventDefault()
      item.el.setPointerCapture(event.pointerId)
      attend()
      Object.assign(item, { held: true, air: false, vx: 0, vy: 0, squashSpeed: item.squashSpeed + 5 })
      grip = { item, dx: item.x - event.clientX, dy: item.y - event.clientY, vx: 0, vy: 0, at: event.timeStamp }
      if (me.next !== Infinity || me.trip) me.next = 0
    }
    const carry = (event: PointerEvent): void => {
      if (!grip) return
      const { item, dx, dy } = grip
      const ms = Math.max(1, event.timeStamp - grip.at)
      const [x, y] = [event.clientX + dx, event.clientY + dy]
      Object.assign(grip, {
        vx: grip.vx * 0.6 + ((x - item.x) * 1000 / ms) * 0.4,
        vy: grip.vy * 0.6 + ((y - item.y) * 1000 / ms) * 0.4,
        at: event.timeStamp,
      })
      Object.assign(item, { x, y })
    }
    const toss = (event: PointerEvent): void => {
      if (!grip) return
      const { item, vx, vy, at } = grip
      const resting = event.timeStamp - at > 80
      letGo()
      Object.assign(item, { air: true, ready: performance.now() + 60, vx: resting ? 0 : clamp(vx, -1500, 1500), vy: resting ? 0 : clamp(vy, -1500, 1500) })
      if (me.next !== Infinity) me.next = 0
    }
    const poke = (event: MouseEvent): void => {
      if (hold?.moved) return
      attend()
      surprise()
      if (still) {
        settle()
        return
      }
      noise('poke')
      if (me.air || me.mood === 'dizzy') return
      const from = event.detail ? me.x - (event.clientX - origin().left) : rand(-1, 1)
      timers.forEach(clearTimeout)
      timers = []
      halt()
      me.hungry = false
      me.wide = 1.3
      me.ripple = 1.4
      me.stretchSpeed = -14
      me.next = Infinity
      const ledge = me.ledge
      later(190, () => jump(ledge === 0 ? clamp(me.x + Math.sign(from) * rand(60, 160), ...limits()) : me.x, ledge, 130))
    }

    if (still) {
      wake.current = settle
      settle()
      const watch = new ResizeObserver(settle)
      watch.observe(area)
      el.addEventListener('click', poke)
      return () => {
        watch.disconnect()
        el.removeEventListener('click', poke)
      }
    }

    me.x = gap() > limits()[0] ? gap() : limits()[1]
    me.y = -origin().top - SIZE
    // Drop whatever it was doing and go to the project.
    wake.current = () => {
      timers.forEach(clearTimeout)
      timers = []
      halt()
      Object.assign(me, { pose: 0, hungry: false })
      if (me.mood !== 'dizzy') me.next = 0
    }
    window.addEventListener('pointermove', stir)
    window.addEventListener('pointerdown', stir)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', drag)
    el.addEventListener('pointerup', drop)
    el.addEventListener('pointercancel', drop)
    el.addEventListener('click', poke)
    shelf.addEventListener('pointerdown', pick)
    shelf.addEventListener('pointermove', carry)
    shelf.addEventListener('pointerup', toss)
    shelf.addEventListener('pointercancel', toss)
    const stopTaps = onDoubleTap((x, y) => {
      if (y - origin().top < ledgeY(rows().length - 1)) spawn(x - origin().left, y - origin().top)
    })
    const stopPhone = onPhoneShake(() => spawn(rand(...limits()), ledgeY(0) - 170))
    frame = requestAnimationFrame((now) => {
      last = now
      tick(now)
    })
    return () => {
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      stopPhone()
      stopTaps()
      shelf.removeEventListener('pointerdown', pick)
      shelf.removeEventListener('pointermove', carry)
      shelf.removeEventListener('pointerup', toss)
      shelf.removeEventListener('pointercancel', toss)
      shelf.replaceChildren()
      window.removeEventListener('pointermove', stir)
      window.removeEventListener('pointerdown', stir)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', drag)
      el.removeEventListener('pointerup', drop)
      el.removeEventListener('pointercancel', drop)
      el.removeEventListener('click', poke)
    }
  }, [stage, leftEye, rightEye, leftLid, rightLid, leftSpiral, rightSpiral])

  return (
    <>
      <div ref={layer} className="pointer-events-none absolute left-0 top-0 z-10" aria-hidden="true" />
      <button ref={button} type="button" aria-label="Poke the slime" className="absolute left-0 top-0 z-10 size-[104px] origin-bottom touch-none select-none rounded-full">
        <svg viewBox="0 0 100 100" className="pointer-events-none size-full overflow-visible" aria-hidden="true">
          <path ref={body} className="fill-slime" />
          {eyes.map((eye, i) => <ellipse key={i} ref={eye} className="fill-ink" />)}
          {lids.map((lid, i) => <path key={i} ref={lid} className="fill-slime" />)}
          {spirals.map((curl, i) => <path key={i} ref={curl} d={`M${spiral}`} transform="scale(0)" className="fill-none stroke-ink" strokeWidth="1.7" strokeLinecap="round" />)}
          <ellipse ref={mouth} className="fill-ink" />
          <g ref={stars} fill="#f5c542">
            {Array.from({ length: STARS }, (_, i) => <path key={i} d={`M${star}Z`} transform="scale(0)" />)}
          </g>
        </svg>
      </button>
      <span ref={said} className="sr-only" aria-live="polite" />
    </>
  )
}
