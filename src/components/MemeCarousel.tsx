import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Classic 2010s memes and gifs
const MEMES = [
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExcW9hMWN6OXF6MHd5MzZjdWs2NnB5cWpvMzN5OWp6Z3VvcjVmcnN4bCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YQk8nXloVftzW/giphy.gif', caption: 'Nyan Cat' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWNnOXJtNHRxZnJvaWF4cGh4Y2RhNjZjMTY2OXB6YXZmcWtsMXZkZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/11ISwbgCxEzMyY/giphy.gif', caption: 'Keyboard Cat' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGg0MjF0Y2RrcHF0eXJnMzVqaGRhaGg2d2ppam16MnBhd2E4Y2F6ZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BoBOKNtlR8rTi/giphy.gif', caption: 'Deal With It' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHN6OHI5OXQwcnRqbjZ3N2Q0MnR5cWlkbGw2M2t1NWh0aHZnODNrNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/G6sJqVpD1U4jC/giphy.gif', caption: 'Trollface' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDN5ZnZ1YWRyNXpqemR3cWZzYXo2a3NtbTlvM3NnNnBxbTBxMTQ0eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qs6ev2pm8g9dS/giphy.gif', caption: 'Dancing Baby' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzZ3djJ6cGFvN3BuMDF5cjV4cGpubWdyamwyMjhiM3h4bWUyaWp2ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/JIX9t2j0ZTN9S/giphy.gif', caption: 'Cat Typing' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmgzZ2RudjE4a3V5NzlmbWhsMGNiOTR4ZTI4cjVvaGpiYnRxaXBnYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Vuw9m5wXviFIQ/giphy.gif', caption: 'Success Kid' },
  { url: 'https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmtmcnZvOWs1OGNhcWxsMWQ5ZXZhOXhlN2RsZHJhZGl2eDV2ZXlvZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NEvPzZ8bd1V4Y/giphy.gif', caption: 'Doge' },
]

interface MemeCarouselProps {
  onClose: () => void
}

export function MemeCarousel({ onClose }: MemeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const handleLoad = useCallback(() => setLoaded(true), [])

  // Auto-advance every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLoaded(false)
      setCurrentIndex((i) => (i + 1) % MEMES.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Close on escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center cursor-pointer"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
              )}
              <img
                src={MEMES[currentIndex].url}
                alt={MEMES[currentIndex].caption}
                className={`max-w-md max-h-80 mx-auto rounded transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={handleLoad}
              />
            </div>
            <p className="text-white mt-4 text-lg font-medium">
              {MEMES[currentIndex].caption}
            </p>
          </motion.div>
        </AnimatePresence>

        <p className="text-white/50 mt-8 text-sm">
          Click anywhere or press ESC to close
        </p>
      </div>
    </motion.div>
  )
}
