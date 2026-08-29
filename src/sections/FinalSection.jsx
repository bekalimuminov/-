import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import GlassButton from '../components/GlassButton'
import RunawayButton from '../components/RunawayButton'

export default function FinalSection({ onAccept }) {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center">
      <RevealText
        lines="Kechirdingizmi? 😅"
        className="max-w-xl"
        lineClassName="text-balance font-display text-[34px] font-bold leading-tight text-ink sm:text-[44px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-14 flex flex-wrap items-center justify-center gap-4"
      >
        <GlassButton onClick={onAccept} tone="violet" size="lg">
          Ha&nbsp;🤍
        </GlassButton>

        <RunawayButton label="Hali yo'q 😅" />
      </motion.div>
    </div>
  )
}
