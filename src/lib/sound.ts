// Every sound is synthesised, so there are no audio files to load.
const KEY = 'sound'
const VOLUME = 0.32

let context: AudioContext | null = null
let master: GainNode | null = null
let enabled = localStorage.getItem(KEY) !== 'off'

export const isSoundOn = (): boolean => enabled

export function setSound(on: boolean): void {
  enabled = on
  localStorage.setItem(KEY, on ? 'on' : 'off')
  if (master && context) master.gain.setTargetAtTime(on ? VOLUME : 0, context.currentTime, 0.01)
}

export interface Output {
  ctx: BaseAudioContext
  out: AudioNode
}

interface Note {
  from: number
  to?: number
  length: number
  delay?: number
  volume: number
}

function envelope({ ctx, out }: Output, { length, delay = 0, volume }: Note): { gain: GainNode; start: number } {
  const start = ctx.currentTime + delay
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), start + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  gain.connect(out)
  return { gain, start }
}

function tone(output: Output, note: Note, type: OscillatorType = 'sine'): void {
  const { gain, start } = envelope(output, note)
  const osc = output.ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(note.from, start)
  osc.frequency.exponentialRampToValueAtTime(note.to ?? note.from, start + note.length)
  osc.connect(gain)
  osc.start(start)
  osc.stop(start + note.length)
}

function wet(output: Output, note: Note): void {
  const { ctx } = output
  const { gain, start } = envelope(output, note)
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * note.length), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  source.buffer = buffer
  filter.type = 'bandpass'
  filter.Q.value = 3
  filter.frequency.setValueAtTime(note.from, start)
  filter.frequency.exponentialRampToValueAtTime(note.to ?? note.from, start + note.length)
  source.connect(filter).connect(gain)
  source.start(start)
}

/** Each takes a strength from 0 to 1. */
export const sounds = {
  /** Jelly landing: a soft thud, a wet squelch, then a little rebound */
  bounce: (o: Output, power: number): void => {
    const pitch = 210 - power * 70 + Math.random() * 30
    tone(o, { from: pitch, to: pitch * 0.42, length: 0.1 + power * 0.07, volume: 0.25 + power * 0.6 })
    wet(o, { from: 900, to: 320, length: 0.09 + power * 0.06, volume: 0.15 + power * 0.7 })
    tone(o, { from: pitch * 1.1, to: pitch * 2.1, length: 0.09, delay: 0.07, volume: 0.08 + power * 0.22 })
  },
  poke: (o: Output): void => {
    wet(o, { from: 500, to: 1700, length: 0.16, volume: 0.9 })
    tone(o, { from: 180, to: 620, length: 0.14, volume: 0.45 })
  },
  pop: (o: Output): void => tone(o, { from: 340, to: 980, length: 0.09, volume: 0.45 }),
  gulp: (o: Output): void => {
    for (const delay of [0, 0.13]) wet(o, { from: 1500, to: 500, length: 0.08, delay, volume: 0.8 })
    tone(o, { from: 330, to: 120, length: 0.16, delay: 0.28, volume: 0.6 })
  },
  chime: (o: Output): void => [784, 988, 1319].forEach((from, i) => tone(o, { from, length: 0.4, delay: i * 0.08, volume: 0.2 }, 'triangle')),
  ding: (o: Output): void => {
    tone(o, { from: 1568, length: 0.7, volume: 0.22 }, 'triangle')
    tone(o, { from: 2637, length: 0.4, volume: 0.08 })
  },
  grumble: (o: Output): void => {
    for (const delay of [0, 0.12, 0.24]) tone(o, { from: 120, to: 84, length: 0.13, delay, volume: 0.5 }, 'triangle')
  },
  /** A wobbling slide whistle, then little birds */
  dizzy: (o: Output): void => {
    ;[520, 440, 490, 400, 440, 340].forEach((from, i) => tone(o, { from, to: from * 0.8, length: 0.16, delay: i * 0.13, volume: 0.22 }))
    ;[0.9, 1.05, 1.5, 1.65, 2.3, 2.45].forEach((delay, i) => tone(o, { from: i % 2 ? 2100 : 1800, to: i % 2 ? 2900 : 2500, length: 0.09, delay, volume: 0.1 }))
  },
}

// Browsers only allow audio after a click, tap or key press.
export function play(sound: keyof typeof sounds, power = 1): void {
  if (!enabled || document.hidden || !navigator.userActivation?.hasBeenActive) return
  if (!context || !master) {
    context = new AudioContext()
    master = context.createGain()
    master.gain.value = VOLUME
    master.connect(context.createDynamicsCompressor()).connect(context.destination)
  }
  if (context.state === 'suspended') void context.resume()
  sounds[sound]({ ctx: context, out: master }, power)
}
