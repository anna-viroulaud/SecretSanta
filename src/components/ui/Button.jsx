export default function Button({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-14 w-full rounded-full bg-pink-light font-bold text-brown shadow-xl hover:bg-cream"
    >
      {children} →
    </button>
  )
}
