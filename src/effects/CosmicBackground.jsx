import { useEffect, useRef } from 'react'

/**
 * Full-viewport canvas star field.
 *
 * - `calm`   : true during the hushed moment before the final question —
 *              stars twinkle slower and fewer meteors spawn.
 * - `burst`  : increment this number to guarantee exactly one meteor fires
 *              immediately (used for the scripted transition moment).
 * - `radiant`: true after "Ha" is pressed — stars glow brighter and a
 *              handful of soft particles bloom, without turning into fireworks.
 */
export default function CosmicBackground({ calm = false, burst = 0, radiant = false, className = '' }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ stars: [], meteors: [], particles: [], lastSpawn: 0, raf: 0 })
  const flagsRef = useRef({ calm, radiant })
  const lastBurstRef = useRef(burst)

  const reducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    flagsRef.current = { calm, radiant }
  }, [calm, radiant])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const rand = (min, max) => min + Math.random() * (max - min)

    function buildField() {
      const area = width * height
      const density = Math.min(window.innerWidth < 640 ? 0.00012 : 0.00016, 0.0002)
      const count = Math.max(70, Math.min(180, Math.floor(area * density)))

      const stars = []
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: rand(0.5, 1.7),
          baseOpacity: rand(0.25, 0.9),
          phase: rand(0, Math.PI * 2),
          twinkleSpeed: rand(0.4, 1.1),
        })
      }

      const particles = []
      const pCount = Math.max(10, Math.min(28, Math.floor(count * 0.14)))
      for (let i = 0; i < pCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: rand(0.8, 2.2),
          opacity: rand(0.08, 0.22),
          vx: rand(-0.008, 0.008),
          vy: rand(-0.014, -0.003),
        })
      }

      stateRef.current.stars = stars
      stateRef.current.particles = particles
    }

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildField()
    }

    function spawnMeteor(forced = false) {
      const fromLeft = Math.random() > 0.5
      const startX = fromLeft ? rand(-40, width * 0.35) : rand(width * 0.55, width + 40)
      const startY = rand(-40, height * 0.25)
      const angle = rand(0.55, 0.95) * (fromLeft ? 1 : -1) + (fromLeft ? 0 : Math.PI)
      const speed = rand(680, 900)
      const dirX = Math.cos(fromLeft ? rand(0.5, 0.9) : Math.PI - rand(0.5, 0.9))
      const dirY = Math.sin(rand(0.5, 0.9))

      stateRef.current.meteors.push({
        x: startX,
        y: startY,
        vx: (fromLeft ? 1 : -1) * dirX * speed,
        vy: dirY * speed,
        len: rand(90, 150),
        life: 0,
        maxLife: rand(0.9, 1.3),
        opacity: 0,
        forced,
      })
    }

    let last = performance.now()
    function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const { calm: isCalm, radiant: isRadiant } = flagsRef.current

      ctx.clearRect(0, 0, width, height)

      // stars
      const speedMul = isCalm ? 0.45 : 1
      const brightnessBoost = isRadiant ? 0.28 : 0
      for (const s of stateRef.current.stars) {
        s.phase += dt * s.twinkleSpeed * speedMul
        const twinkle = 0.5 + 0.5 * Math.sin(s.phase)
        const o = Math.min(1, s.baseOpacity * (0.5 + 0.5 * twinkle) + brightnessBoost)
        ctx.beginPath()
        ctx.fillStyle = `rgba(244, 242, 251, ${o.toFixed(3)})`
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // drifting particles
      for (const p of stateRef.current.particles) {
        p.x += p.vx * dt * 60
        p.y += p.vy * dt * 60
        if (p.y < -10) p.y = height + 10
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        const o = isRadiant ? Math.min(0.5, p.opacity + 0.18) : p.opacity
        ctx.beginPath()
        ctx.fillStyle = `rgba(201, 189, 251, ${o.toFixed(3)})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // meteor spawn timing
      if (!reducedMotion.current) {
        stateRef.current.lastSpawn += dt
        const spawnEvery = isCalm ? 999 : rand(5.5, 10)
        if (stateRef.current.lastSpawn > spawnEvery) {
          stateRef.current.lastSpawn = 0
          if (Math.random() > 0.25) spawnMeteor(false)
        }
      }

      // meteors
      const meteors = stateRef.current.meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]
        m.life += dt
        m.x += m.vx * dt
        m.y += m.vy * dt
        const t = m.life / m.maxLife
        m.opacity = t < 0.15 ? t / 0.15 : t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.3) : 1

        const norm = Math.hypot(m.vx, m.vy) || 1
        const tx = m.x - (m.vx / norm) * m.len
        const ty = m.y - (m.vy / norm) * m.len

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty)
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * m.opacity).toFixed(3)})`)
        grad.addColorStop(0.4, `rgba(201, 189, 251, ${(0.5 * m.opacity).toFixed(3)})`)
        grad.addColorStop(1, 'rgba(155, 140, 249, 0)')

        ctx.strokeStyle = grad
        ctx.lineWidth = m.forced ? 2.2 : 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()

        ctx.beginPath()
        ctx.fillStyle = `rgba(255, 255, 255, ${m.opacity.toFixed(3)})`
        ctx.arc(m.x, m.y, m.forced ? 2 : 1.4, 0, Math.PI * 2)
        ctx.fill()

        if (m.life > m.maxLife || m.x < -200 || m.x > width + 200 || m.y > height + 200) {
          meteors.splice(i, 1)
        }
      }

      stateRef.current.raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    stateRef.current.raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(stateRef.current.raf)
    }
  }, [])

  // forced meteor for the scripted transition beat
  useEffect(() => {
    if (burst !== lastBurstRef.current) {
      lastBurstRef.current = burst
      const st = stateRef.current
      st.meteors.push({
        x: window.innerWidth * 0.12,
        y: window.innerHeight * 0.14,
        vx: 780,
        vy: 340,
        len: 170,
        life: 0,
        maxLife: 1.4,
        opacity: 0,
        forced: true,
      })
    }
  }, [burst])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
