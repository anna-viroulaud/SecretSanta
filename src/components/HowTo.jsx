import { motion } from 'motion/react'
import Button from './ui/Button'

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

/** Section « Comment ça marche » : 3 cartes postales puis un bouton pour commencer. */
export default function HowTo({ onStart }) {
  return (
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
        <Button onClick={onStart}>C’est parti</Button>
      </motion.div>
    </section>
  )
}
