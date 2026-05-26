'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingCart, Star, ExternalLink } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, cn, getDiscountPercentage } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';
import toast from 'react-hot-toast';

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductQuickView({
  product,
  isOpen,
  onClose,
}: ProductQuickViewProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return null;

  const isOutOfStock = product.stock === 0;
  const hasDiscount =
    product.compare_price !== null && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? getDiscountPercentage(product.price, product.compare_price!)
    : 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product, quantity);
    toast.success(`${product.name} (x${quantity}) agregado al carrito`, {
      style: {
        background: '#1B2838',
        color: '#fff',
        borderRadius: '8px',
      },
      iconTheme: {
        primary: '#00B4D8',
        secondary: '#fff',
      },
    });
    setQuantity(1);
    onClose();
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((q) => q + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const renderStars = (rating: number) => (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < Math.floor(rating)
              ? 'fill-amber-400 text-amber-400'
              : i < rating
                ? 'fill-amber-400/50 text-amber-400'
                : 'fill-neutral-200 text-neutral-200 dark:fill-neutral-700 dark:text-neutral-700'
          )}
        />
      ))}
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={cn(
              'fixed inset-4 z-50 m-auto flex max-h-[90vh] max-w-4xl',
              'overflow-hidden rounded-2xl bg-white shadow-2xl',
              'dark:bg-dark-deep',
              'md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2',
              'md:h-auto md:w-full'
            )}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className={cn(
                'absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full',
                'bg-neutral-100 text-neutral-600 transition-colors',
                'hover:bg-neutral-200 hover:text-neutral-900',
                'dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-white'
              )}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col overflow-y-auto md:flex-row">
              {/* Image Gallery */}
              <div className="flex flex-col md:w-1/2">
                {/* Main Image */}
                <div className="relative aspect-square bg-neutral-100 dark:bg-dark">
                  <Image
                    src={product.images[selectedImage] || product.thumbnail}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Discount Badge */}
                  {hasDiscount && (
                    <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-sm font-bold text-white shadow-lg">
                      -{discountPercent}%
                    </span>
                  )}
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex gap-2 p-4">
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={cn(
                          'relative h-16 w-16 shrink-0 overflow-hidden rounded-lg',
                          'border-2 transition-all',
                          selectedImage === i
                            ? 'border-primary shadow-md'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        )}
                      >
                        <Image
                          src={img}
                          alt={`${product.name} - ${i + 1}`}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="flex flex-1 flex-col p-6 md:w-1/2 md:p-8">
                {/* Brand */}
                {product.brand && (
                  <span className="mb-1 text-xs font-medium uppercase tracking-wider text-primary dark:text-primary-light">
                    {product.brand.name}
                  </span>
                )}

                {/* Name */}
                <h2 className="mb-3 text-xl font-bold text-neutral-900 dark:text-white md:text-2xl">
                  {product.name}
                </h2>

                {/* Rating */}
                {product.average_rating !== undefined &&
                  product.review_count !== undefined && (
                    <div className="mb-4 flex items-center gap-2">
                      {renderStars(product.average_rating)}
                      <span className="text-sm text-neutral-500 dark:text-neutral-400">
                        {product.average_rating.toFixed(1)} ({product.review_count}{' '}
                        {product.review_count === 1 ? 'resena' : 'resenas'})
                      </span>
                    </div>
                  )}

                {/* Price */}
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {formatPrice(product.price)}
                  </span>
                  {hasDiscount && (
                    <span className="text-lg text-neutral-400 line-through dark:text-neutral-500">
                      {formatPrice(product.compare_price!)}
                    </span>
                  )}
                  {hasDiscount && (
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600 dark:bg-red-900/30 dark:text-red-400">
                      Ahorras {formatPrice(product.compare_price! - product.price)}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mb-6 line-clamp-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {product.description}
                </p>

                {/* Stock */}
                <div className="mb-6">
                  {isOutOfStock ? (
                    <span className="text-sm font-medium text-red-500">
                      Producto agotado
                    </span>
                  ) : product.stock <= 5 ? (
                    <span className="text-sm font-medium text-amber-500">
                      Solo quedan {product.stock} unidades
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-accent-green">
                      En stock
                    </span>
                  )}
                </div>

                {/* Quantity Selector */}
                {!isOutOfStock && (
                  <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Cantidad
                    </label>
                    <div className="inline-flex items-center overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-700">
                      <button
                        onClick={decrementQuantity}
                        disabled={quantity <= 1}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center transition-colors',
                          'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-dark',
                          'disabled:cursor-not-allowed disabled:opacity-40'
                        )}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex h-10 w-12 items-center justify-center border-x border-neutral-200 text-sm font-semibold text-neutral-900 dark:border-neutral-700 dark:text-white">
                        {quantity}
                      </span>
                      <button
                        onClick={incrementQuantity}
                        disabled={quantity >= product.stock}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center transition-colors',
                          'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-dark',
                          'disabled:cursor-not-allowed disabled:opacity-40'
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-auto flex flex-col gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl px-6 py-3',
                      'text-sm font-bold uppercase tracking-wide',
                      'transition-all duration-200',
                      isOutOfStock
                        ? 'cursor-not-allowed bg-neutral-300 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-600'
                        : 'bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]'
                    )}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    {isOutOfStock ? 'Agotado' : 'Agregar al carrito'}
                  </button>

                  <Link
                    href={`/productos/${product.slug}`}
                    onClick={onClose}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl px-6 py-3',
                      'border border-neutral-200 text-sm font-semibold text-neutral-700',
                      'transition-colors hover:border-primary hover:text-primary',
                      'dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-primary-light dark:hover:text-primary-light'
                    )}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Ver detalles completos
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
