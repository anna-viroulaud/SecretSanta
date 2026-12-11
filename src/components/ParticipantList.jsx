import { AnimatePresence, motion } from 'motion/react'

export default function ParticipantList({ participants, onRemove }) {
  if (participants.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-pink-light p-10 text-center">
        <p className="text-4xl">✉️</p>
        <p className="pt-3 font-display text-lg">La liste attend ses lutins</p>
        <p className="pt-1 text-sm">Ajoutez le premier prénom ci-dessus</p>
      </div>
    )
  }

  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      <AnimatePresence initial={false}>
        {participants.map((name) => (
          <motion.li
            key={name}
            layout
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="flex items-center justify-between rounded-xl border border-dashed border-pink-light bg-white px-3 py-2"
          >
            <p className="flex items-center gap-3 font-display text-lg">
              <span className="font-script text-3xl text-red">{name[0].toUpperCase()}</span>
              {name}
            </p>
            <button
              type="button"
              onClick={() => onRemove(name)}
              aria-label={`Retirer ${name}`}
              className="h-10 w-10 rounded-full hover:bg-pink-light"
            >
              ✕
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
