import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type SavedContextValue = {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
};

const SavedContext = createContext<SavedContextValue | undefined>(undefined);

// Estado inicial acorde al mockup de "Elementos Guardados"
const INITIAL_SAVED = ['equinacea', 'ginkgo', 'sabila'];

export function SavedProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(INITIAL_SAVED);

  const value = useMemo<SavedContextValue>(
    () => ({
      savedIds,
      isSaved: (id: string) => savedIds.includes(id),
      toggleSaved: (id: string) =>
        setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])),
    }),
    [savedIds]
  );

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) {
    throw new Error('useSaved debe usarse dentro de SavedProvider');
  }
  return ctx;
}
