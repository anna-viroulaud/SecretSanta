import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getNameError } from '../utils/getNameError'

/** Champ « Prénom du participant » : vérifie le prénom puis appelle `onAdd`. */
export default function NameForm({ participants, onAdd }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault() // la touche Entrée soumet aussi le formulaire

    const message = getNameError(name, participants)
    setError(message)
    if (message) return

    onAdd(name.trim())
    setName('')
  }

  function handleChange(e) {
    setName(e.target.value)
    setError('')
  }

  return (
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
          onChange={handleChange}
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
  )
}
