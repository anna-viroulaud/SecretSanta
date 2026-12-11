import { AnimatePresence, motion } from 'motion/react'

/** Liste des participants, avec un bouton ✕ pour retirer chacun. */
export default function ParticipantList({ participants, onRemove }) {
  if (participants.length === 0) return <EmptyState />

  return (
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
              onClick={() => onRemove(p)}
              aria-label={`Retirer ${p}`}
              className="grid size-9 place-items-center rounded-full text-burgundy/70 transition-colors hover:bg-bow hover:text-wax"
            >
              ✕
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}

/** Message affiché quand la liste est vide. */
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
