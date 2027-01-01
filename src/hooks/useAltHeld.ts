import { useSyncExternalStore } from 'react';

let isAltHeld = false;

const listeners = new Set<() => void>();

const setAltHeld = (next: boolean) => {
  if (isAltHeld === next) return;

  isAltHeld = next;
  listeners.forEach((listener) => listener());
};

const handleKey = (event: KeyboardEvent) => {
  // Alt alone would move focus to the browser menu on Windows
  if (event.key === 'Alt') {
    event.preventDefault();
  }

  setAltHeld(event.altKey);
};

const release = () => setAltHeld(false);

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) {
    window.addEventListener('keydown', handleKey);
    window.addEventListener('keyup', handleKey);
    window.addEventListener('blur', release);
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0) {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('keyup', handleKey);
      window.removeEventListener('blur', release);
      isAltHeld = false;
    }
  };
};

const getSnapshot = () => isAltHeld;

export const useAltHeld = () => useSyncExternalStore(subscribe, getSnapshot);
