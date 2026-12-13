const STEPS = [
  { number: 1, numeral: 'I', label: 'la liste' },
  { number: 2, numeral: 'II', label: 'le tirage' },
]

export default function Header({ step, onHome }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between p-5 text-pink-light">
      <button type="button" onClick={onHome} aria-label="Retour à l'accueil" className="flex items-center gap-1">
        <span className="font-display text-sm uppercase">Secret</span>
        <span className="font-script text-3xl">Santa</span>
      </button>

      {step === 0 ? (
        <p className="text-xs font-bold uppercase">Noël · 2026</p>
      ) : (
        <ol className="flex items-center gap-3">
          {STEPS.map((item) => (
            <li key={item.number} className={item.number <= step ? 'stamp-edge' : ''}>
              <p
                className={`flex items-center gap-2 border border-pink-light px-2 py-1 ${
                  item.number <= step ? 'bg-cream text-red' : ''
                }`}
              >
                <span className="font-display">{item.numeral}</span>
                <span className={`font-script text-xl ${item.number === step ? '' : 'hidden lg:block'}`}>
                  {item.label}
                </span>
                {item.number < step && <span className="text-xs">✓</span>}
              </p>
            </li>
          ))}
        </ol>
      )}
    </header>
  )
}
