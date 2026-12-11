import { motion } from 'motion/react'

const STEPS = [
  { numeral: 'I', label: 'la liste' },
  { numeral: 'II', label: 'le tirage' },
]

/**
 * Barre de navigation, identique sur tous les écrans et fondue dans le fond.
 * `step` : 0 = accueil (pas d'étapes), 1 = la liste, 2 = le tirage.
 * L'étape en cours est un petit timbre penché, les autres sont en pointillés.
 */
export default function Header({ step, onHome }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 text-bow md:px-8">
      <button type="button" onClick={onHome} aria-label="Retour à l'accueil" className="flex items-baseline gap-1">
        <span className="font-display text-sm font-semibold tracking-[0.18em] uppercase">Secret</span>
        <span className="font-script text-3xl leading-none">Santa</span>
      </button>

      {step === 0 ? (
        <span className="text-[10px] font-bold tracking-[0.2em] text-bow/75 uppercase">Noël · 2026</span>
      ) : (
        <ol className="flex items-center gap-2 sm:gap-3" aria-label="Étapes">
          {STEPS.map((s, i) => {
            const n = i + 1
            const active = n === step
            const done = n < step
            return (
              <motion.li
                key={s.numeral}
                aria-current={active ? 'step' : undefined}
                animate={{ rotate: active ? -4 : 0, scale: active ? 1.05 : 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className={`relative ${active || done ? 'stamp-edge' : 'p-1'} ${done ? 'opacity-80' : ''}`}
              >
                <span
                  className={`flex items-baseline gap-1.5 px-2.5 py-1 sm:px-3 ${
                    active || done
                      ? 'border border-wax/30 bg-paper text-wax'
                      : 'border border-dashed border-bow/45 text-bow/80'
                  }`}
                >
                  <span className="font-display text-base leading-none font-semibold">{s.numeral}</span>
                  <span className={`font-script text-xl leading-none whitespace-nowrap ${active ? '' : 'hidden sm:inline'}`}>{s.label}</span>
                </span>
                {done && (
                  <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-wax text-[10px] text-paper">
                    ✓
                  </span>
                )}
              </motion.li>
            )
          })}
        </ol>
      )}
    </header>
  )
}
