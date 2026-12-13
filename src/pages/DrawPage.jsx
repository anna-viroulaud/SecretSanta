import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import EnvelopeCard from '../components/draw/EnvelopeCard'
import RecapModal from '../components/draw/RecapModal'
import RevealOverlay from '../components/draw/RevealOverlay'
import BackLink from '../ui/BackLink'

export default function DrawPage({ pairs, revealed, setRevealed, onRestart, onRedraw }) {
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
    <main className="mx-auto max-w-6xl px-5 py-8">
      <BackLink onClick={onRestart}>Modifier la liste</BackLink>
      <section className="mx-auto max-w-2xl pt-4 text-center">
        <p className="font-script text-3xl text-pink-light">Chapitre II</p>
        <h1 className="pt-3 font-display text-4xl text-cream uppercase lg:text-6xl">
          À chacun
          <br />
          <span className="font-script text-5xl text-pink-light normal-case lg:text-8xl">sa lettre</span>
        </h1>
        <p className="pt-4 text-cream">
          Passez l’appareil à tour de rôle. Chacun touche son enveloppe, la lit en secret, puis la
          referme.
        </p>
        <p className="pt-3 text-xs font-bold text-pink-light uppercase">
          {revealed.length} / {names.length} lettres ouvertes
        </p>

        <AnimatePresence>
          {allDone && (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-full bg-pink-light px-5 py-2 text-sm font-bold text-brown"
            >
              Tout le monde a sa lettre. Joyeux Noël ! 
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      <ul className="grid gap-6 pt-10 lg:grid-cols-3">
        {names.map((name, i) => (
          <EnvelopeCard
            key={name}
            name={name}
            index={i}
            done={revealed.includes(name)}
            onOpen={() => setCurrent(name)}
          />
        ))}
      </ul>

      <div className="flex flex-col items-center justify-center gap-3 pt-12 lg:flex-row">
        <button
          type="button"
          onClick={() => setShowRecap(true)}
          className="rounded-full border-2 border-pink-light px-6 py-3 text-sm font-bold text-pink-light hover:bg-green-light"
        >
          Voir le récapitulatif
        </button>
        <button
          type="button"
          onClick={askRedraw}
          className="rounded-full px-6 py-3 text-sm font-bold text-pink-light hover:underline"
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
