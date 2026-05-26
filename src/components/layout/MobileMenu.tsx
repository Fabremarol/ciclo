'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Home,
  Package,
  Wrench,
  Users,
  Heart,
  User,
  Sun,
  Moon,
  Bike,
  LogIn,
  UserPlus,
  ChevronRight,
} from 'lucide-react';
import { useUIStore } from '@/store/ui-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Productos', href: '/productos', icon: Package },
  { name: 'Servicios', href: '/servicios', icon: Wrench },
  { name: 'Nosotros', href: '/nosotros', icon: Users },
  { name: 'Lista de Deseos', href: '/wishlist', icon: Heart },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu, theme, toggleTheme } = useUIStore();
  const wishlistCount = useWishlistStore((s) => s.getItemCount());

  // Lock body scroll when open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) closeMobileMenu();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen, closeMobileMenu]);

  // TODO: Replace with real auth state
  const isLoggedIn = false;

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={closeMobileMenu}
          />

          {/* Drawer - slides from left */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 z-50 w-[300px] max-w-[85vw] h-full flex flex-col bg-[var(--background)] shadow-2xl lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="flex items-center gap-2.5 group"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary text-white shadow-md shadow-primary/25">
                  <Bike className="w-4 h-4" />
                </div>
                <span className="text-base font-bold tracking-tight text-[var(--foreground)]">
                  Pigo Pérez
                </span>
              </Link>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <div className="space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.2 }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3.5 px-3 py-3 rounded-xl text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-colors group"
                    >
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--surface)] group-hover:bg-primary/10 transition-colors">
                        <link.icon className="w-4.5 h-4.5 text-[var(--muted-foreground)] group-hover:text-primary transition-colors" />
                      </div>
                      <span className="text-sm font-medium flex-1">
                        {link.name}
                      </span>
                      {link.name === 'Lista de Deseos' && wishlistCount > 0 && (
                        <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-bold text-white bg-accent-orange rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-[var(--muted-foreground)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Divider */}
              <div className="my-4 h-px bg-[var(--border-color)]" />

              {/* Theme toggle */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
              >
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3.5 w-full px-3 py-3 rounded-xl text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors group"
                >
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--surface)] group-hover:bg-primary/10 transition-colors">
                    {theme === 'dark' ? (
                      <Sun className="w-4.5 h-4.5 text-[var(--muted-foreground)] group-hover:text-primary transition-colors" />
                    ) : (
                      <Moon className="w-4.5 h-4.5 text-[var(--muted-foreground)] group-hover:text-primary transition-colors" />
                    )}
                  </div>
                  <span className="text-sm font-medium flex-1 text-left">
                    {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
                  </span>
                  {/* Toggle switch visual */}
                  <div
                    className={cn(
                      'w-10 h-5.5 rounded-full transition-colors relative',
                      theme === 'dark' ? 'bg-primary' : 'bg-neutral-300'
                    )}
                  >
                    <div
                      className={cn(
                        'absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow-sm transition-transform duration-200',
                        theme === 'dark'
                          ? 'translate-x-[18px]'
                          : 'translate-x-0.5'
                      )}
                    />
                  </div>
                </button>
              </motion.div>
            </nav>

            {/* User section at bottom */}
            <div className="border-t border-[var(--border-color)] px-3 py-4">
              {isLoggedIn ? (
                <Link
                  href="/cuenta"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3.5 px-3 py-3 rounded-xl text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors group"
                >
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10">
                    <User className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--foreground)] truncate">
                      Mi Cuenta
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Ver perfil y pedidos
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--muted-foreground)]" />
                </Link>
              ) : (
                <div className="space-y-2 px-1">
                  <Link
                    href="/auth/login"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors shadow-md shadow-primary/20"
                  >
                    <LogIn className="w-4 h-4" />
                    Iniciar Sesión
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-[var(--foreground)] border border-[var(--border-color)] rounded-xl hover:bg-[var(--surface)] transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    Crear Cuenta
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
