import { motion } from 'motion/react'
import WaxSeal from './ui/WaxSeal'

const CARDS = [
  { rotate: -22, x: '-30%', pattern: 'argyle-sage' },
  { rotate: 0, x: '0%', pattern: 'bg-bow' },
  { rotate: 22, x: '30%', pattern: 'stripes-v' },
]

export default function HeroTag() {
  return (
    <div className="relative mx-auto aspect-10/11 w-full max-w-xs sm:max-w-md" aria-hidden>
      {CARDS.map((card, i) => (
        <motion.div
          key={card.pattern}
          initial={{ opacity: 0, rotate: 0, x: '0%' }}
          animate={{ opacity: 1, rotate: card.rotate, x: card.x }}
          transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 60, damping: 12 }}
          className="absolute bottom-4 left-1/3 w-1/3 origin-bottom bg-paper p-1.5 shadow-xl"
        >
          <div className={`aspect-3/4 ${card.pattern}`} />
        </motion.div>
      ))}

      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 60, damping: 10 }}
        className="absolute inset-x-0 top-0 flex justify-center"
      >
        <motion.div
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '50% 0%' }}
          className="flex w-3/5 flex-col items-center"
        >
          <span className="h-10 w-1 rounded-full bg-wax" />
          <svg viewBox="0 0 60 30" className="-mt-1 w-1/5">
            <path d="M30 15 C18 0 2 4 6 14 C9 22 22 20 30 15Z M30 15 C42 0 58 4 54 14 C51 22 38 20 30 15Z" fill="var(--color-wax)" />
            <circle cx="30" cy="15" r="4" fill="var(--color-wax-dark)" />
          </svg>

          <div
            className="relative -mt-1 w-full bg-paper px-5 pt-12 pb-6 text-burgundy sm:px-7 sm:pt-16 sm:pb-8"
            style={{ clipPath: 'polygon(22% 0, 78% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)' }}
          >
            <span className="absolute top-4 left-1/2 size-6 -translate-x-1/2 rounded-full border-3 border-wax/70 bg-forest" />

            <p className="text-center text-xs font-bold tracking-widest text-sage uppercase">Gift tag · 2026</p>
            <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
              <p className="flex items-baseline gap-2 border-b border-burgundy/30 pb-1">
                <span className="font-display text-xs font-bold uppercase">À&nbsp;:</span>
                <span className="font-script text-3xl sm:text-4xl leading-none text-wax">?</span>
              </p>
              <p className="flex items-baseline gap-2 border-b border-burgundy/30 pb-1">
                <span className="font-display text-xs font-bold uppercase">De&nbsp;:</span>
                <span className="font-hand text-xs leading-loose sm:text-sm sm:leading-loose text-burgundy">Secret Santa</span>
              </p>
            </div>
            <p className="pt-5 text-center font-script text-2xl leading-none sm:text-3xl sm:leading-none">Ne pas ouvrir</p>
            <p className="text-center text-xs font-bold tracking-widest text-burgundy/70 uppercase">avant le 25</p>

            <div className="flex justify-center pt-4">
              <WaxSeal letter="S" size={40} className="rotate-12" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
