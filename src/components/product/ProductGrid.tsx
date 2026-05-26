'use client';

import Link from 'next/link';
import { Package, ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { cn } from '@/lib/utils';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  viewAllLink?: string;
  viewAllLabel?: string;
  isLoading?: boolean;
  emptyMessage?: string;
  columns?: 3 | 4;
  onQuickView?: (product: Product) => void;
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-dark-deep">
      {/* Image skeleton */}
      <div className="aspect-[4/3] animate-pulse bg-neutral-200 dark:bg-neutral-800" />
      {/* Body skeleton */}
      <div className="p-4">
        <div className="mb-2 h-3 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="mb-1 h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="mb-3 h-4 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="mb-3 flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-3.5 w-3.5 animate-pulse rounded-sm bg-neutral-200 dark:bg-neutral-800"
            />
          ))}
        </div>
        <div className="h-6 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      </div>
    </div>
  );
}

export default function ProductGrid({
  products,
  title,
  viewAllLink,
  viewAllLabel = 'Ver todos',
  isLoading = false,
  emptyMessage = 'No se encontraron productos',
  columns = 4,
  onQuickView,
}: ProductGridProps) {
  const gridCols =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  if (isLoading) {
    return (
      <div>
        {title && (
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{title}</h2>
          </div>
        )}
        <div className={cn('grid gap-6', gridCols)}>
          {Array.from({ length: columns === 3 ? 6 : 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div>
        {title && (
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{title}</h2>
          </div>
        )}
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 px-6 py-16 dark:border-neutral-700">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
            <Package className="h-8 w-8 text-neutral-400 dark:text-neutral-500" />
          </div>
          <p className="mb-1 text-lg font-semibold text-neutral-700 dark:text-neutral-300">
            {emptyMessage}
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Intenta ajustar los filtros o buscar algo diferente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      {(title || viewAllLink) && (
        <div className="mb-8 flex items-center justify-between">
          {title && (
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{title}</h2>
          )}
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="group/link flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark dark:text-primary-light dark:hover:text-primary"
            >
              {viewAllLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}

      {/* Grid */}
      <div className={cn('grid gap-6', gridCols)}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
        ))}
      </div>
    </div>
  );
}
