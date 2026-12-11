import { motion } from 'motion/react'
import WaxSeal from './WaxSeal'

/**
 * Enveloppe rose en CSS. Quand `open` passe à true :
 * 1. le rabat pivote vers le haut (rotateX),
 * 2. la lettre glisse hors de l'enveloppe.
 * `children` = contenu de la lettre.
 */
export default function Envelope({ open = false, initial = 'S', children, className = '' }) {
  return (
    <div className={`relative aspect-[10/7] w-full [perspective:1000px] ${className}`}>
      {/* Dos de l'enveloppe */}
      <div className="absolute inset-0 rounded-md bg-envelope-dark shadow-[0_24px_40px_rgb(60_10_20/0.35)]" />

      {/* Lettre */}
      <motion.div
        initial={false}
        animate={{ y: open ? '-58%' : '0%' }}
        transition={{ delay: open ? 0.55 : 0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="bg-paper-texture absolute inset-x-[6%] top-[6%] bottom-[8%] z-[1] rounded-sm p-[6%] text-center shadow-md"
      >
        {children}
      </motion.div>

      {/* Poche avant (devant la lettre) */}
      <div
        className="absolute inset-0 z-[2] rounded-md bg-envelope"
        style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
      >
        <p className="absolute right-[8%] bottom-[10%] -rotate-6 font-script text-[clamp(14px,4vw,22px)] leading-tight text-burgundy/70">
          Secret
          <br />
          &nbsp;&nbsp;Santa Society
        </p>
      </div>

      {/* Rabat */}
      <motion.div
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 3 }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], zIndex: { delay: open ? 0.3 : 0.3 } }}
        className="absolute inset-x-0 top-0 h-[62%] origin-top"
      >
        <div
          className="size-full bg-envelope [filter:brightness(1.04)]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        <motion.div
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
        >
          <WaxSeal letter={initial} size={56} />
        </motion.div>
      </motion.div>
    </div>
  )
}
