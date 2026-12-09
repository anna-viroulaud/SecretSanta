import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import arrowIcon from '../assets/arrow.svg'
import BackLink from '../components/BackLink'

const MIN_PARTICIPANTS = 3

/**
 * Écran 2 : saisie des participants.
 * Mobile : tout empilé. Ordinateur : intro + conseil à gauche, formulaire à droite.
 */
export default function Setup({ participants, setParticipants, onDraw, onBack }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const missing = Math.max(0, MIN_PARTICIPANTS - participants.length)
  const canDraw = missing === 0

  function handleSubmit(e) {
    e.preventDefault() // la touche Entrée soumet aussi le formulaire
    const trimmed = name.trim()

    if (!trimmed) return setError('Écris un prénom avant de l’ajouter.')
    const exists = participants.some((p) => p.toLowerCase() === trimmed.toLowerCase())
    if (exists) return setError(`« ${trimmed} » est déjà sur la liste.`)

    setParticipants([...participants, trimmed])
    setName('')
    setError('')
  }

  function remove(target) {
    setParticipants(participants.filter((p) => p !== target))
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:px-8 md:py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      {/* Colonne gauche : intro + conseil */}
      <section className="lg:sticky lg:top-28 lg:self-start">
        <BackLink onClick={onBack}>Retour à l’accueil</BackLink>
        <p className="pt-5 text-xs font-bold tracking-[0.2em] text-bow/80 uppercase">Étape 01 · La liste</p>
        <h1 className="pt-3 font-display text-[clamp(38px,8vw,64px)] leading-[0.95] font-medium text-paper uppercase">
          Qui est
          <br />
          <span className="font-script text-[1.35em] normal-case text-bow">invité&nbsp;?</span>
        </h1>
        <p className="max-w-md pt-4 text-[15px] leading-7 text-paper/80">
          Ajoutez tous les lutins de la tablée. Il faut au moins trois participants pour que la
          magie opère.
        </p>

        {/* Carte postale « conseil » */}
        <motion.div
          initial={{ rotate: 0, opacity: 0, y: 20 }}
          animate={{ rotate: -2, opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="mt-8 max-w-md bg-paper p-2 shadow-[0_16px_30px_rgb(59_16_21/0.15)]"
        >
          <div className="stripes p-2">
            <div className="bg-paper-texture flex gap-4 p-5">
              <span className="font-script text-5xl leading-none text-wax">P.S.</span>
              <p className="text-sm leading-6 text-burgundy/80">
                Utilisez des surnoms si deux personnes portent le même prénom.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Colonne droite : formulaire + liste */}
      <section className="bg-paper-texture rounded-[28px] border border-burgundy/10 p-5 shadow-[0_24px_50px_rgb(59_16_21/0.14)] sm:p-8">
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name" className="text-xs font-bold tracking-[0.15em] uppercase">
            Prénom du participant
          </label>
          <motion.div
            animate={error ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            className={`mt-3 flex gap-2 rounded-2xl border-2 bg-white/70 p-2 transition-colors focus-within:border-wax ${
              error ? 'border-wax' : 'border-burgundy/10'
            }`}
          >
            <input
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="Ex. Camille"
              autoComplete="off"
              aria-invalid={!!error}
              aria-describedby="name-error"
              className="min-w-0 flex-1 bg-transparent px-3 font-display text-lg outline-none placeholder:text-burgundy/45"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.9 }}
              className="flex h-12 shrink-0 items-center gap-2 rounded-xl bg-wax px-4 font-bold text-paper sm:px-5"
            >
              <span className="text-xl leading-none">+</span>
              <span className="hidden sm:inline">Ajouter</span>
            </motion.button>
          </motion.div>
          <AnimatePresence>
            {error && (
              <motion.p
                id="name-error"
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-2 text-sm font-bold text-wax"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </form>

        <div className="flex items-baseline justify-between pt-8">
          <h2 className="font-script text-4xl leading-none">La joyeuse équipe</h2>
          <span className="rounded-full bg-bow px-3 py-1 text-xs font-bold">
            {participants.length} lutin{participants.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="pt-5">
          {participants.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              <AnimatePresence initial={false}>
                {participants.map((p, i) => (
                  <motion.li
                    key={p}
                    layout
                    initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 1 : -1 }}
                    exit={{ opacity: 0, scale: 0.6, rotate: 10, transition: { duration: 0.2 } }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="flex items-center gap-3 rounded-xl border border-dashed border-burgundy/25 bg-white/80 py-2 pr-2 pl-3"
                  >
                    <span className="font-script text-3xl leading-none text-wax">{p[0].toUpperCase()}</span>
                    <span className="flex-1 truncate font-display text-lg">{p}</span>
                    <button
                      type="button"
                      onClick={() => remove(p)}
                      aria-label={`Retirer ${p}`}
                      className="grid size-9 place-items-center rounded-full text-burgundy/70 transition-colors hover:bg-bow hover:text-wax"
                    >
                      ✕
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>

        <div className="mt-8 border-t border-dashed border-burgundy/20 pt-6">
          <motion.button
            type="button"
            onClick={onDraw}
            disabled={!canDraw}
            whileHover={canDraw ? { scale: 1.02 } : undefined}
            whileTap={canDraw ? { scale: 0.97 } : undefined}
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-6 font-bold text-bow transition-colors disabled:cursor-not-allowed disabled:bg-burgundy/15 disabled:text-burgundy/70"
          >
            Sceller les enveloppes
            <img src={arrowIcon} alt="" width="20" height="20" className={canDraw ? '' : 'opacity-40 invert'} />
          </motion.button>
          <p className="pt-3 text-center text-sm text-burgundy/70">
            {canDraw
              ? 'Tout le monde est là, place au tirage !'
              : `Encore ${missing} participant${missing > 1 ? 's' : ''} minimum`}
          </p>
        </div>
      </section>
    </main>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-burgundy/15 px-4 py-12 text-center">
      <motion.span
        animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-4xl"
        aria-hidden
      >
        ✉️
      </motion.span>
      <p className="pt-3 font-display text-lg">La liste attend ses lutins</p>
      <p className="pt-1 text-sm text-burgundy/70">Ajoutez le premier prénom ci-dessus</p>
    </div>
  )
}
