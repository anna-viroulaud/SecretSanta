import { motion } from 'motion/react'
import WaxSeal from './WaxSeal'

/**
 * Illustration d'accueil (variante 2) : une grande étiquette cadeau
 * suspendue à un ruban, qui se balance doucement. Derrière, trois cartes
 * postales en éventail comme une main de cartes.
 */
export default function HeroTag() {
  return (
    <div className="relative mx-auto aspect-[1/1.1] w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[480px]" aria-hidden>
      {/* Cartes en éventail */}
      {[
        { rot: -22, x: '-30%', cls: 'argyle-sage' },
        { rot: 0, x: '0%', cls: 'bg-bow' },
        { rot: 22, x: '30%', cls: 'stripes-v' },
      ].map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, rotate: 0, x: '0%' }}
          animate={{ opacity: 1, rotate: c.rot, x: c.x }}
          transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 60, damping: 12 }}
          className="absolute bottom-[4%] left-[32%] w-[36%] origin-bottom bg-paper p-1.5 shadow-[0_14px_24px_rgb(0_0_0/0.3)]"
        >
          <div className={`aspect-[3/4] ${c.cls}`} />
        </motion.div>
      ))}

      {/* Ruban + étiquette : pivot en haut, balancement continu */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 60, damping: 10 }}
        className="absolute inset-x-0 top-0 flex justify-center"
      >
        <motion.div
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '50% 0%' }}
          className="flex w-[62%] flex-col items-center"
        >
          {/* Ruban */}
          <span className="h-[14%] min-h-10 w-[3px] rounded-full bg-wax" />
          <svg viewBox="0 0 60 30" className="-mt-1 w-[22%]">
            <path d="M30 15 C18 0 2 4 6 14 C9 22 22 20 30 15Z M30 15 C42 0 58 4 54 14 C51 22 38 20 30 15Z" fill="var(--color-wax)" />
            <circle cx="30" cy="15" r="4" fill="#7d141c" />
          </svg>

          {/* Étiquette */}
          <div
            className="relative -mt-1 w-full bg-paper px-[9%] pt-[22%] pb-[12%] text-burgundy shadow-[0_24px_40px_rgb(0_0_0/0.35)]"
            style={{ clipPath: 'polygon(22% 0, 78% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)' }}
          >
            {/* œillet */}
            <span className="absolute top-[6%] left-1/2 size-[9%] -translate-x-1/2 rounded-full border-[3px] border-wax/70 bg-forest" />

            <p className="text-center text-[10px] font-bold tracking-[0.25em] text-sage uppercase">Gift tag · 2026</p>
            <div className="mt-[10%] space-y-[8%]">
              <p className="flex items-baseline gap-2 border-b border-burgundy/30 pb-1">
                <span className="font-display text-xs font-bold uppercase">À&nbsp;:</span>
                <span className="font-script text-[clamp(28px,8vw,42px)] leading-none text-wax">?</span>
              </p>
              <p className="flex items-baseline gap-2 border-b border-burgundy/30 pb-1">
                <span className="font-display text-xs font-bold uppercase">De&nbsp;:</span>
                <span className="font-hand text-[clamp(11px,3vw,15px)] leading-[2] text-burgundy">Secret Santa</span>
              </p>
            </div>
            <p className="pt-[10%] text-center font-script text-[clamp(22px,6vw,32px)] leading-none">Ne pas ouvrir</p>
            <p className="text-center text-[9px] font-bold tracking-[0.2em] text-burgundy/70 uppercase">avant le 25</p>

            {/* cachet centré sous le texte, sans rien recouvrir */}
            <div className="flex justify-center pt-[6%]">
              <WaxSeal letter="S" size={40} className="rotate-12" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
