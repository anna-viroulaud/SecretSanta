import { motion } from 'motion/react'
import Brand from '../components/Brand'
import Bow from '../components/Bow'
import WaxSeal from '../components/WaxSeal'
import arrowIcon from '../assets/arrow.svg'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } },
}

/**
 * Écran 1 : accueil sur fond vert à losanges.
 * Mobile : texte puis nœud empilés. Ordinateur : deux colonnes.
 */
export default function Landing({ onStart }) {
  return (
    <div className="bg-argyle relative flex min-h-svh flex-col overflow-hidden text-bow">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Brand light />
        <span className="text-[10px] font-bold tracking-[0.2em] text-bow/75 uppercase">Noël · 2026</span>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-5 pb-10 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 text-center lg:text-left"
        >
          <motion.h1
            variants={item}
            className="font-display text-[clamp(44px,12vw,104px)] leading-[0.92] font-medium tracking-[-0.02em] uppercase"
          >
            Merry
            <br />
            Secret,
          </motion.h1>
          <motion.p
            variants={item}
            className="-mt-1 font-script text-[clamp(64px,18vw,150px)] leading-[0.9] sm:-mt-3"
          >
            Santa
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-md text-[15px] leading-7 text-bow/75 lg:mx-0 lg:text-lg"
          >
            Tirez au sort qui offre à qui, puis passez le téléphone autour de la table : chacun
            ouvre sa lettre en secret.
          </motion.p>

          <motion.div variants={item} className="mx-auto mt-8 max-w-sm lg:mx-0">
            <motion.button
              type="button"
              onClick={onStart}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group flex h-14 w-full items-center justify-center gap-3 rounded-full bg-bow px-8 font-bold text-ink shadow-[0_14px_30px_rgb(0_0_0/0.3)] transition-colors hover:bg-white"
            >
              Commencer le tirage
              <img
                src={arrowIcon}
                alt=""
                width="20"
                height="20"
                className="invert transition-transform group-hover:translate-x-1"
              />
            </motion.button>
            <p className="pt-3 text-[11px] font-semibold tracking-[0.2em] text-bow/75 uppercase">
              Sans inscription · Un seul appareil
            </p>
          </motion.div>
        </motion.div>

        {/* Illustration : nœud + carte postale + cachet */}
        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[480px]">
          <Bow className="w-full drop-shadow-[0_20px_30px_rgb(0_0_0/0.35)]" delay={0.4} />

          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -25 }}
            animate={{ opacity: 1, x: 0, rotate: -10 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 80, damping: 12 }}
            className="absolute bottom-[4%] -left-[6%] w-[38%] bg-paper p-1.5 shadow-xl"
          >
            <div className="stripes p-1.5">
              <div className="bg-paper-texture flex aspect-[3/4] flex-col items-center justify-center px-2 text-center text-burgundy">
                <span className="text-[8px] font-bold tracking-[0.2em] uppercase">2026</span>
                <span className="font-display text-[clamp(12px,3.4vw,18px)] leading-none font-semibold uppercase">
                  Merry
                </span>
                <span className="font-script text-[clamp(18px,5vw,28px)] leading-none">Christmas</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 12 }}
            transition={{ delay: 1.4, type: 'spring', stiffness: 200, damping: 14 }}
            className="absolute right-[4%] bottom-[10%]"
          >
            <WaxSeal letter="S" size={64} />
          </motion.div>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl justify-between border-t border-bow/15 px-5 py-4 text-[10px] font-bold tracking-[0.15em] text-bow/75 uppercase md:px-8">
        <span>Peace, light & gifts</span>
        <span>css-wrapped-2026</span>
      </footer>
    </div>
  )
}
