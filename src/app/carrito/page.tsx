'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShoppingBag,
  ChevronRight,
  Home,
} from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTax, getItemCount, clearCart } =
    useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = getSubtotal();
  const tax = getTax();
  const shippingCost = subtotal >= 50000 ? 0 : 3500;
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal + tax + shippingCost - discount;
  const itemCount = getItemCount();

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === 'pigo10') {
      setCouponApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-dark-deep">
        {/* Breadcrumbs */}
        <div className="bg-white dark:bg-dark border-b border-neutral-200 dark:border-dark-lightest/20">
          <div className="container mx-auto px-4 py-3">
            <nav className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors">
                <Home size={14} />
                Inicio
              </Link>
              <ChevronRight size={14} />
              <span className="text-neutral-800 dark:text-white font-medium">Carrito de Compras</span>
            </nav>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center"
        >
          <div className="w-32 h-32 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-8">
            <ShoppingCart size={56} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-800 dark:text-white mb-4">
            Tu carrito está vacío
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 mb-8 max-w-md">
            Parece que aún no has agregado productos a tu carrito. Explora nuestro catálogo y encuentra lo que necesitas para tu próxima aventura en bicicleta.
          </p>
          <Link
            href="/productos"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            <ShoppingBag size={20} />
            Ver Productos
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-dark-deep">
      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-dark border-b border-neutral-200 dark:border-dark-lightest/20">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <Link href="/" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Home size={14} />
              Inicio
            </Link>
            <ChevronRight size={14} />
            <span className="text-neutral-800 dark:text-white font-medium">Carrito de Compras</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-neutral-800 dark:text-white">
              Tu Carrito de Compras
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 mt-1">
              {itemCount} {itemCount === 1 ? 'producto' : 'productos'}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors"
          >
            Vaciar carrito
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-4 lg:p-6"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <Link href={`/productos/${item.product.slug}`} className="shrink-0">
                      <div className="relative w-20 h-20 lg:w-28 lg:h-28 rounded-lg overflow-hidden bg-neutral-100 dark:bg-dark-light">
                        <Image
                          src={item.product.thumbnail}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/productos/${item.product.slug}`}
                            className="font-semibold text-neutral-800 dark:text-white hover:text-primary dark:hover:text-primary transition-colors line-clamp-2"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                            SKU: {item.product.sku}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-2 text-neutral-400 hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-neutral-200 dark:border-dark-lightest/30 text-neutral-600 dark:text-neutral-300 hover:bg-primary hover:text-white hover:border-primary transition-all"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center font-semibold text-neutral-800 dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-neutral-200 dark:border-dark-lightest/30 text-neutral-600 dark:text-neutral-300 hover:bg-primary hover:text-white hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            {formatPrice(item.product.price)} c/u
                          </p>
                          <p className="font-bold text-neutral-800 dark:text-white">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-dark rounded-xl border border-neutral-200 dark:border-dark-lightest/20 p-6 lg:sticky lg:top-24"
            >
              <h2 className="text-lg font-bold text-neutral-800 dark:text-white mb-6">
                Resumen del Pedido
              </h2>

              {/* Coupon */}
              <div className="mb-6">
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2 block">
                  Código de descuento
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Ingresa tu código"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 bg-neutral-800 dark:bg-dark-lightest hover:bg-neutral-700 dark:hover:bg-dark-lightest/80 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Aplicar
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-sm text-accent-green mt-2">Cupón aplicado: 10% de descuento</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-neutral-100 dark:border-dark-lightest/10 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Subtotal</span>
                  <span className="text-neutral-800 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">IVA (13%)</span>
                  <span className="text-neutral-800 dark:text-white">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Envío</span>
                  <span className={shippingCost === 0 ? 'text-accent-green font-medium' : 'text-neutral-800 dark:text-white'}>
                    {shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}
                  </span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-accent-green">Descuento</span>
                    <span className="text-accent-green">-{formatPrice(discount)}</span>
                  </div>
                )}
                {shippingCost > 0 && (
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">
                    Envío gratis en compras mayores a {formatPrice(50000)}
                  </p>
                )}
                <div className="flex justify-between pt-3 border-t border-neutral-100 dark:border-dark-lightest/10">
                  <span className="font-bold text-neutral-800 dark:text-white">Total</span>
                  <span className="font-bold text-xl text-primary">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <Link
                  href="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25"
                >
                  Proceder al Checkout
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/productos"
                  className="w-full flex items-center justify-center gap-2 border border-neutral-200 dark:border-dark-lightest/30 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-dark-light font-medium py-3.5 rounded-xl transition-all"
                >
                  Continuar Comprando
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
