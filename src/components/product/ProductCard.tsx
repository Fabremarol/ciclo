'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, cn, getDiscountPercentage } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } =
    useWishlistStore();

  const inWishlist = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const hasDiscount = product.compare_price !== null && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? getDiscountPercentage(product.price, product.compare_price!)
    : 0;

  const isNew = (() => {
    const created = new Date(product.created_at);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diffDays < 30;
  })();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem(product, 1);
    toast.success(`${product.name} agregado al carrito`, {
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
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast('Eliminado de favoritos', {
        icon: '💔',
        style: {
          background: '#1B2838',
          color: '#fff',
          borderRadius: '8px',
        },
      });
    } else {
      addToWishlist(product);
      toast.success('Agregado a favoritos', {
        icon: '❤️',
        style: {
          background: '#1B2838',
          color: '#fff',
          borderRadius: '8px',
        },
      });
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'h-3.5 w-3.5',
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
  };

  return (
    <div
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl',
        'bg-white dark:bg-dark-deep',
        'border border-neutral-200 dark:border-neutral-800',
        'shadow-sm hover:shadow-xl',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-1',
        isOutOfStock && 'opacity-75'
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-dark">
        <Link href={`/productos/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={cn(
              'object-cover transition-transform duration-500 ease-out',
              'group-hover:scale-110',
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            )}
            onLoad={() => setIsImageLoaded(true)}
          />
          {/* Skeleton while loading */}
          {!isImageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-neutral-200 dark:bg-neutral-800" />
          )}
        </Link>

        {/* Hover Overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-black/0 transition-colors duration-300',
            'group-hover:bg-black/20'
          )}
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {hasDiscount && (
            <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow-lg">
              -{discountPercent}%
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-accent-green px-2.5 py-1 text-xs font-bold text-white shadow-lg">
              Nuevo
            </span>
          )}
          {isOutOfStock && (
            <span className="rounded-full bg-neutral-600 px-2.5 py-1 text-xs font-bold text-white shadow-lg">
              Agotado
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full',
            'shadow-lg backdrop-blur-sm transition-all duration-200',
            'hover:scale-110 active:scale-95',
            inWishlist
              ? 'bg-red-500 text-white'
              : 'bg-white/80 text-neutral-600 hover:bg-white hover:text-red-500 dark:bg-dark/80 dark:text-neutral-300 dark:hover:bg-dark'
          )}
          aria-label={inWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart className={cn('h-4 w-4', inWishlist && 'fill-current')} />
        </button>

        {/* Hover Action Buttons */}
        <div
          className={cn(
            'absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2',
            'translate-y-4 opacity-0 transition-all duration-300',
            'group-hover:translate-y-0 group-hover:opacity-100'
          )}
        >
          {!isOutOfStock && (
            <button
              onClick={handleAddToCart}
              className={cn(
                'flex items-center gap-2 rounded-full px-4 py-2.5',
                'bg-primary text-white shadow-lg',
                'transition-all duration-200',
                'hover:bg-primary-dark hover:shadow-xl',
                'active:scale-95'
              )}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm font-semibold">Agregar</span>
            </button>
          )}
          {onQuickView && (
            <button
              onClick={handleQuickView}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full',
                'bg-white/90 text-neutral-700 shadow-lg backdrop-blur-sm',
                'transition-all duration-200',
                'hover:bg-white hover:text-primary',
                'active:scale-95',
                'dark:bg-dark/90 dark:text-neutral-300 dark:hover:bg-dark dark:hover:text-primary'
              )}
              aria-label="Vista rápida"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Brand */}
        {product.brand && (
          <span className="mb-1 text-xs font-medium uppercase tracking-wider text-primary dark:text-primary-light">
            {product.brand.name}
          </span>
        )}

        {/* Product Name */}
        <Link
          href={`/productos/${product.slug}`}
          className="mb-2 line-clamp-2 text-sm font-semibold leading-tight text-neutral-900 transition-colors hover:text-primary dark:text-neutral-100 dark:hover:text-primary-light"
        >
          {product.name}
        </Link>

        {/* Rating */}
        {product.average_rating !== undefined && product.review_count !== undefined && (
          <div className="mb-3 flex items-center gap-2">
            {renderStars(product.average_rating)}
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              ({product.review_count})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-2">
          <span
            className={cn(
              'text-lg font-bold',
              isOutOfStock
                ? 'text-neutral-400 dark:text-neutral-600'
                : 'text-neutral-900 dark:text-white'
            )}
          >
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-neutral-400 line-through dark:text-neutral-500">
              {formatPrice(product.compare_price!)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
