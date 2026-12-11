export function getNameError(name, participants) {
  const trimmed = name.trim()
  if (!trimmed) return 'Écris un prénom avant de l’ajouter.'

  const exists = participants.some((p) => p.toLowerCase() === trimmed.toLowerCase())
  if (exists) return `« ${trimmed} » est déjà sur la liste.`

  return ''
}
