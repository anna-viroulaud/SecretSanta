import { motion } from 'motion/react'
import NameForm from '../components/participants/NameForm'
import ParticipantList from '../components/participants/ParticipantList'
import BackLink from '../ui/BackLink'

const MIN_PARTICIPANTS = 3

export default function ParticipantsPage({ participants, setParticipants, onDraw, onBack }) {
  const missing = Math.max(0, MIN_PARTICIPANTS - participants.length)
  const canDraw = missing === 0

  function add(name) {
    setParticipants([...participants, name])
  }

  function remove(target) {
    setParticipants(participants.filter((name) => name !== target))
  }

  return (
    <main className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-8 lg:grid-cols-2">
      <section>
        <BackLink onClick={onBack}>Retour à l’accueil</BackLink>
        <p className="pt-6 font-script text-3xl text-pink-light">Chapitre I</p>
        <h1 className="pt-3 font-display text-4xl text-cream uppercase lg:text-6xl">
          Qui est
          <br />
          <span className="font-script text-5xl text-pink-light normal-case lg:text-8xl">invité&nbsp;?</span>
        </h1>
        <p className="max-w-md pt-4 text-cream">
          Ajoutez tous les lutins de la tablée. Il faut au moins trois participants pour que la
          magie opère.
        </p>

        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 1, rotate: -2 }}
          className="mt-8 max-w-md bg-cream p-2 shadow-xl"
        >
          <div className="stripes p-2">
            <div className="flex items-center gap-4 bg-cream p-5">
              <span className="font-script text-5xl text-red">P.S.</span>
              <p className="text-sm">
                Utilisez des surnoms si deux personnes portent le même prénom.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="rounded-3xl bg-cream p-6 shadow-xl">
        <NameForm participants={participants} onAdd={add} />

        <div className="flex items-center justify-between pt-8">
          <h2 className="font-script text-3xl lg:text-4xl">La joyeuse équipe</h2>
          <span className="rounded-full bg-pink-light px-3 py-1 text-xs font-bold">
            {participants.length} lutin{participants.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="pt-5">
          <ParticipantList participants={participants} onRemove={remove} />
        </div>

        <div className="mt-8 border-t border-dashed border-pink-light pt-6">
          <button
            type="button"
            onClick={onDraw}
            disabled={!canDraw}
            className="h-14 w-full rounded-full bg-green font-bold text-pink-light disabled:opacity-50"
          >
            Sceller les enveloppes →
          </button>
          <p className="pt-3 text-center text-sm">
            {canDraw
              ? 'Tout le monde est là, place au tirage !'
              : `Encore ${missing} participant${missing > 1 ? 's' : ''} minimum`}
          </p>
        </div>
      </section>
    </main>
  )
}
