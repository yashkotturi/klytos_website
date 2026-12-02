import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** false during pre-rendering and hydration, true afterwards. Avoids hydration mismatches. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
