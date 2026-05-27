'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Star,
  Share2,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  Truck,
  Shield,
  RotateCcw,
  Copy,
  Check,
  User,
  BadgeCheck,
} from 'lucide-react';
import { products, categories, brands, reviews } from '@/data/mock-data';
import { Product } from '@/types';
import { formatPrice, cn, getDiscountPercentage, formatDate } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Rating from '@/components/ui/Rating';
import ProductCard from '@/components/product/ProductCard';
import toast from 'react-hot-toast';

type TabId = 'description' | 'specifications' | 'reviews';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  // Find product
  const product = useMemo(() => {
    const p = products.find((p) => p.slug === slug);
    if (!p) return null;
    return {
      ...p,
      brand: brands.find((b) => b.id === p.brand_id),
      category: categories.find((c) => c.id === p.category_id),
    };
  }, [slug]);

  const productReviews = useMemo(() => {
    if (!product) return [];
    return reviews.filter((r) => r.product_id === product.id);
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category_id === product.category_id && p.id !== product.id && p.is_active)
      .map((p) => ({
        ...p,
        brand: brands.find((b) => b.id === p.brand_id),
        category: categories.find((c) => c.id === p.category_id),
      }))
      .slice(0, 4);
  }, [product]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>('description');
  const [linkCopied, setLinkCopied] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const {
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
    isInWishlist,
  } = useWishlistStore();

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
          <XCircle className="h-10 w-10 text-neutral-400" />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">Producto no encontrado</h1>
        <p className="mb-6 text-muted-foreground">El producto que buscas no existe o fue removido.</p>
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          <ChevronLeft className="h-4 w-4" />
          Volver a Productos
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const hasDiscount =
    product.compare_price !== null && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? getDiscountPercentage(product.price, product.compare_price!)
    : 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product as Product, quantity);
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

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast('Eliminado de favoritos', {
        icon: '💔',
        style: { background: '#1B2838', color: '#fff', borderRadius: '8px' },
      });
    } else {
      addToWishlist(product as Product);
      toast.success('Agregado a favoritos', {
        icon: '❤️',
        style: { background: '#1B2838', color: '#fff', borderRadius: '8px' },
      });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      toast.success('Enlace copiado', {
        style: { background: '#1B2838', color: '#fff', borderRadius: '8px' },
      });
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      toast.error('No se pudo copiar el enlace');
    }
  };

  const breadcrumbs = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    ...(product.category
      ? [
          {
            label: product.category.name,
            href: `/productos?category=${product.category.id}`,
          },
        ]
      : []),
    { label: product.name },
  ];

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: 'description', label: 'Descripción' },
    { id: 'specifications', label: 'Especificaciones' },
    { id: 'reviews', label: 'Reseñas', count: productReviews.length },
  ];

  // Calculate rating distribution
  const ratingDistribution = useMemo(() => {
    const dist = [0, 0, 0, 0, 0]; // 1-5 stars
    productReviews.forEach((r) => {
      if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++;
    });
    return dist.reverse(); // 5 to 1
  }, [productReviews]);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumbs */}
      <div className="border-b border-border bg-surface">
        <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* Product Detail Section */}
      <section className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* ── Left: Image Gallery ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Main Image */}
            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-dark">
              <Image
                src={product.images[selectedImage] || product.thumbnail}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500"
                unoptimized
                priority
              />

              {/* Badges */}
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                {hasDiscount && (
                  <span className="rounded-full bg-red-500 px-3 py-1.5 text-sm font-bold text-white shadow-lg">
                    -{discountPercent}%
                  </span>
                )}
                {isOutOfStock && (
                  <span className="rounded-full bg-neutral-600 px-3 py-1.5 text-sm font-bold text-white shadow-lg">
                    Agotado
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={cn(
                      'relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all',
                      idx === selectedImage
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-700'
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - imagen ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Right: Product Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Brand */}
            {product.brand && (
              <Link
                href={`/productos?brand=${product.brand.id}`}
                className="mb-2 inline-flex w-fit text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary-dark"
              >
                {product.brand.name}
              </Link>
            )}

            {/* Product Name */}
            <h1 className="mb-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            {product.average_rating !== undefined && (
              <div className="mb-4 flex items-center gap-3">
                <Rating value={product.average_rating} size="md" showValue />
                <span className="text-sm text-muted-foreground">
                  ({product.review_count} reseña{product.review_count !== 1 ? 's' : ''})
                </span>
              </div>
            )}

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span
                className={cn(
                  'text-3xl font-bold',
                  isOutOfStock
                    ? 'text-neutral-400'
                    : 'text-foreground'
                )}
              >
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-neutral-400 line-through">
                    {formatPrice(product.compare_price!)}
                  </span>
                  <span className="rounded-full bg-red-100 px-2.5 py-1 text-sm font-bold text-red-600 dark:bg-red-900/30 dark:text-red-400">
                    -{discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Short Description */}
            <p className="mb-6 text-base leading-relaxed text-muted-foreground">
              {product.short_description}
            </p>

            {/* Divider */}
            <div className="mb-6 border-t border-border" />

            {/* Stock Status */}
            <div className="mb-6">
              {isOutOfStock ? (
                <div className="flex items-center gap-2 text-red-500">
                  <XCircle className="h-5 w-5" />
                  <span className="font-semibold">Agotado</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-accent-green">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">
                    En stock — {product.stock} disponible{product.stock !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>

            {/* Quantity Selector + Add to Cart */}
            {!isOutOfStock && (
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* Quantity */}
                <div className="flex items-center rounded-xl border border-neutral-200 dark:border-neutral-700">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="flex h-12 w-12 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-neutral-800 rounded-l-xl"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="flex h-12 w-14 items-center justify-center border-x border-neutral-200 text-sm font-semibold text-foreground dark:border-neutral-700">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                    disabled={quantity >= product.stock}
                    className="flex h-12 w-12 items-center justify-center text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-neutral-800 rounded-r-xl"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-primary px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-primary/40 active:scale-[0.98]"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Agregar al Carrito
                </button>
              </div>
            )}

            {/* Wishlist + Share */}
            <div className="mb-6 flex items-center gap-3">
              <button
                onClick={handleToggleWishlist}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border-2 px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98]',
                  inWishlist
                    ? 'border-red-500 bg-red-50 text-red-500 dark:bg-red-900/20'
                    : 'border-neutral-200 text-neutral-700 hover:border-red-500 hover:text-red-500 dark:border-neutral-700 dark:text-neutral-300'
                )}
              >
                <Heart
                  className={cn('h-4 w-4', inWishlist && 'fill-current')}
                />
                {inWishlist ? 'En Favoritos' : 'Agregar a Favoritos'}
              </button>

              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-neutral-200 px-5 py-2.5 text-sm font-semibold text-neutral-700 transition-all hover:border-primary hover:text-primary active:scale-[0.98] dark:border-neutral-700 dark:text-neutral-300"
              >
                {linkCopied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                {linkCopied ? 'Copiado' : 'Compartir'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-surface p-4 sm:grid-cols-3 dark:border-neutral-700">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Envío a todo CR
                  </p>
                  <p className="text-xs text-muted-foreground">2-5 días hábiles</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Garantía
                  </p>
                  <p className="text-xs text-muted-foreground">Respaldo total</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <RotateCcw className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Devoluciones
                  </p>
                  <p className="text-xs text-muted-foreground">30 días</p>
                </div>
              </div>
            </div>

            {/* SKU */}
            <p className="mt-4 text-xs text-muted-foreground">
              SKU: <span className="font-mono">{product.sku}</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Tabs Section ── */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Headers */}
          <div className="flex gap-0 overflow-x-auto border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative whitespace-nowrap px-6 py-4 text-sm font-semibold transition-colors',
                  activeTab === tab.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-1.5 text-xs">({tab.count})</span>
                )}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-8">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="prose prose-neutral max-w-3xl dark:prose-invert">
                    <p className="text-base leading-relaxed text-muted-foreground whitespace-pre-line">
                      {product.description}
                    </p>
                  </div>
                  {product.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-700">
                    <table className="w-full">
                      <tbody>
                        {Object.entries(product.specifications).map(
                          ([key, value], idx) => (
                            <tr
                              key={key}
                              className={cn(
                                idx % 2 === 0
                                  ? 'bg-neutral-50 dark:bg-neutral-800/50'
                                  : 'bg-white dark:bg-transparent'
                              )}
                            >
                              <td className="px-6 py-3.5 text-sm font-semibold text-foreground w-1/3">
                                {key}
                              </td>
                              <td className="px-6 py-3.5 text-sm text-muted-foreground">
                                {value}
                              </td>
                            </tr>
                          )
                        )}
                        {product.weight && (
                          <tr
                            className={
                              Object.keys(product.specifications).length % 2 === 0
                                ? 'bg-neutral-50 dark:bg-neutral-800/50'
                                : 'bg-white dark:bg-transparent'
                            }
                          >
                            <td className="px-6 py-3.5 text-sm font-semibold text-foreground">
                              Peso del producto
                            </td>
                            <td className="px-6 py-3.5 text-sm text-muted-foreground">
                              {product.weight >= 1
                                ? `${product.weight} kg`
                                : `${(product.weight * 1000).toFixed(0)} g`}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {productReviews.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                      {/* Rating Summary */}
                      <div className="rounded-2xl border border-neutral-200 bg-surface p-6 dark:border-neutral-700 lg:col-span-1">
                        <div className="mb-4 text-center">
                          <p className="text-5xl font-bold text-foreground">
                            {product.average_rating?.toFixed(1)}
                          </p>
                          <Rating
                            value={product.average_rating || 0}
                            size="lg"
                            className="mt-2 justify-center"
                          />
                          <p className="mt-2 text-sm text-muted-foreground">
                            Basado en {productReviews.length} reseña
                            {productReviews.length !== 1 ? 's' : ''}
                          </p>
                        </div>

                        {/* Rating Bars */}
                        <div className="space-y-2">
                          {ratingDistribution.map((count, idx) => {
                            const starNum = 5 - idx;
                            const percentage =
                              productReviews.length > 0
                                ? (count / productReviews.length) * 100
                                : 0;
                            return (
                              <div
                                key={starNum}
                                className="flex items-center gap-3"
                              >
                                <span className="w-8 text-right text-sm font-medium text-muted-foreground">
                                  {starNum}
                                </span>
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                <div className="flex-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700 h-2">
                                  <div
                                    className="h-full rounded-full bg-amber-400 transition-all"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                                <span className="w-6 text-right text-xs text-muted-foreground">
                                  {count}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Review Cards */}
                      <div className="space-y-4 lg:col-span-2">
                        {productReviews.map((review) => (
                          <div
                            key={review.id}
                            className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-dark"
                          >
                            <div className="mb-3 flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                                  {review.user?.full_name ? (
                                    review.user.full_name.charAt(0).toUpperCase()
                                  ) : (
                                    <User className="h-5 w-5" />
                                  )}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold text-foreground">
                                      {review.user?.full_name || 'Usuario'}
                                    </p>
                                    {review.is_verified && (
                                      <span className="inline-flex items-center gap-1 text-xs font-medium text-accent-green">
                                        <BadgeCheck className="h-3.5 w-3.5" />
                                        Verificado
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    {formatDate(review.created_at)}
                                  </p>
                                </div>
                              </div>
                              <Rating value={review.rating} size="sm" />
                            </div>

                            <h4 className="mb-2 text-sm font-semibold text-foreground">
                              {review.title}
                            </h4>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {review.comment}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 py-16 text-center dark:border-neutral-700">
                      <Star className="mb-4 h-12 w-12 text-neutral-300 dark:text-neutral-600" />
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        Sin reseñas aún
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Sé el primero en dejar una reseña de este producto.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-border bg-surface">
          <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Productos Relacionados
              </h2>
              <Link
                href={`/productos?category=${product.category_id}`}
                className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Ver todos
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relProduct, index) => (
                <motion.div
                  key={relProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ProductCard product={relProduct as Product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
