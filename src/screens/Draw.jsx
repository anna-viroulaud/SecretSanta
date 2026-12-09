import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import WaxSeal from '../components/WaxSeal'
import BackLink from '../components/BackLink'
import RevealOverlay from '../components/RevealOverlay'
import RecapModal from '../components/RecapModal'

/**
 * Écran 3 : une enveloppe scellée par participant.
 * Grille : 1 colonne (mobile), 2 (tablette), 3 (ordinateur).
 * Les paires ne sont jamais toutes visibles, sauf via le récap protégé.
 */
export default function Draw({ pairs, revealed, setRevealed, onRestart, onRedraw }) {
  const [current, setCurrent] = useState(null)
  const [showRecap, setShowRecap] = useState(false)

  const names = Object.keys(pairs)
  const allDone = revealed.length === names.length

  function finishTurn() {
    if (!revealed.includes(current)) setRevealed([...revealed, current])
    setCurrent(null)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <BackLink onClick={onRestart}>Modifier la liste</BackLink>
      <section className="mx-auto max-w-2xl pt-4 text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-bow/80 uppercase">Étape 02 · Le grand moment</p>
        <h1 className="pt-3 font-display text-[clamp(36px,8vw,64px)] leading-[0.95] font-medium text-paper uppercase">
          À chacun
          <br />
          <span className="font-script text-[1.3em] normal-case text-bow">sa lettre</span>
        </h1>
        <p className="pt-4 text-[15px] leading-7 text-paper/80 md:text-base">
          Passez l’appareil à tour de rôle. Chacun touche son enveloppe, la lit en secret, puis la
          referme.
        </p>
        <p className="pt-3 text-xs font-bold tracking-[0.15em] text-bow/80 uppercase">
          {revealed.length} / {names.length} lettres ouvertes
        </p>

        {/* Message de fin quand tout le monde a lu sa lettre */}
        <AnimatePresence>
          {allDone && (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-5 w-fit rounded-full bg-bow px-5 py-2 text-sm font-bold text-ink"
            >
              Tout le monde a sa lettre. Joyeux Noël ! 🎁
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
        {names.map((name, i) => {
          const done = revealed.includes(name)
          return (
            <motion.li
              key={name}
              variants={{
                hidden: { opacity: 0, y: 40, rotate: 0 },
                show: { opacity: 1, y: 0, rotate: [-1.5, 1, -0.5][i % 3] },
              }}
            >
              <motion.button
                type="button"
                onClick={() => setCurrent(name)}
                whileHover={{ y: -6, rotate: 0 }}
                whileTap={{ scale: 0.97 }}
                aria-label={`Ouvrir l'enveloppe de ${name}`}
                className={`relative block aspect-[10/7] w-full overflow-hidden rounded-md text-left shadow-[0_16px_30px_rgb(60_10_20/0.2)] transition-opacity ${
                  done ? 'opacity-60' : ''
                }`}
              >
                <span className="absolute inset-0 bg-envelope" />
                <span
                  className="absolute inset-x-0 top-0 h-[58%] bg-envelope-dark"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
                <span className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                  {done ? (
                    <span className="grid size-12 place-items-center rounded-full bg-paper text-xl text-wax shadow">✓</span>
                  ) : (
                    <WaxSeal letter={name[0].toUpperCase()} size={52} />
                  )}
                </span>
                <span className="absolute inset-x-0 bottom-0 px-5 pb-4">
                  <span className="block text-[10px] font-bold tracking-[0.2em] text-burgundy/75 uppercase">
                    {done ? 'Déjà lue' : 'Pour'}
                  </span>
                  <span className="block truncate font-script text-4xl leading-tight text-ink">{name}</span>
                </span>
              </motion.button>
            </motion.li>
          )
        })}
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
          onClick={() => {
            if (window.confirm('Refaire un tirage ? Les lettres actuelles seront remplacées.')) onRedraw()
          }}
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
