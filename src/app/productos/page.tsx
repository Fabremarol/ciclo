'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Package,
  Grid3X3,
  LayoutList,
} from 'lucide-react';
import { products, categories, brands } from '@/data/mock-data';
import { Product, ProductFilters } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Pagination from '@/components/ui/Pagination';
import ProductCard from '@/components/product/ProductCard';

const ITEMS_PER_PAGE = 9;

const sortOptions = [
  { value: 'newest', label: 'Más recientes' },
  { value: 'price_asc', label: 'Precio: menor a mayor' },
  { value: 'price_desc', label: 'Precio: mayor a menor' },
  { value: 'rating', label: 'Mejor calificados' },
  { value: 'name', label: 'Nombre A-Z' },
];

export default function ProductosPage() {
  const [filters, setFilters] = useState<ProductFilters>({
    search: '',
    category: '',
    brand: '',
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: 'newest',
    inStock: false,
    page: 1,
    limit: ITEMS_PER_PAGE,
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Enrich products with brand and category info
  const enrichedProducts = useMemo(() => {
    return products.map((p) => ({
      ...p,
      brand: brands.find((b) => b.id === p.brand_id),
      category: categories.find((c) => c.id === p.category_id),
    }));
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = enrichedProducts.filter((p) => p.is_active);

    // Search
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.short_description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    // Category
    if (filters.category) {
      result = result.filter((p) => p.category_id === filters.category);
    }

    // Brand
    if (filters.brand) {
      result = result.filter((p) => p.brand_id === filters.brand);
    }

    // Price range
    if (filters.minPrice !== undefined && filters.minPrice > 0) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }

    // In stock
    if (filters.inStock) {
      result = result.filter((p) => p.stock > 0);
    }

    // Sort
    switch (filters.sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0));
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
    }

    return result;
  }, [enrichedProducts, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentPage = filters.page || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const updateFilter = useCallback(
    (key: keyof ProductFilters, value: string | number | boolean | undefined) => {
      setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters({
      search: '',
      category: '',
      brand: '',
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'newest',
      inStock: false,
      page: 1,
      limit: ITEMS_PER_PAGE,
    });
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.inStock) count++;
    return count;
  }, [filters]);

  const breadcrumbs = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} className="mb-4" />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Todos los Productos
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* View mode toggle */}
              <div className="hidden items-center gap-1 rounded-xl border border-neutral-200 p-1 dark:border-neutral-700 sm:flex">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'rounded-lg p-2 transition-colors',
                    viewMode === 'grid'
                      ? 'bg-primary text-white'
                      : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'
                  )}
                  aria-label="Vista en cuadrícula"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'rounded-lg p-2 transition-colors',
                    viewMode === 'list'
                      ? 'bg-primary text-white'
                      : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400'
                  )}
                  aria-label="Vista en lista"
                >
                  <LayoutList className="h-4 w-4" />
                </button>
              </div>

              {/* Sort dropdown */}
              <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value)}
                  className="appearance-none rounded-xl border border-neutral-200 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-neutral-700 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all lg:hidden',
                  activeFilterCount > 0
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-neutral-200 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200'
                )}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtros
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden w-72 flex-shrink-0 lg:block">
            <FilterPanel
              filters={filters}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {/* Active filters pills */}
            {activeFilterCount > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Filtros activos:
                </span>
                {filters.search && (
                  <FilterPill
                    label={`"${filters.search}"`}
                    onRemove={() => updateFilter('search', '')}
                  />
                )}
                {filters.category && (
                  <FilterPill
                    label={categories.find((c) => c.id === filters.category)?.name || ''}
                    onRemove={() => updateFilter('category', '')}
                  />
                )}
                {filters.brand && (
                  <FilterPill
                    label={brands.find((b) => b.id === filters.brand)?.name || ''}
                    onRemove={() => updateFilter('brand', '')}
                  />
                )}
                {filters.minPrice && (
                  <FilterPill
                    label={`Min: ${formatPrice(filters.minPrice)}`}
                    onRemove={() => updateFilter('minPrice', undefined)}
                  />
                )}
                {filters.maxPrice && (
                  <FilterPill
                    label={`Max: ${formatPrice(filters.maxPrice)}`}
                    onRemove={() => updateFilter('maxPrice', undefined)}
                  />
                )}
                {filters.inStock && (
                  <FilterPill
                    label="En stock"
                    onRemove={() => updateFilter('inStock', false)}
                  />
                )}
                <button
                  onClick={clearFilters}
                  className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  Limpiar todo
                </button>
              </div>
            )}

            {paginatedProducts.length > 0 ? (
              <>
                <motion.div
                  className={cn(
                    'grid gap-6',
                    viewMode === 'grid'
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  )}
                  layout
                >
                  <AnimatePresence mode="popLayout">
                    {paginatedProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        layout
                      >
                        <ProductCard product={product as Product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Pagination */}
                <div className="mt-10">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredProducts.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    onPageChange={(page) =>
                      setFilters((prev) => ({ ...prev, page }))
                    }
                  />
                </div>
              </>
            ) : (
              <EmptyResults onClear={clearFilters} />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileFiltersOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-sm overflow-y-auto bg-white shadow-2xl dark:bg-dark-deep"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4 dark:border-neutral-800">
                <h2 className="text-lg font-bold text-foreground">Filtros</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <FilterPanel
                  filters={filters}
                  updateFilter={updateFilter}
                  clearFilters={clearFilters}
                  activeFilterCount={activeFilterCount}
                />
              </div>
              <div className="sticky bottom-0 border-t border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-dark-deep">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Ver {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ──────────────────────────────────────────────
// Filter Panel Component
// ──────────────────────────────────────────────
interface FilterPanelProps {
  filters: ProductFilters;
  updateFilter: (key: keyof ProductFilters, value: string | number | boolean | undefined) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}

function FilterPanel({
  filters,
  updateFilter,
  clearFilters,
  activeFilterCount,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="hidden items-center justify-between lg:flex">
        <h3 className="text-lg font-bold text-foreground">Filtros</h3>
        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Buscar
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Nombre, marca..."
            value={filters.search || ''}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder:text-neutral-500"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Categoría
        </label>
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('category', '')}
            className={cn(
              'w-full rounded-lg px-3 py-2 text-left text-sm transition-all',
              !filters.category
                ? 'bg-primary/10 font-medium text-primary'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
            )}
          >
            Todas las categorías
          </button>
          {categories.filter((c) => c.is_active).map((cat) => {
            const count = products.filter(
              (p) => p.category_id === cat.id && p.is_active
            ).length;
            return (
              <button
                key={cat.id}
                onClick={() => updateFilter('category', cat.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-all',
                  filters.category === cat.id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
                )}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Marca
        </label>
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('brand', '')}
            className={cn(
              'w-full rounded-lg px-3 py-2 text-left text-sm transition-all',
              !filters.brand
                ? 'bg-primary/10 font-medium text-primary'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
            )}
          >
            Todas las marcas
          </button>
          {brands.filter((b) => b.is_active).map((brand) => {
            const count = products.filter(
              (p) => p.brand_id === brand.id && p.is_active
            ).length;
            return (
              <button
                key={brand.id}
                onClick={() => updateFilter('brand', brand.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-all',
                  filters.brand === brand.id
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
                )}
              >
                <span>{brand.name}</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Rango de precio
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) =>
              updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
          />
          <span className="text-neutral-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) =>
              updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
          />
        </div>
      </div>

      {/* In Stock Toggle */}
      <div>
        <label className="flex cursor-pointer items-center gap-3">
          <div className="relative">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={(e) => updateFilter('inStock', e.target.checked)}
              className="peer sr-only"
            />
            <div className="h-6 w-11 rounded-full bg-neutral-200 transition-colors peer-checked:bg-primary dark:bg-neutral-700" />
            <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
          </div>
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Solo en stock
          </span>
        </label>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Filter Pill Component
// ──────────────────────────────────────────────
function FilterPill({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
      {label}
      <button
        onClick={onRemove}
        className="rounded-full p-0.5 hover:bg-primary/20 transition-colors"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

// ──────────────────────────────────────────────
// Empty Results Component
// ──────────────────────────────────────────────
function EmptyResults({ onClear }: { onClear: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 px-6 py-16 text-center dark:border-neutral-700"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
        <Package className="h-8 w-8 text-neutral-400" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">
        No se encontraron productos
      </h3>
      <p className="mb-6 max-w-sm text-sm text-muted-foreground">
        No hay productos que coincidan con tus filtros. Intenta ajustar tus criterios de búsqueda.
      </p>
      <button
        onClick={onClear}
        className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        Limpiar filtros
      </button>
    </motion.div>
  );
}
