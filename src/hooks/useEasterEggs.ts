import { useEffect, useRef, useCallback } from 'react'

// Konami code: ↑↑↓↓←→←→BA
const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
]

export function useKonamiCode(callback: () => void) {
  const indexRef = useRef(0)
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === KONAMI_CODE[indexRef.current]) {
        indexRef.current++
        if (indexRef.current === KONAMI_CODE.length) {
          callbackRef.current()
          indexRef.current = 0
        }
      } else {
        indexRef.current = 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}

// Barrel roll: type "roll" anywhere (simpler trigger)
export function useBarrelRoll() {
  const bufferRef = useRef('')

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-4)

        if (bufferRef.current === 'roll') {
          document.documentElement.style.transition = 'transform 1s ease-in-out'
          document.documentElement.style.transform = 'rotate(360deg)'
          setTimeout(() => {
            document.documentElement.style.transform = ''
          }, 1000)
          bufferRef.current = ''
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}

// Click counter for nav
export function useClickCounter(threshold: number, callback: () => void) {
  const countRef = useRef(0)
  const lastClickRef = useRef(0)
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  const handleClick = useCallback(() => {
    const now = Date.now()
    if (now - lastClickRef.current > 2000) {
      countRef.current = 1
    } else {
      countRef.current++
      if (countRef.current >= threshold) {
        callbackRef.current()
        countRef.current = 0
      }
    }
    lastClickRef.current = now
  }, [threshold])

  return handleClick
}
