import { motion } from 'motion/react'
import Button from '../../ui/Button'

const HOW_TO = [
  {
    numeral: 'I',
    rotate: -2,
    title: 'On écrit les noms',
    text: 'Ajoutez chaque participant sur la liste. Trois lutins minimum, pas de doublon.',
  },
  {
    numeral: 'II',
    rotate: 1.5,
    title: 'On scelle les lettres',
    text: 'Le tirage se fait en un geste. Personne ne peut tomber sur son propre nom.',
  },
  {
    numeral: 'III',
    rotate: -1,
    title: 'On passe le téléphone',
    text: 'Chacun brise son cachet en secret, lit le prénom, puis referme avant de passer.',
  },
]

export default function HowTo({ onStart }) {
  return (
    <section id="comment" className="mx-auto max-w-6xl px-5 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="font-script text-4xl text-pink-light">Mode d’emploi</p>
        <h2 className="font-display text-3xl text-cream uppercase lg:text-5xl">
          Comment ça marche
        </h2>
      </motion.div>

      <ol className="mt-10 grid gap-6 lg:grid-cols-3">
        {HOW_TO.map((step, i) => (
          <motion.li
            key={step.numeral}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0, rotate: step.rotate }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-cream p-2 shadow-xl"
          >
            <div className="h-full border border-dashed border-pink-light p-5 text-burgundy">
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl text-red">{step.numeral}</span>
                <span className="rounded-full bg-green-light px-3 py-1 text-xs font-bold text-cream uppercase">
                  Étape
                </span>
              </div>
              <h3 className="pt-5 font-script text-4xl">{step.title}</h3>
              <p className="pt-3 text-sm">{step.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mx-auto mt-12 max-w-sm text-center">
        <p className="pb-4 text-sm text-cream">Pas d’inscription, tout reste sur votre appareil.</p>
        <Button onClick={onStart}>C’est parti</Button>
      </div>
    </section>
  )
}
