import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CosmicBackground from './effects/CosmicBackground'
import IntroSection from './sections/IntroSection'
import SecondSection from './sections/SecondSection'
import ApologySection from './sections/ApologySection'
import FinalSection from './sections/FinalSection'
import SuccessSection from './sections/SuccessSection'

const STEP = {
  INTRO: 'intro',
  SECOND: 'second',
  APOLOGY: 'apology',
  FINAL: 'final',
  SUCCESS: 'success',
}

const sectionMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.6, ease: [0.4, 0, 1, 1] } },
}

export default function App() {
  const [step, setStep] = useState(STEP.INTRO)
  const [calm, setCalm] = useState(false)
  const [radiant, setRadiant] = useState(false)
  const [burst, setBurst] = useState(0)
  const [glow, setGlow] = useState(false)
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // The scripted "held breath" moment between the apology and the question:
  // dim + slow the sky, send one meteor across it, let a glow bloom and fade,
  // then settle back to calm before the question appears.
  const runTransitionToFinal = useCallback(() => {
    clearTimers()
    setCalm(true)

    timers.current.push(
      setTimeout(() => setBurst((b) => b + 1), 350),
      setTimeout(() => setGlow(true), 1500),
      setTimeout(() => setGlow(false), 2500),
      setTimeout(() => {
        setCalm(false)
        setStep(STEP.FINAL)
      }, 2700)
    )
  }, [])

  // The quiet payoff when "Ha" is pressed: brighter stars, a couple of soft
  // meteors, a gentle glow — then the closing screen.
  const runAcceptance = useCallback(() => {
    clearTimers()
    setRadiant(true)
    setGlow(true)

    timers.current.push(
      setTimeout(() => setBurst((b) => b + 1), 150),
      setTimeout(() => setBurst((b) => b + 1), 560),
      setTimeout(() => setGlow(false), 1500),
      setTimeout(() => setStep(STEP.SUCCESS), 1700)
    )
  }, [])

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-void text-ink">
      {/* ambient nebula wash, sits beneath the star canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(36,26,61,0.55), transparent 60%),' +
            'radial-gradient(ellipse 70% 50% at 85% 110%, rgba(22,18,51,0.55), transparent 60%),' +
            'linear-gradient(180deg, #05050b 0%, #07060f 55%, #050509 100%)',
        }}
      />

      <div className="fixed inset-0">
        <CosmicBackground calm={calm} burst={burst} radiant={radiant} />
      </div>

      {/* darkening overlay for the hushed transition beat */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-black"
        initial={false}
        animate={{ opacity: calm ? 0.32 : 0 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />

      {/* soft expanding glow for the transition + acceptance beats */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(155,140,249,0.16) 0%, rgba(111,179,242,0.06) 45%, transparent 70%)',
        }}
        initial={false}
        animate={{ opacity: glow ? 1 : 0, scale: glow ? 1 : 0.85 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />

      {/* faint corner vignette for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{ boxShadow: 'inset 0 0 180px 40px rgba(0,0,0,0.55)' }}
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {step === STEP.INTRO && (
            <motion.div key="intro" {...sectionMotion}>
              <IntroSection onNext={() => setStep(STEP.SECOND)} />
            </motion.div>
          )}

          {step === STEP.SECOND && (
            <motion.div key="second" {...sectionMotion}>
              <SecondSection onNext={() => setStep(STEP.APOLOGY)} />
            </motion.div>
          )}

          {step === STEP.APOLOGY && (
            <motion.div key="apology" {...sectionMotion}>
              <ApologySection onNext={runTransitionToFinal} />
            </motion.div>
          )}

          {step === STEP.FINAL && (
            <motion.div key="final" {...sectionMotion}>
              <FinalSection onAccept={runAcceptance} />
            </motion.div>
          )}

          {step === STEP.SUCCESS && (
            <motion.div key="success" {...sectionMotion}>
              <SuccessSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
