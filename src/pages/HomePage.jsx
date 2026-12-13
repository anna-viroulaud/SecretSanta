import { motion } from 'motion/react'
import HeroTag from '../components/brand/HeroTag'
import HowTo from '../components/brand/HowTo'
import Button from '../ui/Button'

export default function HomePage({ onStart }) {
  return (
    <div className="text-pink-light">
      <main className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 lg:min-h-screen lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h1 className="font-display text-5xl text-cream uppercase lg:text-8xl">
            Merry
            <br />
            Secret,
          </h1>
          <p className="font-script text-7xl lg:text-9xl">Santa</p>

          <p className="mt-6 max-w-md text-cream">
            Tirez au sort qui offre à qui, puis passez le téléphone autour de la table : chacun
            ouvre sa lettre en secret.
          </p>

          <div className="mt-8 max-w-sm">
            <Button onClick={onStart}>Commencer le tirage</Button>
            <a href="#comment" className="mt-4 inline-block text-sm font-bold underline">
              Comment ça marche ?
            </a>
          </div>
        </motion.div>

        <HeroTag />
      </main>

      <HowTo onStart={onStart} />

      <footer className="mx-auto flex max-w-6xl justify-between border-t border-green-light px-5 py-4 text-xs font-bold uppercase">
        <span>Peace, light & gifts</span>
        <span>css-wrapped-2026</span>
      </footer>
    </div>
  )
}
