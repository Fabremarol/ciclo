'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Clock, TrendingUp, ArrowRight, Bike } from 'lucide-react';
import { useUIStore } from '@/store/ui-store';

const recentSearches = [
  'Bicicleta de montaña',
  'Casco ciclismo',
  'Luces LED',
  'Guantes',
  'Cadena Shimano',
];

const popularCategories = [
  { name: 'Bicicletas MTB', href: '/productos?categoria=mtb', emoji: '' },
  { name: 'Bicicletas de Ruta', href: '/productos?categoria=ruta', emoji: '' },
  { name: 'Accesorios', href: '/productos?categoria=accesorios', emoji: '' },
  { name: 'Cascos', href: '/productos?categoria=cascos', emoji: '' },
  { name: 'Repuestos', href: '/productos?categoria=repuestos', emoji: '' },
  { name: 'Ropa Ciclismo', href: '/productos?categoria=ropa', emoji: '' },
];

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when overlay opens
  useEffect(() => {
    if (isSearchOpen) {
      // Short delay to let the animation start before focusing
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) closeSearch();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isSearchOpen, closeSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      closeSearch();
      // Navigate to search results - in a real app, use router.push
      window.location.href = `/productos?buscar=${encodeURIComponent(query.trim())}`;
    }
  };

  const handleRecentClick = (term: string) => {
    setQuery(term);
    closeSearch();
    window.location.href = `/productos?buscar=${encodeURIComponent(term)}`;
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col"
        >
          {/* Background overlay */}
          <div
            className="absolute inset-0 bg-[var(--background)]/95 backdrop-blur-xl"
            onClick={closeSearch}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto px-4 pt-24 sm:pt-32">
            {/* Close button */}
            <button
              onClick={closeSearch}
              className="absolute top-6 right-4 p-2.5 rounded-xl text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
              aria-label="Cerrar búsqueda"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Search input */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="w-full"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[var(--muted-foreground)]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar productos, categorías, marcas..."
                  className="w-full pl-14 pr-14 py-5 text-lg bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-lg"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </form>

              {/* Keyboard hint */}
              <p className="text-center text-xs text-[var(--muted-foreground)] mt-3">
                Presiona{' '}
                <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-[var(--surface)] border border-[var(--border-color)] rounded">
                  ESC
                </kbd>{' '}
                para cerrar
              </p>
            </motion.div>

            {/* Recent searches */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="w-full mt-8"
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-[var(--muted-foreground)]" />
                <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                  Búsquedas recientes
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleRecentClick(term)}
                    className="px-4 py-2 text-sm text-[var(--foreground)] bg-[var(--surface)] border border-[var(--border-color)] rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Popular categories */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="w-full mt-8"
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-[var(--muted-foreground)]" />
                <h3 className="text-sm font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                  Categorías populares
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {popularCategories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={closeSearch}
                    className="group flex items-center gap-3 p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] hover:border-primary/40 hover:bg-primary/5 transition-all"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                      <Bike className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-primary transition-colors">
                      {cat.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 ml-auto text-[var(--muted-foreground)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
