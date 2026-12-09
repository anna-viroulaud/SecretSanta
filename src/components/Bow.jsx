import { motion } from 'motion/react'

/**
 * Grand nœud rose dessiné en SVG. Chaque partie (boucles, rubans, nœud
 * central) est animée séparément pour une entrée « qui se noue ».
 */
export default function Bow({ className = '', color = 'var(--color-bow)', delay = 0 }) {
  const part = (d, i, origin) => (
    <motion.path
      d={d}
      fill={color}
      style={{ transformOrigin: origin }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: delay + i * 0.12, type: 'spring', stiffness: 120, damping: 12 }}
    />
  )

  return (
    <motion.svg
      viewBox="0 0 400 420"
      className={className}
      aria-hidden
      animate={{ rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Rubans qui tombent */}
      {part('M182 150 C150 220 110 300 70 400 L120 380 L150 410 C170 320 190 230 200 160Z', 0, '190px 150px')}
      {part('M218 150 C250 220 290 300 330 400 L280 380 L250 410 C230 320 210 230 200 160Z', 1, '210px 150px')}
      {/* Boucles */}
      {part('M190 120 C140 40 40 20 20 70 C0 130 60 190 190 160Z', 2, '190px 140px')}
      {part('M210 120 C260 40 360 20 380 70 C400 130 340 190 210 160Z', 3, '210px 140px')}
      {/* Nœud central */}
      {part('M172 112 C185 100 215 100 228 112 C238 130 236 158 226 172 C210 180 190 180 174 172 C164 158 162 130 172 112Z', 4, '200px 140px')}
    </motion.svg>
  )
}
