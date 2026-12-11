import { motion } from 'motion/react'
import WaxSeal from './ui/WaxSeal'

// Petites inclinaisons qui se répètent toutes les 3 enveloppes
const ROTATIONS = [-1.5, 1, -0.5]

/** Enveloppe d'un participant dans la grille (`done` = lettre déjà lue). */
export default function EnvelopeCard({ name, index, done, onOpen }) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 40, rotate: 0 },
        show: { opacity: 1, y: 0, rotate: ROTATIONS[index % 3] },
      }}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        whileHover={{ y: -6, rotate: 0 }}
        whileTap={{ scale: 0.97 }}
        aria-label={`Ouvrir l'enveloppe de ${name}`}
        className={`relative block aspect-[10/7] w-full overflow-hidden rounded-md text-left shadow-[0_16px_30px_rgb(60_10_20/0.2)] transition-opacity ${
          done ? 'opacity-60' : ''
        }`}
      >
        <span className="absolute inset-0 bg-envelope" />
        <span
          className="absolute inset-x-0 top-0 h-[58%] bg-envelope-dark"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        <span className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2">
          {done ? (
            <span className="grid size-12 place-items-center rounded-full bg-paper text-xl text-wax shadow">✓</span>
          ) : (
            <WaxSeal letter={name[0].toUpperCase()} size={52} />
          )}
        </span>
        <span className="absolute inset-x-0 bottom-0 px-5 pb-4">
          <span className="block text-[10px] font-bold tracking-[0.2em] text-burgundy/75 uppercase">
            {done ? 'Déjà lue' : 'Pour'}
          </span>
          <span className="block truncate font-script text-4xl leading-tight text-ink">{name}</span>
        </span>
      </motion.button>
    </motion.li>
  )
}
