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
