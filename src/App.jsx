import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { drawPairs } from './utils/draw'
import Header from './components/Header'
import Landing from './screens/Landing'
import Setup from './screens/Setup'
import Draw from './screens/Draw'

// Transition commune entre les écrans
const pageTransition = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.25 } },
}

/**
 * Composant racine : garde l'état global (écran courant, participants,
 * tirage, cartes déjà vues), sauvegardé dans le localStorage.
 */
export default function App() {
  const [screen, setScreen] = useLocalStorage('ss-screen', 'home')
  const [participants, setParticipants] = useLocalStorage('ss-participants', [])
  const [pairs, setPairs] = useLocalStorage('ss-pairs', null)
  const [revealed, setRevealed] = useLocalStorage('ss-revealed', [])

  function launchDraw() {
    setPairs(drawPairs(participants))
    setRevealed([])
    setScreen('draw')
  }

  function restart() {
    setPairs(null)
    setRevealed([])
    setScreen('setup')
  }

  // Remonte en haut de page à chaque changement d'écran
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  // Sécurité : si le tirage a disparu, on revient à la saisie
  const current = screen === 'draw' && !pairs ? 'setup' : screen

  if (current === 'home') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key="home" {...pageTransition}>
          <Landing onStart={() => setScreen('setup')} />
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <div className="bg-argyle min-h-svh">
      <Header step={current === 'draw' ? 2 : 1} onHome={() => setScreen('home')} />
      <AnimatePresence mode="wait">
        <motion.div key={current} {...pageTransition}>
          {current === 'setup' ? (
            <Setup
              participants={participants}
              setParticipants={setParticipants}
              onDraw={launchDraw}
              onBack={() => setScreen('home')}
            />
          ) : (
            <Draw
              pairs={pairs}
              revealed={revealed}
              setRevealed={setRevealed}
              onRestart={restart}
              onRedraw={launchDraw}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
