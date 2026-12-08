"use client";

import { useSyncExternalStore } from "react";

let introDone = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  introDone = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** True once the preloader curtain has lifted (or was skipped). */
export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => introDone,
    () => false
  );
}
