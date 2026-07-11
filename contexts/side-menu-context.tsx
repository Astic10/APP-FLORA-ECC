import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type SideMenuContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const SideMenuContext = createContext<SideMenuContextValue | undefined>(undefined);

export function SideMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [isOpen]
  );

  return <SideMenuContext.Provider value={value}>{children}</SideMenuContext.Provider>;
}

export function useSideMenu() {
  const ctx = useContext(SideMenuContext);
  if (!ctx) {
    throw new Error('useSideMenu debe usarse dentro de SideMenuProvider');
  }
  return ctx;
}
