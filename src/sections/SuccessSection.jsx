import { motion } from 'framer-motion'

export default function SuccessSection() {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-[32px] font-semibold text-ink sm:text-[40px]"
      >
        Rahmat :)
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="mt-3 text-lg text-ink-soft"
      >
        🤍
      </motion.p>
    </div>
  )
}
