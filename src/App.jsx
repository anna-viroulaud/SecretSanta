import { motion } from 'motion/react'

// Composant racine : gèrera la navigation entre les 3 écrans
function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl text-gold"
      >
        Secret Santa 🎅
      </motion.h1>
    </main>
  )
}

export default App
