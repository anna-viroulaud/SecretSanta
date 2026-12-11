/** Cachet de cire rouge avec une initiale en calligraphie. */
export default function WaxSeal({ letter = 'S', size = 56, className = '' }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-script text-[#f3c9c4] shadow-[0_4px_8px_rgb(60_0_0/0.35),inset_0_-4px_8px_rgb(0_0_0/0.3),inset_0_3px_6px_rgb(255_255_255/0.25)] ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.55,
        background: 'radial-gradient(circle at 35% 30%, #c43a40, var(--color-wax) 55%, #6a0f16)',
        // contour irrégulier de cire écrasée
        borderRadius: '48% 52% 50% 50% / 52% 48% 52% 48%',
      }}
      aria-hidden
    >
      <span className="leading-none">{letter}</span>
    </span>
  )
}
