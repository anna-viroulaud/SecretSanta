import { motion } from 'motion/react'
import WaxSeal from './WaxSeal'

export default function Envelope({ open, initial, children }) {
  return (
    <div className="relative h-56 w-full">
      <div className="absolute inset-0 rounded-md bg-pink-dark shadow-xl" />

      <motion.div
        initial={false}
        animate={{ y: open ? -130 : 0 }}
        transition={{ delay: open ? 0.5 : 0, duration: 0.8 }}
        className="absolute top-4 right-5 bottom-5 left-5 z-10 bg-cream p-4 text-center"
      >
        {children}
      </motion.div>

      <div
        className="absolute inset-0 z-20 rounded-md bg-pink"
        style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
      >
        <p className="absolute right-6 bottom-5 font-script text-burgundy">Secret Santa Society</p>
      </div>

      <motion.div
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 30 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 h-32 w-full origin-top"
      >
        <div className="h-full bg-pink-dark" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
        {!open && (
          <div className="absolute top-26 flex w-full justify-center">
            <WaxSeal letter={initial} />
          </div>
        )}
      </motion.div>
    </div>
  )
}
