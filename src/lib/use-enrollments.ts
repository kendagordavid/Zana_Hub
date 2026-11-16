"use client";

import { useCallback, useSyncExternalStore } from "react";
import { addEnrollment, parseEnrollments, type Enrollment } from "@/lib/enrollments";

const STORAGE_KEY = "zana-hub:enrollments";
const EMPTY: Enrollment[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedList: Enrollment[] = EMPTY;

function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedRaw;
  }
}

function getSnapshot() {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedList = parseEnrollments(raw);
  }
  return cachedList;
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

/**
 * Course enrollments kept in this browser.
 * TODO: save to the database (and confirm payment) once DATABASE_URL and a
 * payment provider such as M-Pesa Daraja are connected.
 */
export function useEnrollments() {
  const enrollments = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const enroll = useCallback((enrollment: Enrollment) => {
    const value = JSON.stringify(addEnrollment(getSnapshot(), enrollment));
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage unavailable (private mode): keep it for this visit only.
      cachedRaw = value;
      cachedList = parseEnrollments(value);
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { enrollments, enroll };
}
