import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import Envelope from './ui/Envelope'

/**
 * Écran privé plein écran : l'enveloppe de `giver` s'ouvre et la lettre
 * glisse vers le haut pour révéler le prénom de `receiver`.
 *
 * Mise en page en 3 bandes (haut / enveloppe / boutons) qui tient
 * toujours dans la hauteur de l'écran : pas besoin de défiler.
 */
export default function RevealOverlay({ giver, receiver, onDone }) {
  const [open, setOpen] = useState(false)

  // Bloque le défilement de la page derrière + touche Échap pour fermer
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onDone()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onDone])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Lettre de ${giver}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-argyle fixed inset-0 z-50 flex h-svh flex-col text-bow"
    >
      {/* Bande du haut : à qui est cet écran */}
      <div className="relative shrink-0 px-5 pt-6 text-center sm:pt-10">
        <button
          type="button"
          onClick={onDone}
          aria-label="Fermer"
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-bow/15 text-lg text-bow transition-colors hover:bg-bow/30"
        >
          ✕
        </button>
        <p className="text-xs font-bold tracking-[0.2em] text-bow/80 uppercase">
          {open ? `${giver}, tu offres un cadeau à…` : 'Cette lettre est pour'}
        </p>
        {!open && <h2 className="font-script text-5xl leading-tight sm:text-7xl">{giver}</h2>}
      </div>

      {/* Bande centrale : l'enveloppe, dimensionnée pour tenir dans l'écran */}
      <div className="grid min-h-0 flex-1 place-items-center px-5">
        <motion.div
          initial={{ y: 60, opacity: 0, rotate: -4 }}
          animate={{ y: 0, opacity: 1, rotate: open ? 0 : -2 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14 }}
          // largeur = la plus petite entre 420px, 88 % de l'écran, et ce que permet la hauteur
          style={{ width: 'min(420px, 88vw, calc((100svh - 300px) / 1.06))' }}
        >
          {/* Espace réservé à la lettre qui monte : 36 % de la largeur de l'enveloppe.
              (bloc à part, car un padding en % se calculerait sur la largeur de l'écran) */}
          <div className="aspect-[100/36] w-full" aria-hidden />
          <Envelope open={open} initial={giver[0].toUpperCase()}>
            <div className="flex h-full flex-col items-center justify-center text-burgundy">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Dear Santa,</span>
              <p className="max-w-full truncate px-2 pt-2 font-hand text-[clamp(20px,6vw,32px)] leading-[1.6] text-wax">
                {receiver}
              </p>
              <span className="mt-1 h-px w-2/3 bg-burgundy/30" />
              <span className="pt-2 text-[11px] text-burgundy/80">Chut… garde le secret jusqu’au jour J.</span>
            </div>
          </Envelope>
        </motion.div>
      </div>

      {/* Bande du bas : consigne + action, toujours visible */}
      <div className="mx-auto w-full max-w-sm shrink-0 px-5 pt-4 pb-6 text-center sm:pb-10">
        <p className="pb-4 text-sm text-bow/85">
          {open ? 'Mémorise ce prénom, puis referme la lettre.' : 'Vérifie que personne ne regarde par-dessus ton épaule.'}
        </p>
        <motion.button
          key={open ? 'close' : 'open'}
          type="button"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: open ? 1.2 : 0 }}
          whileTap={{ scale: 0.97 }}
          onClick={open ? onDone : () => setOpen(true)}
          className="h-14 w-full rounded-full bg-bow font-bold text-ink shadow-[0_14px_30px_rgb(0_0_0/0.3)]"
        >
          {open ? 'J’ai retenu, refermer et passer' : 'Briser le cachet'}
        </motion.button>
        {!open && (
          <button type="button" onClick={onDone} className="mt-3 py-2 text-sm font-bold text-bow/75 underline-offset-4 hover:underline">
            Ce n’est pas moi, retour
          </button>
        )}
      </div>
    </motion.div>
  )
}
