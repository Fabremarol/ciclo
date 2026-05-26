'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  Filter,
} from 'lucide-react';
import { Category, Brand, ProductFilters as ProductFiltersType } from '@/types';
import { cn, formatPrice } from '@/lib/utils';

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onFiltersChange: (filters: ProductFiltersType) => void;
  categories: Category[];
  brands: Brand[];
  className?: string;
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Mas recientes' },
  { value: 'price_asc', label: 'Precio menor a mayor' },
  { value: 'price_desc', label: 'Precio mayor a menor' },
  { value: 'rating', label: 'Mejor valorados' },
  { value: 'name', label: 'Nombre A-Z' },
] as const;

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function CollapsibleSection({ title, children, defaultOpen = true }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-neutral-200 pb-4 dark:border-neutral-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-primary dark:text-neutral-100 dark:hover:text-primary-light"
      >
        {title}
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-neutral-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-neutral-500" />
        )}
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'mt-2 max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default function ProductFilters({
  filters,
  onFiltersChange,
  categories,
  brands,
  className,
}: ProductFiltersProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.inStock) count++;
    if (filters.sortBy && filters.sortBy !== 'newest') count++;
    return count;
  }, [filters]);

  const updateFilter = (key: keyof ProductFiltersType, value: unknown) => {
    onFiltersChange({ ...filters, [key]: value, page: 1 });
  };

  const clearFilters = () => {
    onFiltersChange({ page: 1, limit: filters.limit });
  };

  const filterContent = (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Buscar productos..."
          value={filters.search || ''}
          onChange={(e) => updateFilter('search', e.target.value || undefined)}
          className={cn(
            'w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-4',
            'text-sm text-neutral-900 placeholder:text-neutral-400',
            'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
            'dark:border-neutral-700 dark:bg-dark-deep dark:text-neutral-100 dark:placeholder:text-neutral-500',
            'dark:focus:border-primary-light dark:focus:ring-primary-light/20'
          )}
        />
        {filters.search && (
          <button
            onClick={() => updateFilter('search', undefined)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Sort */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Ordenar por
        </label>
        <select
          value={filters.sortBy || 'newest'}
          onChange={(e) =>
            updateFilter('sortBy', e.target.value as ProductFiltersType['sortBy'])
          }
          className={cn(
            'w-full appearance-none rounded-xl border border-neutral-200 bg-white px-4 py-2.5',
            'text-sm text-neutral-900',
            'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
            'dark:border-neutral-700 dark:bg-dark-deep dark:text-neutral-100',
            'dark:focus:border-primary-light dark:focus:ring-primary-light/20'
          )}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Categories */}
      <CollapsibleSection title="Categorias">
        <div className="space-y-2">
          {categories
            .filter((c) => c.is_active)
            .map((category) => (
              <label
                key={category.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-neutral-50 dark:hover:bg-dark"
              >
                <input
                  type="checkbox"
                  checked={filters.category === category.slug}
                  onChange={(e) =>
                    updateFilter('category', e.target.checked ? category.slug : undefined)
                  }
                  className="h-4 w-4 rounded border-neutral-300 text-primary accent-primary focus:ring-primary dark:border-neutral-600"
                />
                <span className="text-sm text-neutral-700 dark:text-neutral-300">
                  {category.name}
                </span>
              </label>
            ))}
        </div>
      </CollapsibleSection>

      {/* Brands */}
      <CollapsibleSection title="Marcas">
        <div className="space-y-2">
          {brands
            .filter((b) => b.is_active)
            .map((brand) => (
              <label
                key={brand.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-neutral-50 dark:hover:bg-dark"
              >
                <input
                  type="checkbox"
                  checked={filters.brand === brand.slug}
                  onChange={(e) =>
                    updateFilter('brand', e.target.checked ? brand.slug : undefined)
                  }
                  className="h-4 w-4 rounded border-neutral-300 text-primary accent-primary focus:ring-primary dark:border-neutral-600"
                />
                <span className="text-sm text-neutral-700 dark:text-neutral-300">
                  {brand.name}
                </span>
              </label>
            ))}
        </div>
      </CollapsibleSection>

      {/* Price Range */}
      <CollapsibleSection title="Precio (CRC)">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) =>
                updateFilter(
                  'minPrice',
                  e.target.value ? Number(e.target.value) : undefined
                )
              }
              className={cn(
                'w-full rounded-lg border border-neutral-200 bg-white px-3 py-2',
                'text-sm text-neutral-900 placeholder:text-neutral-400',
                'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
                'dark:border-neutral-700 dark:bg-dark-deep dark:text-neutral-100 dark:placeholder:text-neutral-500',
                'dark:focus:border-primary-light dark:focus:ring-primary-light/20'
              )}
            />
          </div>
          <span className="text-sm text-neutral-400">-</span>
          <div className="flex-1">
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) =>
                updateFilter(
                  'maxPrice',
                  e.target.value ? Number(e.target.value) : undefined
                )
              }
              className={cn(
                'w-full rounded-lg border border-neutral-200 bg-white px-3 py-2',
                'text-sm text-neutral-900 placeholder:text-neutral-400',
                'transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
                'dark:border-neutral-700 dark:bg-dark-deep dark:text-neutral-100 dark:placeholder:text-neutral-500',
                'dark:focus:border-primary-light dark:focus:ring-primary-light/20'
              )}
            />
          </div>
        </div>
        {(filters.minPrice || filters.maxPrice) && (
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
            {filters.minPrice ? formatPrice(filters.minPrice) : '₡0'} -{' '}
            {filters.maxPrice ? formatPrice(filters.maxPrice) : 'Sin limite'}
          </p>
        )}
      </CollapsibleSection>

      {/* Availability */}
      <div className="border-b border-neutral-200 pb-4 dark:border-neutral-700">
        <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-dark">
          <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Solo disponibles
          </span>
          <div className="relative">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={(e) => updateFilter('inStock', e.target.checked || undefined)}
              className="peer sr-only"
            />
            <div
              className={cn(
                'h-6 w-11 rounded-full bg-neutral-300 transition-colors',
                'peer-checked:bg-primary',
                'dark:bg-neutral-600 dark:peer-checked:bg-primary'
              )}
            />
            <div
              className={cn(
                'absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
                'peer-checked:translate-x-5'
              )}
            />
          </div>
        </label>
      </div>

      {/* Clear Filters */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className={cn(
            'flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5',
            'border border-neutral-200 text-sm font-medium text-neutral-600',
            'transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600',
            'dark:border-neutral-700 dark:text-neutral-400',
            'dark:hover:border-red-800 dark:hover:bg-red-950/30 dark:hover:text-red-400'
          )}
        >
          <X className="h-4 w-4" />
          Limpiar filtros ({activeFilterCount} activos)
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className={cn(
          'flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2.5 lg:hidden',
          'text-sm font-medium text-neutral-700',
          'transition-colors hover:border-primary hover:text-primary',
          'dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-primary-light dark:hover:text-primary-light'
        )}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filtros
        {activeFilterCount > 0 && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto',
          'bg-white p-6 shadow-2xl dark:bg-dark-deep',
          'transform transition-transform duration-300 ease-out lg:hidden',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Filtros</h3>
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-dark dark:hover:text-neutral-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {filterContent}
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:block',
          'w-72 shrink-0',
          'rounded-2xl border border-neutral-200 bg-white p-6',
          'dark:border-neutral-800 dark:bg-dark-deep',
          className
        )}
      >
        <div className="mb-5 flex items-center gap-2">
          <Filter className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Filtros</h3>
          {activeFilterCount > 0 && (
            <span className="ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {filterContent}
      </aside>
    </>
  );
}
