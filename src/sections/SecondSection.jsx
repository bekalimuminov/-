import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import GlassButton from '../components/GlassButton'

const LINE_STAGGER = 1.9
const BUTTON_DELAY = 1.1 + LINE_STAGGER + 1.4

export default function SecondSection({ onNext }) {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center">
      <RevealText
        lines={['Balki biroz qizishib ketgandirman...', "O'zimni oqlashni xohlamayman."]}
        stagger={LINE_STAGGER}
        className="max-w-xl space-y-5"
        lineClassName="text-balance font-display text-[24px] font-medium leading-snug text-ink-soft sm:text-[28px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: BUTTON_DELAY, ease: [0.16, 1, 0.3, 1] }}
        className="mt-14"
      >
        <GlassButton onClick={onNext} tone="violet" size="md">
          Davom etish&nbsp;→
        </GlassButton>
      </motion.div>
    </div>
  )
}
