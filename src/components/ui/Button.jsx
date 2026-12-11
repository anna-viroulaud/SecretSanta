import { motion } from 'motion/react'
import arrowIcon from '../../assets/arrow.svg'

export default function Button({ onClick, children }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="group flex h-14 w-full items-center justify-center gap-3 rounded-full bg-bow px-8 font-bold text-ink shadow-xl transition-colors hover:bg-paper"
    >
      {children}
      <img src={arrowIcon} alt="" width="20" height="20" className="invert transition-transform group-hover:translate-x-1" />
    </motion.button>
  )
}
