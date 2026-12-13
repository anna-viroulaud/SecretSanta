import { useState } from 'react'
import { motion } from 'motion/react'
import Button from '../../ui/Button'
import Envelope from '../../ui/Envelope'

export default function RevealOverlay({ giver, receiver, onDone }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Lettre de ${giver}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-argyle fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto p-6 text-center text-pink-light"
    >
      <div>
        <p className="text-xs font-bold uppercase">
          {open ? `${giver}, tu offres un cadeau à…` : 'Cette lettre est pour'}
        </p>
        {!open && <h2 className="font-script text-6xl">{giver}</h2>}
      </div>

      <div className="w-full max-w-xs pt-32">
        <Envelope open={open} initial={giver[0].toUpperCase()}>
          <div className="text-burgundy">
            <p className="text-xs font-bold uppercase">Dear Santa,</p>
            <p className="font-hand text-2xl text-red">{receiver}</p>
            <p className="pt-2 text-xs">Chut… garde le secret jusqu’au jour J.</p>
          </div>
        </Envelope>
      </div>

      <div className="w-full max-w-sm pt-6">
        <p className="pb-4 text-sm">
          {open ? 'Mémorise ce prénom, puis referme la lettre.' : 'Vérifie que personne ne regarde.'}
        </p>
        {open ? (
          <Button onClick={onDone}>J’ai retenu, refermer et passer</Button>
        ) : (
          <>
            <Button onClick={() => setOpen(true)}>Briser le cachet</Button>
            <button type="button" onClick={onDone} className="pt-4 text-sm font-bold hover:underline">
              Ce n’est pas moi, retour
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}
