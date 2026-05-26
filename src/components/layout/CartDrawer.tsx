'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTax,
    getTotal,
    getItemCount,
  } = useCartStore();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeCart();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 w-full max-w-md h-full flex flex-col bg-[var(--background)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-[var(--foreground)]">
                  Carrito
                </h2>
                {getItemCount() > 0 && (
                  <span className="flex items-center justify-center min-w-[22px] h-5.5 px-1.5 text-[11px] font-bold text-white bg-primary rounded-full">
                    {getItemCount()}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                aria-label="Cerrar carrito"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-[var(--surface)] mb-5">
                  <ShoppingBag className="w-9 h-9 text-[var(--muted-foreground)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                  Tu carrito está vacío
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-6 max-w-[260px]">
                  Explora nuestros productos y encuentra la bicicleta o accesorio
                  perfecto para ti.
                </p>
                <Link
                  href="/productos"
                  onClick={closeCart}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors shadow-md shadow-primary/20"
                >
                  Ver Productos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 80 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-4 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-color)]"
                  >
                    {/* Product image */}
                    <div className="relative w-20 h-20 rounded-lg bg-[var(--surface-alt)] overflow-hidden shrink-0">
                      {item.product.thumbnail ? (
                        <Image
                          src={item.product.thumbnail}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="w-6 h-6 text-[var(--muted-foreground)]" />
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[var(--foreground)] truncate pr-6">
                        {item.product.name}
                      </h4>
                      <p className="text-sm font-bold text-primary mt-1">
                        {formatPrice(item.product.price)}
                      </p>

                      {/* Quantity controls */}
                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center gap-0.5">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="flex items-center justify-center w-7 h-7 rounded-md bg-[var(--background)] border border-[var(--border-color)] text-[var(--foreground)] hover:border-primary hover:text-primary transition-colors"
                            aria-label="Reducir cantidad"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-[var(--foreground)]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="flex items-center justify-center w-7 h-7 rounded-md bg-[var(--background)] border border-[var(--border-color)] text-[var(--foreground)] hover:border-primary hover:text-primary transition-colors"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1.5 rounded-md text-[var(--muted-foreground)] hover:text-accent-orange hover:bg-accent-orange/10 transition-colors"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Summary + Actions */}
            {items.length > 0 && (
              <div className="border-t border-[var(--border-color)] px-5 py-4 space-y-3">
                {/* Pricing breakdown */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted-foreground)]">
                      Subtotal
                    </span>
                    <span className="font-medium text-[var(--foreground)]">
                      {formatPrice(getSubtotal())}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted-foreground)]">
                      IVA (13%)
                    </span>
                    <span className="font-medium text-[var(--foreground)]">
                      {formatPrice(getTax())}
                    </span>
                  </div>
                  <div className="h-px bg-[var(--border-color)]" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[var(--foreground)]">
                      Total
                    </span>
                    <span className="text-lg font-bold text-primary">
                      {formatPrice(getTotal())}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/carrito"
                    onClick={closeCart}
                    className="flex items-center justify-center px-4 py-3 text-sm font-semibold text-[var(--foreground)] border border-[var(--border-color)] rounded-xl hover:bg-[var(--surface)] transition-colors"
                  >
                    Ver Carrito
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark transition-colors shadow-md shadow-primary/20"
                  >
                    Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
