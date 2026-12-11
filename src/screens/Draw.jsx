import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import EnvelopeCard from '../components/EnvelopeCard'
import RecapModal from '../components/RecapModal'
import RevealOverlay from '../components/RevealOverlay'
import BackLink from '../components/ui/BackLink'

export default function Draw({ pairs, revealed, setRevealed, onRestart, onRedraw }) {
  const [current, setCurrent] = useState(null)
  const [showRecap, setShowRecap] = useState(false)

  const names = Object.keys(pairs)
  const allDone = revealed.length === names.length

  function finishTurn() {
    if (!revealed.includes(current)) setRevealed([...revealed, current])
    setCurrent(null)
  }

  function askRedraw() {
    const confirmed = window.confirm('Refaire un tirage ? Les lettres actuelles seront remplacées.')
    if (confirmed) onRedraw()
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <BackLink onClick={onRestart}>Modifier la liste</BackLink>
      <section className="mx-auto max-w-2xl pt-4 text-center">
        <p className="font-script text-3xl leading-none text-bow">Chapitre II</p>
        <h1 className="pt-3 font-display text-4xl leading-none font-medium text-paper uppercase md:text-6xl md:leading-none">
          À chacun
          <br />
          <span className="font-script text-5xl leading-none text-bow normal-case md:text-8xl md:leading-none">sa lettre</span>
        </h1>
        <p className="pt-4 leading-7 text-paper/80">
          Passez l’appareil à tour de rôle. Chacun touche son enveloppe, la lit en secret, puis la
          referme.
        </p>
        <p className="pt-3 text-xs font-bold tracking-widest text-bow/80 uppercase">
          {revealed.length} / {names.length} lettres ouvertes
        </p>

        <AnimatePresence>
          {allDone && (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-5 w-fit rounded-full bg-bow px-5 py-2 text-sm font-bold text-ink"
            >
              Tout le monde a sa lettre. Joyeux Noël ! 
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      <motion.ul
        className="grid gap-5 pt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        {names.map((name, i) => (
          <EnvelopeCard
            key={name}
            name={name}
            index={i}
            done={revealed.includes(name)}
            onOpen={() => setCurrent(name)}
          />
        ))}
      </motion.ul>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-12">
        <button
          type="button"
          onClick={() => setShowRecap(true)}
          className="rounded-full border-2 border-bow/50 px-6 py-3 text-sm font-bold text-bow transition-colors hover:border-bow hover:bg-bow/10"
        >
          Voir le récapitulatif
        </button>
        <button
          type="button"
          onClick={askRedraw}
          className="rounded-full px-6 py-3 text-sm font-bold text-bow/80 underline-offset-4 transition-colors hover:text-bow hover:underline"
        >
          Refaire un tirage
        </button>
      </div>

      <AnimatePresence>
        {current && (
          <RevealOverlay key={current} giver={current} receiver={pairs[current]} onDone={finishTurn} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showRecap && <RecapModal pairs={pairs} onClose={() => setShowRecap(false)} />}
      </AnimatePresence>
    </main>
  )
}
