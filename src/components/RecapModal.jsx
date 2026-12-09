import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

/**
 * Vue organisateur protégée : confirmation « attention aux spoilers »,
 * puis la liste complète présentée comme une lettre manuscrite.
 */
export default function RecapModal({ pairs, onClose }) {
  const [confirmed, setConfirmed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recap-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 50, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: 50, rotate: 3 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="bg-paper-texture max-h-[88svh] w-full max-w-md overflow-y-auto rounded-sm p-2 shadow-2xl"
      >
        <div className="border border-burgundy/20 p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {!confirmed ? (
              <motion.div key="warn" exit={{ opacity: 0, x: -20 }} className="text-center">
                <p className="text-xs font-bold tracking-[0.2em] text-wax uppercase">Attention, spoilers</p>
                <h2 id="recap-title" className="pt-2 font-script text-5xl leading-tight">
                  Êtes-vous sûr&nbsp;?
                </h2>
                <p className="pt-3 text-sm leading-6 text-burgundy/70">
                  Toutes les combinaisons vont s’afficher. À réserver à l’organisateur en cas
                  d’oubli.
                </p>
                <div className="flex flex-col gap-3 pt-7 sm:flex-row">
                  <button type="button" onClick={onClose} className="h-12 flex-1 rounded-full border-2 border-burgundy/20 font-bold">
                    Annuler
                  </button>
                  <button type="button" onClick={() => setConfirmed(true)} className="h-12 flex-1 rounded-full bg-wax font-bold text-paper">
                    Afficher tout
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="list" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 id="recap-title" className="text-center font-script text-5xl leading-tight">
                  Le récapitulatif
                </h2>
                <ul className="pt-4">
                  {Object.entries(pairs).map(([giver, receiver], i) => (
                    <motion.li
                      key={giver}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-baseline justify-between gap-3 border-b border-dashed border-burgundy/20 py-3"
                    >
                      <span className="truncate font-display text-lg">{giver}</span>
                      <span className="shrink-0 text-xs font-bold tracking-[0.15em] text-sage uppercase">offre à</span>
                      <span className="truncate font-hand text-base text-wax">{receiver}</span>
                    </motion.li>
                  ))}
                </ul>
                <button type="button" onClick={onClose} className="mt-6 h-12 w-full rounded-full bg-forest font-bold text-bow">
                  Fermer
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
