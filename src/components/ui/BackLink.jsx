export default function BackLink({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-pink-light px-4 py-2 text-sm font-bold text-pink-light hover:bg-green-light"
    >
      ← {children}
    </button>
  )
}
