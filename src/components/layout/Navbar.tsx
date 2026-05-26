'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Bike,
  LogOut,
  Settings,
  Package,
} from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useUIStore } from '@/store/ui-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Productos', href: '/productos' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Nosotros', href: '/nosotros' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { theme, toggleTheme, toggleMobileMenu, toggleSearch } = useUIStore();
  const cartItemCount = useCartStore((s) => s.getItemCount());
  const wishlistItemCount = useWishlistStore((s) => s.getItemCount());
  const openCart = useCartStore((s) => s.openCart);

  // Hydration guard
  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply theme class on mount
  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  }, [theme, mounted]);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // TODO: Replace with real auth state
  const isLoggedIn = false;
  const userName = 'Usuario';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[var(--header-bg)] backdrop-blur-xl shadow-lg border-b border-[var(--header-border)]'
          : 'bg-transparent'
      )}
    >
      {/* Top promotional bar */}
      <div className="bg-dark-deep text-white text-xs text-center py-1.5 px-4 hidden sm:block">
        <p className="tracking-wide">
          Env&iacute;o gratis en compras mayores a &#8353;50,000 &bull; Costa Rica
        </p>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
              aria-label="Abrir menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white shadow-md shadow-primary/25 group-hover:shadow-lg group-hover:shadow-primary/35 transition-all duration-300 group-hover:scale-105">
                <Bike className="w-5 h-5" />
              </div>
              <div className="flex flex-col -space-y-0.5">
                <span className="text-lg font-bold tracking-tight text-[var(--foreground)] group-hover:text-primary transition-colors">
                  Pigo P&eacute;rez
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted-foreground)] hidden sm:block">
                  Cycling Store
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:text-primary transition-colors duration-200 rounded-lg hover:bg-[var(--surface)] group"
              >
                {link.name}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-5" />
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search button */}
            <button
              onClick={toggleSearch}
              className="p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-all duration-200"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-all duration-200"
              aria-label="Cambiar tema"
            >
              {mounted && theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-all duration-200 hidden sm:flex"
              aria-label="Lista de deseos"
            >
              <Heart className="w-5 h-5" />
              {mounted && wishlistItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4.5 h-4.5 min-w-[18px] text-[10px] font-bold text-white bg-accent-orange rounded-full shadow-sm">
                  {wishlistItemCount > 99 ? '99+' : wishlistItemCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-all duration-200"
              aria-label="Carrito de compras"
            >
              <ShoppingBag className="w-5 h-5" />
              {mounted && cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4.5 h-4.5 min-w-[18px] text-[10px] font-bold text-white bg-primary rounded-full shadow-sm animate-[pulse_2s_ease-in-out_1]">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </button>

            {/* User dropdown */}
            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 p-2 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface)] hover:text-primary transition-all duration-200"
                aria-label="Menu de usuario"
              >
                <User className="w-5 h-5" />
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    userMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              {/* Dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 py-2 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] shadow-xl animate-slideDown z-50">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-3 border-b border-[var(--border)]">
                        <p className="text-sm font-semibold text-[var(--foreground)]">
                          {userName}
                        </p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                          Mi cuenta
                        </p>
                      </div>
                      <Link
                        href="/cuenta"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                      >
                        <User className="w-4 h-4 text-[var(--muted-foreground)]" />
                        Mi Perfil
                      </Link>
                      <Link
                        href="/cuenta/pedidos"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                      >
                        <Package className="w-4 h-4 text-[var(--muted-foreground)]" />
                        Mis Pedidos
                      </Link>
                      <Link
                        href="/cuenta/configuracion"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                      >
                        <Settings className="w-4 h-4 text-[var(--muted-foreground)]" />
                        Configuraci&oacute;n
                      </Link>
                      <div className="my-1 border-t border-[var(--border)]" />
                      <button
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-accent-orange hover:bg-[var(--surface)] transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Cerrar Sesi&oacute;n
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-3 border-b border-[var(--border)]">
                        <p className="text-sm font-semibold text-[var(--foreground)]">
                          Bienvenido
                        </p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                          Inicia sesi&oacute;n para continuar
                        </p>
                      </div>
                      <div className="p-3 space-y-2">
                        <Link
                          href="/auth/login"
                          onClick={() => setUserMenuOpen(false)}
                          className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
                        >
                          Iniciar Sesi&oacute;n
                        </Link>
                        <Link
                          href="/auth/register"
                          onClick={() => setUserMenuOpen(false)}
                          className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors"
                        >
                          Crear Cuenta
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
