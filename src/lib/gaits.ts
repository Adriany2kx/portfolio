import type { Shape } from './shapes'

/** How a shape gets about. */
export interface Gait {
  move: 'hop' | 'roll' | 'slide' | 'float' | 'blast'
  /** Pixels a second, for anything that doesn't hop */
  speed: number
  /** Multiplies the height of a hop */
  spring: number
  /** Multiplies how hard it lands */
  weight: number
  /** Side to side sway, for things that belong on water */
  sway: number
}

const usual: Gait = { move: 'hop', speed: 0, spring: 1, weight: 1, sway: 0 }

const roll = (speed: number): Partial<Gait> => ({ move: 'roll', speed })
const slide = (speed: number, sway = 0): Partial<Gait> => ({ move: 'slide', speed, sway })
const float = (speed: number): Partial<Gait> => ({ move: 'float', speed, weight: 0.4 })
const heavy: Partial<Gait> = { spring: 0.45, weight: 1.7 }

const gaits: Partial<Record<Shape, Partial<Gait>>> = {
  ball: roll(430), cookie: roll(300), gear: roll(220), sun: roll(240), flower: roll(200),
  ghost: float(170), cloud: float(110), balloon: float(110), butterfly: float(240), 'flying saucer': float(520), moon: float(100), planet: float(140), kite: float(210), plane: float(480),
  car: slide(480), bus: slide(280), train: slide(360), penguin: slide(400), snail: slide(38), turtle: slide(60),
  'sailing boat': slide(150, 0.16), duck: slide(140, 0.13), whale: slide(110, 0.1),
  rocket: { move: 'blast' },
  rabbit: { spring: 2.3 }, bug: { spring: 1.6 }, leaf: { weight: 0.3 },
  crate: heavy, castle: heavy, house: heavy, igloo: heavy, mountain: heavy, dinosaur: heavy, 'treasure chest': heavy, lighthouse: heavy, bell: heavy, padlock: heavy, television: heavy, robot: heavy, snowman: heavy,
}

export const gait = (shape: Shape): Gait => ({ ...usual, ...gaits[shape] })
