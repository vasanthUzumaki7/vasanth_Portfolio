import { useSyncExternalStore } from "react";

type State = {
  shadow: boolean;
  speaking: boolean;
  project: number | null;
  section: number;
  fontsReady: boolean;
};

const readShadow = () => {
  try {
    return localStorage.getItem("shadow-mode") === "1";
  } catch {
    return false;
  }
};

let state: State = { shadow: readShadow(), speaking: false, project: null, section: 0, fontsReady: false };
const listeners = new Set<() => void>();

export const getState = () => state;

export function setState(patch: Partial<State>) {
  state = { ...state, ...patch };
  if ("shadow" in patch) {
    try {
      localStorage.setItem("shadow-mode", patch.shadow ? "1" : "0");
    } catch {
      /* storage unavailable — mode just won't persist */
    }
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state));
}

// Mutable values read every frame by the 3D scene (no React re-renders).
export const scroll = { progress: 0 };
export const pointer = { x: 0, y: 0 };
