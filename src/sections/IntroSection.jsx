import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import GlassButton from '../components/GlassButton'

export default function IntroSection({ onNext }) {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center">
      <RevealText
        lines="O'sha kuni xato qilganimni tushundim..."
        className="max-w-xl"
        lineClassName="text-balance font-display text-[26px] font-medium leading-snug text-ink sm:text-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-14"
      >
        <GlassButton onClick={onNext} tone="violet" size="md">
          Davom etish&nbsp;→
        </GlassButton>
      </motion.div>
    </div>
  )
}
