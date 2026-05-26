'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
  productCount?: number;
}

export default function CategoryCard({ category, productCount = 0 }: CategoryCardProps) {
  return (
    <Link
      href={`/productos?category=${category.slug}`}
      className={cn(
        'group relative flex aspect-[4/3] overflow-hidden rounded-2xl',
        'shadow-md transition-all duration-500',
        'hover:shadow-2xl hover:shadow-primary/10'
      )}
    >
      {/* Background Image */}
      {category.image ? (
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
      )}

      {/* Gradient Overlay */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-t',
          'from-black/80 via-black/30 to-transparent',
          'transition-opacity duration-300',
          'group-hover:from-black/90 group-hover:via-black/40'
        )}
      />

      {/* Content */}
      <div className="relative flex h-full w-full flex-col items-center justify-end p-6 text-center">
        <h3 className="mb-1 text-xl font-bold text-white drop-shadow-lg md:text-2xl">
          {category.name}
        </h3>
        {productCount > 0 && (
          <p className="mb-3 text-sm text-white/80">
            {productCount} {productCount === 1 ? 'producto' : 'productos'}
          </p>
        )}
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5',
            'bg-white/20 text-xs font-semibold text-white backdrop-blur-sm',
            'translate-y-2 opacity-0 transition-all duration-300',
            'group-hover:translate-y-0 group-hover:opacity-100'
          )}
        >
          Explorar
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
