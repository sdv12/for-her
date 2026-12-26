"use client";

import { useSyncExternalStore } from "react";
import { EMPTY, type RpgState } from "./progreso";

/* Progreso de Medical RPG en el navegador, aparte de la base de For her (no toca forher:db:v1). */

const KEY = "forher:rpg:v1";
let cache: RpgState | null = null;
const listeners = new Set<() => void>();

function load(): RpgState {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as RpgState) : null;
    cache = parsed?.v === 1 ? { ...EMPTY, ...parsed } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    l();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useRpg(): RpgState | null {
  return useSyncExternalStore(subscribe, load, () => null);
}

export function updateRpg(fn: (s: RpgState) => RpgState) {
  cache = fn(load());
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Sin storage: dura hasta recargar.
  }
  for (const l of listeners) l();
}

export function resetRpg() {
  updateRpg(() => EMPTY);
}
