import { motion } from 'framer-motion'
import { useEffect } from 'react'

interface IntroProps {
  onComplete: () => void
}

export function Intro({ onComplete }: IntroProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-bg flex items-center justify-center cursor-pointer"
      onClick={onComplete}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative w-48 h-48">
        {/* Outer ring - slow rotation */}
        <svg className="absolute inset-0 w-full h-full animate-[spin_8s_linear_infinite]" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-text-faint"
            strokeDasharray="4 2"
          />
        </svg>

        {/* Middle ring - reverse rotation */}
        <svg className="absolute inset-0 w-full h-full animate-[spin_6s_linear_infinite_reverse]" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            className="text-text-muted"
          />
          {/* Rune marks on middle ring */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <line
              key={angle}
              x1="50" y1="12"
              x2="50" y2="16"
              stroke="currentColor"
              strokeWidth="1"
              className="text-text-muted"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
        </svg>

        {/* Inner ring - faster rotation */}
        <svg className="absolute inset-0 w-full h-full animate-[spin_4s_linear_infinite]" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-text-faint"
            strokeDasharray="2 4"
          />
        </svg>

        {/* Hexagram - static with pulse */}
        <svg className="absolute inset-0 w-full h-full animate-pulse" viewBox="0 0 100 100">
          {/* Triangle up */}
          <polygon
            points="50,22 72,62 28,62"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            className="text-text"
          />
          {/* Triangle down */}
          <polygon
            points="50,78 72,38 28,38"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            className="text-text"
          />
        </svg>

        {/* Center dot */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="3" fill="currentColor" className="text-text" />
        </svg>

        {/* Corner glyphs - tiny triangles */}
        <svg className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite]" viewBox="0 0 100 100">
          {[0, 90, 180, 270].map((angle) => (
            <polygon
              key={angle}
              points="50,4 52,8 48,8"
              fill="currentColor"
              className="text-text-faint"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
        </svg>

        {/* Glow layer */}
        <div className="absolute inset-0 rounded-full bg-text/5 blur-xl animate-pulse" />
      </div>

      {/* Skip hint */}
      <span className="absolute bottom-8 text-xs text-text-faint">
        click to skip
      </span>
    </motion.div>
  )
}
