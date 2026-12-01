"use client";

import {
  useCallback,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from "react";

const listeners = new Map<string, Set<() => void>>();

function serialize<T>(value: T): string {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) {
    throw new Error("The value cannot be saved in localStorage.");
  }
  return serialized;
}

function subscribe(key: string, callback: () => void) {
  let keyListeners = listeners.get(key);
  if (!keyListeners) {
    keyListeners = new Set();
    listeners.set(key, keyListeners);
  }
  keyListeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener("storage", handleStorage);
    keyListeners.delete(callback);
    if (keyListeners.size === 0) {
      listeners.delete(key);
    }
  };
}

function readValue<T>(key: string, initialValue: T): T {
  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue === null ? initialValue : (JSON.parse(storedValue) as T);
  } catch (error) {
    console.error(`Could not read localStorage key "${key}".`, error);
    return initialValue;
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key) ?? serialize(initialValue);
    } catch (error) {
      console.error(`Could not read localStorage key "${key}".`, error);
      return serialize(initialValue);
    }
  }, [initialValue, key]);

  const getServerSnapshot = useCallback(
    () => serialize(initialValue),
    [initialValue],
  );
  const subscribeToKey = useCallback(
    (callback: () => void) => subscribe(key, callback),
    [key],
  );

  const storedValue = useSyncExternalStore(
    subscribeToKey,
    getSnapshot,
    getServerSnapshot,
  );

  let value: T;
  try {
    value = JSON.parse(storedValue) as T;
  } catch (error) {
    console.error(`Could not parse localStorage key "${key}".`, error);
    value = initialValue;
  }

  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (nextValue) => {
      const valueToStore =
        typeof nextValue === "function"
          ? (nextValue as (previousValue: T) => T)(
              readValue(key, initialValue),
            )
          : nextValue;

      try {
        window.localStorage.setItem(key, serialize(valueToStore));
        listeners.get(key)?.forEach((listener) => listener());
      } catch (error) {
        console.error(`Could not save localStorage key "${key}".`, error);
      }
    },
    [initialValue, key],
  );

  return [value, setValue];
}
