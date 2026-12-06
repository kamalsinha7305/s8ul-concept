import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false during server render and hydration, true afterwards. */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
