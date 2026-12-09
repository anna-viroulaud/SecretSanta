import { motion } from 'motion/react'
import Brand from '../components/Brand'
import HeroTag from '../components/HeroTag'
import arrowIcon from '../assets/arrow.svg'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 18 } },
}

// Les 3 étapes de la section « Comment ça marche »
const HOW_TO = [
  {
    numeral: 'I',
    title: 'On écrit les noms',
    text: 'Ajoutez chaque participant sur la liste. Trois lutins minimum, pas de doublon.',
  },
  {
    numeral: 'II',
    title: 'On scelle les lettres',
    text: 'Le tirage se fait en un geste. Personne ne peut tomber sur son propre nom.',
  },
  {
    numeral: 'III',
    title: 'On passe le téléphone',
    text: 'Chacun brise son cachet en secret, lit le prénom, puis referme avant de passer.',
  },
]

/**
 * Écran 1 : accueil.
 * - Hero : titre + illustration de cartes postales (2 colonnes sur ordinateur)
 * - « Comment ça marche » : 3 cartes postales (empilées sur mobile, en ligne sur ordinateur)
 */
export default function Landing({ onStart }) {
  return (
    <div className="bg-argyle min-h-svh text-bow">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Brand light />
        <span className="text-[10px] font-bold tracking-[0.2em] text-bow/75 uppercase">Noël · 2026</span>
      </header>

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
            <CtaButton onClick={onStart}>Commencer le tirage</CtaButton>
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

      {/* ---------- Comment ça marche ---------- */}
      <section id="comment" className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-16 md:px-8 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center"
        >
          <p className="font-script text-4xl leading-none text-bow md:text-5xl">Mode d’emploi</p>
          <h2 className="pt-1 font-display text-[clamp(30px,6vw,52px)] leading-none font-medium text-paper uppercase">
            Comment ça marche
          </h2>
        </motion.div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {HOW_TO.map((step, i) => (
            <motion.li
              key={step.numeral}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: [-2, 1.5, -1][i] }}
              whileHover={{ rotate: 0, y: -6 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 90, damping: 14 }}
              className="bg-paper p-2 shadow-[0_18px_30px_rgb(0_0_0/0.3)]"
            >
              <div className="flex h-full flex-col border border-dashed border-burgundy/30 p-5 text-burgundy">
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl leading-none text-wax">{step.numeral}</span>
                  <span className="rounded-full bg-sage px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-paper uppercase">
                    Étape
                  </span>
                </div>
                <h3 className="pt-5 font-script text-[34px] leading-none">{step.title}</h3>
                <p className="pt-3 text-sm leading-6 text-burgundy/80">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-sm text-center"
        >
          <p className="pb-4 text-sm text-paper/80">Pas d’inscription, tout reste sur votre appareil.</p>
          <CtaButton onClick={onStart}>C’est parti</CtaButton>
        </motion.div>
      </section>

      <footer className="mx-auto flex w-full max-w-6xl justify-between border-t border-bow/15 px-5 py-4 text-[10px] font-bold tracking-[0.15em] text-bow/75 uppercase md:px-8">
        <span>Peace, light & gifts</span>
        <span>css-wrapped-2026</span>
      </footer>
    </div>
  )
}

function CtaButton({ onClick, children }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="group flex h-14 w-full items-center justify-center gap-3 rounded-full bg-bow px-8 font-bold text-ink shadow-[0_14px_30px_rgb(0_0_0/0.3)] transition-colors hover:bg-white"
    >
      {children}
      <img src={arrowIcon} alt="" width="20" height="20" className="invert transition-transform group-hover:translate-x-1" />
    </motion.button>
  )
}
