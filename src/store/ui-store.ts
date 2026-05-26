import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIStore {
  theme: 'light' | 'dark';
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleSearch: () => void;
  closeSearch: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      theme: 'light',
      isMobileMenuOpen: false,
      isSearchOpen: false,

      toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
        }
      },

      setTheme: (theme) => {
        set({ theme });
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', theme === 'dark');
        }
      },

      toggleMobileMenu: () => set({ isMobileMenuOpen: !get().isMobileMenuOpen }),
      closeMobileMenu: () => set({ isMobileMenuOpen: false }),
      toggleSearch: () => set({ isSearchOpen: !get().isSearchOpen }),
      closeSearch: () => set({ isSearchOpen: false }),
    }),
    {
      name: 'pigo-perez-ui',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
