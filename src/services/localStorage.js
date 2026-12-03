import { useEffect, useState } from 'react'

export function usePersistentState(key, fallback, validate = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return fallback
      const parsed = JSON.parse(raw)
      if (!validate(parsed)) {
        console.error(`Données locales invalides pour « ${key} »; les valeurs initiales seront utilisées.`)
        return fallback
      }
      return parsed
    } catch (error) {
      console.error(`Impossible de lire les données locales « ${key} ».`, error)
      return fallback
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Impossible d’enregistrer les données locales « ${key} ».`, error)
    }
  }, [key, value])

  return [value, setValue]
}

export function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function getLocalDate() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function formatMoney(amount) {
  return `${new Intl.NumberFormat('fr-FR').format(amount)} DH`
}
