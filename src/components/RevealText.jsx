import { motion } from 'framer-motion'

const lineVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

/**
 * Renders one or more lines with a slow blur-to-sharp, fade + rise reveal.
 * `lines` is an array of strings; each one is staggered by `stagger` seconds.
 */
export default function RevealText({ lines, stagger = 0.55, startDelay = 0, className = '', lineClassName = '' }) {
  const items = Array.isArray(lines) ? lines : [lines]
  return (
    <div className={className}>
      {items.map((line, i) => (
        <motion.p
          key={i}
          custom={startDelay + i * stagger}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
          className={lineClassName}
        >
          {line}
        </motion.p>
      ))}
    </div>
  )
}
