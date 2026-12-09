/** Lien « ← Retour » utilisé en haut des écrans 2 et 3. */
export default function BackLink({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-full border border-bow/30 bg-white/5 px-4 py-2 text-sm font-bold text-bow transition-colors hover:border-bow/70 hover:bg-white/10"
    >
      <span aria-hidden className="transition-transform group-hover:-translate-x-1">
        ←
      </span>
      {children}
    </button>
  )
}
