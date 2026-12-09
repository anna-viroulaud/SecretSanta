/** Logo : petit nœud rose + nom de l'app (titre en capitales, « Santa » en script). */
export default function Brand({ light = false }) {
  return (
    <div className={`flex items-baseline gap-1 ${light ? 'text-bow' : 'text-burgundy'}`}>
      <span className="font-display text-sm font-semibold tracking-[0.18em] uppercase">Secret</span>
      <span className="font-script text-3xl leading-none">Santa</span>
    </div>
  )
}
