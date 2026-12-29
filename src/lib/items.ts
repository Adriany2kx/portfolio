import { things, type Thing } from './things'

export type ItemKind = Extract<Thing, 'apple' | 'banana' | 'carrot' | 'cheese' | 'cupcake' | 'cookie' | 'pizza' | 'strawberry' | 'key' | 'bell' | 'balloon' | 'ball'>

const colours: Record<ItemKind, string> = {
  apple: '#e5484d', banana: '#f5c542', carrot: '#f08a3c', cheese: '#f5c542', cupcake: '#f2a0b5', cookie: '#b9824f', pizza: '#f5a742', strawberry: '#e5484d',
  key: '#111', bell: '#f5c542', balloon: '#f26b5e', ball: '#f26b5e',
}
export const foods: ItemKind[] = ['apple', 'banana', 'carrot', 'cheese', 'cupcake', 'cookie', 'pizza', 'strawberry']
const toys: ItemKind[] = ['key', 'key', 'ball', 'ball', 'balloon', 'bell']

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)]
export const randomKind = (): ItemKind => pick(Math.random() < 0.55 ? foods : toys)
export const randomFood = (): ItemKind => pick(foods)

export const ITEM = 44

export interface Item {
  kind: ItemKind
  el: SVGSVGElement
  x: number
  y: number
  vx: number
  vy: number
  scale: number
  air: boolean
  ledge: number
  uses: number
  held: boolean
  /** Touching the slime counts from this time on */
  ready: number
  squash: number
  squashSpeed: number
  tilt: number
  /** Being eaten, or finished with */
  leaving: boolean
}

export function createItem(kind: ItemKind, x: number, y: number, vx: number, vy: number): Item {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  el.setAttribute('viewBox', '-2 -2 104 104')
  el.setAttribute('class', 'pointer-events-auto absolute left-0 top-0 size-11 origin-bottom touch-none overflow-visible')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', things[kind])
  path.setAttribute('fill', colours[kind])
  el.append(path)
  return { kind, el, x, y, vx, vy, scale: 0, air: true, ledge: 0, uses: 0, held: false, ready: performance.now() + 900, squash: 0, squashSpeed: 0, tilt: 0, leaving: false }
}

/** A few crumbs that fly off and fade. */
export function crumble(layer: HTMLElement, { kind, x, y }: Item): void {
  for (let i = 0; i < 7; i++) {
    const crumb = document.createElement('span')
    crumb.className = 'absolute left-0 top-0 size-1.5 rounded-full'
    crumb.style.background = colours[kind]
    layer.append(crumb)
    const angle = -Math.PI * (0.1 + Math.random() * 0.8)
    const [dx, dy] = [Math.cos(angle) * (30 + Math.random() * 34), Math.sin(angle) * (20 + Math.random() * 30)]
    crumb.animate([
      { transform: `translate(${x}px, ${y - 30}px)` },
      { transform: `translate(${x + dx * 0.7}px, ${y - 30 + dy}px)`, easing: 'ease-in' },
      { transform: `translate(${x + dx}px, ${y + 4}px) scale(0.3)` },
    ], { duration: 420 + Math.random() * 200, easing: 'ease-out' }).onfinish = () => crumb.remove()
  }
}
