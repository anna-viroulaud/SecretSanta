import { useEffect, useState } from 'react'

/**
 * Comme useState, mais la valeur est sauvegardée dans le localStorage
 * pour survivre à un rechargement de la page (bonus du cahier des charges).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
