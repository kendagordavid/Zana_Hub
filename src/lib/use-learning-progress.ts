"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  emptyProgress,
  parseProgress,
  type LearningProgress,
} from "@/lib/learning-progress";

const STORAGE_KEY = "zana-hub:learning-progress";
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedProgress: LearningProgress = emptyProgress;

function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getSnapshot() {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedProgress = parseProgress(raw);
  }
  return cachedProgress;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Learner progress kept in this browser until progress is stored server-side. */
export function useLearningProgress() {
  const progress = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => emptyProgress,
  );

  const update = useCallback(
    (next: (current: LearningProgress) => LearningProgress) => {
      const value = next(getSnapshot());
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      } catch {
        // Storage can be unavailable (private mode); progress stays in memory.
        cachedRaw = JSON.stringify(value);
        cachedProgress = value;
      }
      listeners.forEach((listener) => listener());
    },
    [],
  );

  return { progress, update };
}
