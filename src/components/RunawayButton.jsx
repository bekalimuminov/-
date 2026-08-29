import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MARGIN = 28
const MIN_JUMP_DISTANCE = 110
const MAX_ATTEMPTS = 5

function randomPosition(btnW, btnH, avoid) {
  const width = window.innerWidth
  const height = window.innerHeight
  const maxX = Math.max(MARGIN, width - btnW - MARGIN)
  const maxY = Math.max(MARGIN, height - btnH - MARGIN)

  let best = null
  let bestDist = -1
  // A few candidates so the jump reliably reads as "a new direction",
  // without ever risking an infinite loop.
  for (let i = 0; i < 8; i++) {
    const x = MARGIN + Math.random() * (maxX - MARGIN)
    const y = MARGIN + Math.random() * (maxY - MARGIN)
    const dist = avoid ? Math.hypot(x - avoid.x, y - avoid.y) : Infinity
    if (dist > bestDist) {
      bestDist = dist
      best = { x, y }
    }
    if (dist > MIN_JUMP_DISTANCE) break
  }
  return best
}

/**
 * "Hali yo'q" — dodges on hover (desktop) or touch (mobile), then
 * gracefully retires after a handful of attempts so the visitor always
 * arrives at "Ha" eventually. No dead ends, no infinite chase.
 */
export default function RunawayButton({ label, onVanish, className = '' }) {
  const [phase, setPhase] = useState('idle') // idle -> dodging -> vanishing -> gone
  const [pos, setPos] = useState(null)
  const attemptsRef = useRef(0)
  const sizeRef = useRef({ w: 176, h: 52 })
  const btnRef = useRef(null)
  const vanishTimeoutRef = useRef(null)

  useEffect(() => () => clearTimeout(vanishTimeoutRef.current), [])

  const dodge = useCallback(() => {
    if (phase === 'vanishing' || phase === 'gone') return

    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect()
      sizeRef.current = { w: rect.width, h: rect.height }
    }

    attemptsRef.current += 1

    if (attemptsRef.current > MAX_ATTEMPTS) {
      setPhase('vanishing')
      vanishTimeoutRef.current = setTimeout(() => {
        setPhase('gone')
        onVanish?.()
      }, 520)
      return
    }

    const { w, h } = sizeRef.current
    const next = randomPosition(w, h, pos)
    setPhase('dodging')
    setPos(next)
  }, [phase, pos, onVanish])

  const handleTouch = useCallback(
    (e) => {
      // Prevent the touch from also firing a click on the old position.
      e.preventDefault()
      dodge()
    },
    [dodge]
  )

  if (phase === 'gone') return null

  const wrapperStyle =
    phase === 'dodging' ? { position: 'fixed', left: 0, top: 0, zIndex: 40 } : { position: 'relative' }

  return (
    <AnimatePresence>
      <motion.button
        ref={btnRef}
        key="runaway"
        type="button"
        aria-label={label}
        onMouseEnter={dodge}
        onTouchStart={handleTouch}
        onClick={dodge}
        style={wrapperStyle}
        initial={false}
        animate={{
          x: pos?.x ?? 0,
          y: pos?.y ?? 0,
          opacity: phase === 'vanishing' ? 0 : 1,
          scale: phase === 'vanishing' ? 0.75 : 1,
        }}
        transition={
          phase === 'vanishing'
            ? { duration: 0.5, ease: [0.4, 0, 1, 1] }
            : { type: 'spring', stiffness: 260, damping: 20 }
        }
        className={[
          'select-none whitespace-nowrap rounded-full border border-white/15 bg-white/[0.05]',
          'px-7 py-3 text-[15px] font-display font-medium text-ink-soft backdrop-blur-md',
          'shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]',
          className,
        ].join(' ')}
      >
        {label}
      </motion.button>
    </AnimatePresence>
  )
}
