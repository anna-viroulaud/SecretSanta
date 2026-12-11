/**
 * Vérifie un prénom avant de l'ajouter à la liste.
 *
 * @param {string} name - prénom tapé
 * @param {string[]} participants - prénoms déjà inscrits
 * @returns {string} - message d'erreur, ou '' si le prénom est valide
 */
export function getNameError(name, participants) {
  const trimmed = name.trim()
  if (!trimmed) return 'Écris un prénom avant de l’ajouter.'

  // Comparaison en minuscules : « Lucas » = « lucas »
  const exists = participants.some((p) => p.toLowerCase() === trimmed.toLowerCase())
  if (exists) return `« ${trimmed} » est déjà sur la liste.`

  return ''
}
