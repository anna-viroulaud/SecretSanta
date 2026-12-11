import { motion } from 'motion/react'
import WaxSeal from './WaxSeal'

export default function Envelope({ open = false, initial = 'S', children }) {
  return (
    <div className="relative aspect-10/7 w-full perspective-distant">
      <div className="absolute inset-0 rounded-md bg-envelope-dark shadow-2xl" />

      <motion.div
        initial={false}
        animate={{ y: open ? '-58%' : '0%' }}
        transition={{ delay: open ? 0.55 : 0, duration: 0.8, ease: 'easeOut' }}
        className="absolute inset-x-5 top-4 bottom-5 z-1 rounded-sm bg-paper p-4 text-center shadow-md"
      >
        {children}
      </motion.div>

      <div
        className="absolute inset-0 z-2 rounded-md bg-envelope"
        style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
      >
        <p className="absolute right-6 bottom-5 -rotate-6 font-script text-base leading-tight text-burgundy/70">
          Secret
          <br />
          &nbsp;&nbsp;Santa Society
        </p>
      </div>

      <motion.div
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 3 }}
        transition={{ duration: 0.6, ease: 'easeInOut', zIndex: { delay: 0.3 } }}
        className="absolute inset-x-0 top-0 h-3/5 origin-top"
      >
        <div
          className="size-full bg-envelope brightness-105"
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
