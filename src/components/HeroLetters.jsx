import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import Envelope from './Envelope'
import WaxSeal from './WaxSeal'

/**
 * Illustration de l'accueil, inspirée des cartes postales vintage :
 * une carte verte à losanges, une carte à rayures bordeaux, et devant
 * une enveloppe rose qui s'ouvre toute seule sur une lettre manuscrite.
 */
export default function HeroLetters() {
  const [open, setOpen] = useState(false)

  // l'enveloppe s'ouvre une fois les cartes posées
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[500px]" aria-hidden>
      {/* Carte verte à losanges */}
      <motion.div
        initial={{ opacity: 0, y: -40, rotate: -30 }}
        animate={{ opacity: 1, y: 0, rotate: -11 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 70, damping: 12 }}
        className="absolute top-[2%] left-[4%] w-[46%] bg-paper p-1.5 shadow-[0_18px_30px_rgb(0_0_0/0.3)]"
      >
        <div className="argyle-sage flex aspect-[3/4] flex-col items-center justify-center">
          <div className="grid aspect-square w-[70%] place-items-center rounded-full bg-paper text-center">
            <div>
              <p className="text-[8px] font-bold tracking-[0.2em] text-forest uppercase">2026</p>
              <p className="font-display text-[clamp(13px,3.6vw,20px)] leading-none font-semibold text-forest uppercase">
                Merry
              </p>
              <p className="font-script text-[clamp(18px,5vw,28px)] leading-none text-wax">Christmas</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Carte à rayures */}
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 25 }}
        animate={{ opacity: 1, x: 0, rotate: 9 }}
        transition={{ delay: 0.55, type: 'spring', stiffness: 70, damping: 12 }}
        className="absolute top-[6%] right-[2%] w-[44%] bg-paper p-1.5 shadow-[0_18px_30px_rgb(0_0_0/0.3)]"
      >
        <div className="stripes-v flex aspect-[3/4] items-center justify-center p-[14%]">
          <div className="flex size-full flex-col items-center justify-center rounded-sm border border-wax/40 bg-paper text-center">
            <p className="text-[8px] font-bold tracking-[0.2em] text-wax uppercase">hello</p>
            <p className="font-display text-[clamp(12px,3.2vw,18px)] leading-tight text-wax">Happy New</p>
            <p className="font-script text-[clamp(22px,6vw,34px)] leading-none text-wax">Year!</p>
          </div>
        </div>
      </motion.div>

      {/* Enveloppe au premier plan */}
      <motion.div
        initial={{ opacity: 0, y: 80, rotate: -12 }}
        animate={{ opacity: 1, y: 0, rotate: -5 }}
        transition={{ delay: 0.85, type: 'spring', stiffness: 70, damping: 13 }}
        className="absolute bottom-[2%] left-1/2 w-[88%] -translate-x-1/2"
      >
        <Envelope open={open} initial="S">
          <div className="flex h-full flex-col items-center justify-center text-burgundy">
            <p className="font-hand text-[clamp(11px,3vw,15px)] leading-[1.9] text-wax">
              Dear Santa,
              <br />
              tu offres à…
            </p>
            <span className="mt-1 h-px w-2/3 bg-burgundy/40" />
            <p className="pt-1 font-script text-[clamp(26px,7vw,38px)] leading-none text-burgundy">?</p>
          </div>
        </Envelope>

        {/* Cachet sur la poche, une fois ouverte */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={open ? { scale: 1, opacity: 1, rotate: -8 } : {}}
          transition={{ delay: 0.9, type: 'spring', stiffness: 220, damping: 12 }}
          className="absolute top-[55%] left-1/2 z-10 -translate-x-1/2"
        >
          <WaxSeal letter="S" size={50} />
        </motion.div>

        {/* Timbre */}
        <motion.div
          initial={{ opacity: 0, scale: 1.6 }}
          animate={{ opacity: 1, scale: 1, rotate: 8 }}
          transition={{ delay: 1.3, type: 'spring', stiffness: 200, damping: 14 }}
          className="stamp-edge absolute top-[30%] -right-[4%] z-10 w-[20%]"
        >
          <div className="grid aspect-[4/5] place-items-center bg-sage">
            <span className="font-script text-2xl text-paper">N</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
