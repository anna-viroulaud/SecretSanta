import { motion } from 'motion/react'
import HeroTag from '../components/HeroTag'
import HowTo from '../components/HowTo'
import Button from '../components/ui/Button'

// Les éléments du hero apparaissent l’un après l’autre
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } },
}

/**
 * Écran 1 : accueil.
 * - Hero : titre + illustration de cartes postales (2 colonnes sur ordinateur)
 * - « Comment ça marche » : 3 cartes postales (empilées sur mobile, en ligne sur ordinateur)
 */
export default function Landing({ onStart }) {
  return (
    <div className="text-bow">
      {/* ---------- Hero ---------- */}
      <main className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-4 pb-16 md:px-8 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-10">
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.h1
            variants={item}
            className="font-display text-[clamp(44px,12vw,100px)] leading-[0.92] font-medium tracking-[-0.02em] text-paper uppercase"
          >
            Merry
            <br />
            Secret,
          </motion.h1>
          <motion.p variants={item} className="-mt-1 font-script text-[clamp(64px,18vw,150px)] leading-[0.9] sm:-mt-3">
            Santa
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-md text-[15px] leading-7 text-paper/85 lg:mx-0 lg:text-lg"
          >
            Tirez au sort qui offre à qui, puis passez le téléphone autour de la table : chacun
            ouvre sa lettre en secret.
          </motion.p>

          <motion.div variants={item} className="mx-auto mt-8 max-w-sm lg:mx-0">
            <Button onClick={onStart}>Commencer le tirage</Button>
            <a
              href="#comment"
              className="mt-4 inline-block text-sm font-bold text-bow/80 underline decoration-bow/40 underline-offset-4 hover:text-bow"
            >
              Comment ça marche ?
            </a>
          </motion.div>
        </motion.div>

        <HeroTag />
      </main>

      <HowTo onStart={onStart} />

      <footer className="mx-auto flex w-full max-w-6xl justify-between border-t border-bow/15 px-5 py-4 text-[10px] font-bold tracking-[0.15em] text-bow/75 uppercase md:px-8">
        <span>Peace, light & gifts</span>
        <span>css-wrapped-2026</span>
      </footer>
    </div>
  )
}
