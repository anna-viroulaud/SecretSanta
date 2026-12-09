/**
 * Tirage au sort du Secret Santa.
 *
 * On mélange la liste (Fisher-Yates), puis chaque personne offre à la
 * suivante, la dernière offrant à la première. Avec au moins 2 personnes,
 * ce cycle garantit que personne ne s'offre de cadeau à lui-même.
 *
 * @param {string[]} names - prénoms des participants (au moins 3)
 * @returns {Record<string, string>} - { donneur: receveur }
 */
export function drawPairs(names) {
  const shuffled = [...names]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  const pairs = {}
  shuffled.forEach((giver, i) => {
    pairs[giver] = shuffled[(i + 1) % shuffled.length]
  })
  return pairs
}
