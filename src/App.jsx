import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { drawPairs } from './lib/draw'
import Header from './components/brand/Header'
import HomePage from './pages/HomePage'
import ParticipantsPage from './pages/ParticipantsPage'
import DrawPage from './pages/DrawPage'

const STEPS = { home: 0, setup: 1, draw: 2 }

const pageTransition = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.25 } },
}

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

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  const current = screen === 'draw' && !pairs ? 'setup' : screen

  return (
    <div className="bg-argyle min-h-svh">
      <Header step={STEPS[current]} onHome={() => setScreen('home')} />
      <AnimatePresence mode="wait">
        <motion.div key={current} {...pageTransition}>
          {current === 'home' && <HomePage onStart={() => setScreen('setup')} />}
          {current === 'setup' && (
            <ParticipantsPage
              participants={participants}
              setParticipants={setParticipants}
              onDraw={launchDraw}
              onBack={() => setScreen('home')}
            />
          )}
          {current === 'draw' && (
            <DrawPage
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
