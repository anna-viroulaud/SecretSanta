import { motion } from 'motion/react'
import WaxSeal from '../../ui/WaxSeal'

export default function EnvelopeCard({ name, index, done, onOpen }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ouvrir l'enveloppe de ${name}`}
        className={`relative h-60 w-full overflow-hidden rounded-md bg-pink text-left shadow-xl ${done ? 'opacity-60' : ''}`}
      >
        <div
          className="absolute top-0 h-36 w-full bg-pink-dark"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        <div className="absolute top-30 flex w-full justify-center">
          <WaxSeal letter={done ? '✓' : name[0].toUpperCase()} />
        </div>
        <div className="absolute bottom-4 left-5">
          <p className="text-xs font-bold text-burgundy uppercase">{done ? 'Déjà lue' : 'Pour'}</p>
          <p className="font-script text-4xl text-brown">{name}</p>
        </div>
      </button>
    </motion.li>
  )
}
