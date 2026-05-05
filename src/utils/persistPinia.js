const STORAGE_PREFIX = 'mixbyyas:piniastore:'

function safeParse(json) {
  if (!json) return null
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

/**
 * Minimal Pinia persistence plugin.
 * - Persists selected stores to localStorage
 * - Hydrates on first load
 */
export function createLocalStoragePersistPlugin(options = {}) {
  const persistIds = new Set(options.persistIds || ['user', 'squad', 'league'])

  return ({ store }) => {
    if (!persistIds.has(store.$id)) return

    const key = `${STORAGE_PREFIX}${store.$id}`
    const fromStorage = safeParse(localStorage.getItem(key))
    if (fromStorage && typeof fromStorage === 'object') {
      store.$patch(fromStorage)
    }

    store.$subscribe((_mutation, state) => {
      localStorage.setItem(key, JSON.stringify(state))
    })
  }
}
