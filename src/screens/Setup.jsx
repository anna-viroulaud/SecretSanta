import { motion } from 'motion/react'
import arrowIcon from '../assets/arrow.svg'
import NameForm from '../components/NameForm'
import ParticipantList from '../components/ParticipantList'
import BackLink from '../components/ui/BackLink'

const MIN_PARTICIPANTS = 3

/**
 * Écran 2 : saisie des participants.
 * Mobile : tout empilé. Ordinateur : intro + conseil à gauche, formulaire à droite.
 */
export default function Setup({ participants, setParticipants, onDraw, onBack }) {
  const missing = Math.max(0, MIN_PARTICIPANTS - participants.length)
  const canDraw = missing === 0

  function add(name) {
    setParticipants([...participants, name])
  }

  function remove(target) {
    setParticipants(participants.filter((p) => p !== target))
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:px-8 md:py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      {/* Colonne gauche : intro + conseil */}
      <section className="lg:sticky lg:top-8 lg:self-start">
        <BackLink onClick={onBack}>Retour à l’accueil</BackLink>
        <p className="pt-6 font-script text-3xl leading-none text-bow">Chapitre I</p>
        <h1 className="pt-3 font-display text-[clamp(38px,8vw,64px)] leading-[0.95] font-medium text-paper uppercase">
          Qui est
          <br />
          <span className="font-script text-[1.35em] normal-case text-bow">invité&nbsp;?</span>
        </h1>
        <p className="max-w-md pt-4 text-[15px] leading-7 text-paper/80">
          Ajoutez tous les lutins de la tablée. Il faut au moins trois participants pour que la
          magie opère.
        </p>

        {/* Carte postale « conseil » */}
        <motion.div
          initial={{ rotate: 0, opacity: 0, y: 20 }}
          animate={{ rotate: -2, opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="mt-8 max-w-md bg-paper p-2 shadow-[0_16px_30px_rgb(59_16_21/0.15)]"
        >
          <div className="stripes p-2">
            <div className="bg-paper-texture flex gap-4 p-5">
              <span className="font-script text-5xl leading-none text-wax">P.S.</span>
              <p className="text-sm leading-6 text-burgundy/80">
                Utilisez des surnoms si deux personnes portent le même prénom.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Colonne droite : formulaire + liste */}
      <section className="bg-paper-texture rounded-[28px] border border-burgundy/10 p-5 shadow-[0_24px_50px_rgb(59_16_21/0.14)] sm:p-8">
        <NameForm participants={participants} onAdd={add} />

        <div className="flex items-baseline justify-between pt-8">
          <h2 className="font-script text-4xl leading-none">La joyeuse équipe</h2>
          <span className="rounded-full bg-bow px-3 py-1 text-xs font-bold">
            {participants.length} lutin{participants.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="pt-5">
          <ParticipantList participants={participants} onRemove={remove} />
        </div>

        <div className="mt-8 border-t border-dashed border-burgundy/20 pt-6">
          <motion.button
            type="button"
            onClick={onDraw}
            disabled={!canDraw}
            whileHover={canDraw ? { scale: 1.02 } : undefined}
            whileTap={canDraw ? { scale: 0.97 } : undefined}
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-6 font-bold text-bow transition-colors disabled:cursor-not-allowed disabled:bg-burgundy/15 disabled:text-burgundy/70"
          >
            Sceller les enveloppes
            <img src={arrowIcon} alt="" width="20" height="20" className={canDraw ? '' : 'opacity-40 invert'} />
          </motion.button>
          <p className="pt-3 text-center text-sm text-burgundy/70">
            {canDraw
              ? 'Tout le monde est là, place au tirage !'
              : `Encore ${missing} participant${missing > 1 ? 's' : ''} minimum`}
          </p>
        </div>
      </section>
    </main>
  )
}
