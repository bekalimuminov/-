import { motion } from 'framer-motion'

/**
 * Shared glass-panel button used across the experience.
 * `tone` lightly shifts the glow/border color without changing the shape language.
 */
export default function GlassButton({
  children,
  onClick,
  tone = 'violet',
  size = 'md',
  className = '',
  ...props
}) {
  const toneStyles = {
    violet: 'border-white/15 hover:border-accent-violet/50 hover:shadow-glow',
    blue: 'border-white/15 hover:border-accent-blue/50 hover:shadow-glow-lg',
    quiet: 'border-white/10 hover:border-white/25',
  }[tone]

  const sizeStyles = {
    md: 'px-7 py-3 text-[15px]',
    lg: 'px-9 py-4 text-base',
  }[size]

  return (
    <motion.button
      whileHover={{ scale: 1.035, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      onClick={onClick}
      className={[
        'relative rounded-full font-display font-medium text-ink',
        'bg-white/[0.05] backdrop-blur-md border',
        'transition-colors duration-300 ease-out',
        'shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]',
        toneStyles,
        sizeStyles,
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </motion.button>
  )
}
