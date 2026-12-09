import Brand from './Brand'

const STEPS = ['Participants', 'Tirage']

/** En-tête des écrans 2 et 3 : logo, indicateur d'étape, retour accueil. */
export default function Header({ step, onHome }) {
  return (
    <header className="sticky top-0 z-30 border-b border-bow/15 bg-forest/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <button type="button" onClick={onHome} aria-label="Retour à l'accueil">
          <Brand light />
        </button>
        <ol className="flex items-center gap-2 text-xs font-bold sm:gap-3">
          {STEPS.map((label, i) => {
            const n = i + 1
            return (
              <li key={label} className="flex items-center gap-2 sm:gap-3">
                {i > 0 && <span className="h-px w-5 bg-bow/25 sm:w-10" aria-hidden />}
                <span
                  className={`grid size-7 place-items-center rounded-full border font-display transition-colors ${
                    n <= step ? 'border-bow bg-bow text-ink' : 'border-bow/35 text-bow/70'
                  }`}
                >
                  {n}
                </span>
                <span
                  aria-current={n === step ? 'step' : undefined}
                  className={`hidden tracking-[0.12em] uppercase sm:inline ${
                    n === step ? 'text-bow' : 'text-bow/70'
                  }`}
                >
                  {label}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </header>
  )
}
