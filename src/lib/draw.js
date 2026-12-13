export function drawPairs(names) {
  const shuffled = [...names]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const name = shuffled[i]
    shuffled[i] = shuffled[j]
    shuffled[j] = name
  }

  const pairs = {}
  shuffled.forEach((giver, i) => {
    const nextPerson = shuffled[i + 1] ?? shuffled[0]
    pairs[giver] = nextPerson
  })
  return pairs
}
