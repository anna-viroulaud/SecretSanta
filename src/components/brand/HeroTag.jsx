import { motion } from 'motion/react'
import WaxSeal from '../../ui/WaxSeal'

const CARDS = [
  { rotate: -22, x: -45, pattern: 'argyle-light' },
  { rotate: 0, x: 0, pattern: 'bg-pink-light' },
  { rotate: 22, x: 45, pattern: 'stripes-v' },
]

export default function HeroTag() {
  return (
    <div className="relative mx-auto h-104 w-80 lg:scale-125" aria-hidden>
      {CARDS.map((card) => (
        <motion.div
          key={card.pattern}
          initial={{ opacity: 0, rotate: 0, x: 0 }}
          animate={{ opacity: 1, rotate: card.rotate, x: card.x }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="absolute bottom-0 left-26 w-28 origin-bottom bg-cream p-2 shadow-xl"
        >
          <div className={`h-36 ${card.pattern}`} />
        </motion.div>
      ))}

      <motion.div
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-16 flex w-48 origin-top flex-col items-center"
      >
        <div className="h-10 w-1 bg-red" />
        <svg viewBox="0 0 60 30" className="w-12">
          <path d="M30 15 C18 0 2 4 6 14 C9 22 22 20 30 15Z M30 15 C42 0 58 4 54 14 C51 22 38 20 30 15Z" fill="var(--color-red)" />
          <circle cx="30" cy="15" r="4" fill="var(--color-red-dark)" />
        </svg>

        <div
          className="flex w-full flex-col items-center gap-3 bg-cream p-5 text-burgundy"
          style={{ clipPath: 'polygon(22% 0, 78% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)' }}
        >
          <div className="h-6 w-6 rounded-full border-2 border-red bg-green" />
          <p className="text-xs font-bold text-green-light uppercase">Gift tag · 2026</p>
          <p className="w-full border-b border-pink-light font-display text-sm">
            À : <span className="font-script text-2xl text-red">?</span>
          </p>
          <p className="w-full border-b border-pink-light font-display text-sm">
            De : <span className="font-hand text-xs">Secret Santa</span>
          </p>
          <p className="font-script text-2xl">Ne pas ouvrir</p>
          <p className="text-xs font-bold uppercase">avant le 25</p>
          <WaxSeal letter="S" />
        </div>
      </motion.div>
    </div>
  )
}
