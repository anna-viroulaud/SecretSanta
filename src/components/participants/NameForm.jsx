import { useState } from 'react'
import { motion } from 'motion/react'
import { getNameError } from '../../lib/getNameError'

export default function NameForm({ participants, onAdd }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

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
      <label htmlFor="name" className="text-xs font-bold uppercase">
        Prénom du participant
      </label>
      <motion.div
        animate={error ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className={`mt-3 flex gap-2 rounded-xl border-2 bg-white p-2 ${
          error ? 'border-red' : 'border-pink-light'
        }`}
      >
        <input
          id="name"
          value={name}
          onChange={handleChange}
          placeholder="Ex. Camille"
          autoComplete="off"
          maxLength={20}
          aria-invalid={!!error}
          aria-describedby="name-error"
          className="w-full px-3 font-display text-lg outline-none"
        />
        <button
          type="submit"
          className="h-12 rounded-xl bg-red px-4 font-bold text-cream"
        >
          Ajouter
        </button>
      </motion.div>
      {error && (
        <p id="name-error" role="alert" className="pt-2 text-sm font-bold text-red">
          {error}
        </p>
      )}
    </form>
  )
}
