'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '@/types';
import { cn } from '@/lib/utils';
import ProductCard from './ProductCard';
import ProductQuickView from './ProductQuickView';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const featuredProducts = products.filter((p) => p.is_featured && p.is_active);

  if (featuredProducts.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 dark:bg-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary dark:text-primary-light">
              Lo mejor para vos
            </span>
          </div>
          <h2 className="mb-3 text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl">
            Productos Destacados
          </h2>
          <p className="mx-auto max-w-2xl text-neutral-600 dark:text-neutral-400">
            Descubre nuestra seleccion de los mejores productos de ciclismo, elegidos por
            expertos para ciclistas de Costa Rica.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <Link
            href="/productos"
            className={cn(
              'group/btn inline-flex items-center gap-2 rounded-full px-8 py-3.5',
              'border-2 border-primary text-sm font-bold uppercase tracking-wide text-primary',
              'transition-all duration-300',
              'hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/25',
              'dark:border-primary-light dark:text-primary-light',
              'dark:hover:bg-primary-light dark:hover:text-dark-deep'
            )}
          >
            Ver todos los productos
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
