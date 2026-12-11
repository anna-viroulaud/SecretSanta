import { useState } from 'react'
import { motion } from 'motion/react'

export default function RecapModal({ pairs, onClose }) {
  const [confirmed, setConfirmed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-argyle fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recap-title"
        className="max-h-full w-full max-w-md overflow-y-auto bg-cream p-8 text-center shadow-xl"
      >
        {!confirmed ? (
          <>
            <p className="text-xs font-bold text-red uppercase">Attention, spoilers</p>
            <h2 id="recap-title" className="pt-2 font-script text-5xl">
              Êtes-vous sûr ?
            </h2>
            <p className="pt-3 text-sm">
              Toutes les combinaisons vont s’afficher. À réserver à l’organisateur en cas d’oubli.
            </p>
            <div className="flex gap-3 pt-6">
              <button type="button" onClick={onClose} className="h-12 w-full rounded-full border-2 border-pink-light font-bold">
                Annuler
              </button>
              <button type="button" onClick={() => setConfirmed(true)} className="h-12 w-full rounded-full bg-red font-bold text-cream">
                Afficher tout
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="recap-title" className="font-script text-5xl">
              Le récapitulatif
            </h2>
            <ul className="pt-4">
              {Object.entries(pairs).map(([giver, receiver]) => (
                <li key={giver} className="flex items-center justify-between gap-3 border-b border-dashed border-pink-light py-3">
                  <span className="font-display text-lg">{giver}</span>
                  <span className="text-xs font-bold text-green-light uppercase">offre à</span>
                  <span className="font-hand text-red">{receiver}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={onClose} className="mt-6 h-12 w-full rounded-full bg-green font-bold text-pink-light">
              Fermer
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}
