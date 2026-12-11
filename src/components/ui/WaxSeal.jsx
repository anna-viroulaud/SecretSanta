export default function WaxSeal({ letter = 'S', size = 56, className = '' }) {
  return (
    <span
      className={`wax-seal grid shrink-0 place-items-center rounded-full font-script text-bow shadow-md ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.55,
      }}
      aria-hidden
    >
      <span className="leading-none">{letter}</span>
    </span>
  )
}
