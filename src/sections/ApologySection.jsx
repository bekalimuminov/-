import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import GlassButton from '../components/GlassButton'

export default function ApologySection({ onNext }) {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center">
      {/* a quiet aurora wash behind the central line — the page's one signature glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-violet/10 blur-[110px] animate-pulse-slow"
      />

      <RevealText
        lines="Shunchaki, avval bo'lib o'tgan narsalarni unutib, Siz bilan yarashishni xohlayman."
        startDelay={0.1}
        className="relative max-w-2xl"
        lineClassName="text-balance font-display text-[28px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink sm:text-[36px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-16"
      >
        <GlassButton onClick={onNext} tone="blue" size="md">
          Davom etish&nbsp;→
        </GlassButton>
      </motion.div>
    </div>
  )
}
