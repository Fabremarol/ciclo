'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  ChevronRight,
  Home,
  Camera,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Bell,
  Lock,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist-store';
import { useCartStore } from '@/store/cart-store';
import { formatPrice, formatDate, PROVINCES_CR } from '@/lib/utils';
import { products } from '@/data/mock-data';

type Tab = 'perfil' | 'pedidos' | 'favoritos' | 'direcciones' | 'configuracion';

const tabs: { id: Tab; label: string; icon: typeof User }[] = [
  { id: 'perfil', label: 'Mi Perfil', icon: User },
  { id: 'pedidos', label: 'Mis Pedidos', icon: Package },
  { id: 'favoritos', label: 'Mis Favoritos', icon: Heart },
  { id: 'direcciones', label: 'Direcciones', icon: MapPin },
  { id: 'configuracion', label: 'Configuración', icon: Settings },
];

// Mock order data
const mockOrders = [
  {
    id: 'ord-1',
    order_number: 'PP-LK8F2N-A3B7',
    status: 'delivered' as const,
    total: 1895000,
    items: 2,
    created_at: '2024-11-15',
    products: ['Trek Domane SL 5', 'Continental GP5000 S TR'],
  },
  {
    id: 'ord-2',
    order_number: 'PP-MN4G7K-C9D1',
    status: 'shipped' as const,
    total: 185000,
    items: 1,
    created_at: '2024-12-01',
    products: ['Giro Aether MIPS Casco'],
  },
  {
    id: 'ord-3',
    order_number: 'PP-QR2T5V-E6F4',
    status: 'processing' as const,
    total: 68000,
    items: 1,
    created_at: '2024-12-10',
    products: ['Castelli Aero Race 6.0 Jersey'],
  },
];

const mockAddresses = [
  {
    id: 'addr-1',
    label: 'Casa',
    province: 'San José',
    canton: 'Central',
    district: 'Catedral',
    address_line: '200m norte de la iglesia, casa blanca portón negro',
    postal_code: '10101',
    is_default: true,
  },
  {
    id: 'addr-2',
    label: 'Oficina',
    province: 'San José',
    canton: 'Escazú',
    district: 'San Rafael',
    address_line: 'Centro Corporativo Plaza Roble, Torre 3, Piso 5',
    postal_code: '10203',
    is_default: false,
  },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  processing: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  shipped: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
  delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  processing: 'En proceso',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
};

export default function PerfilPage() {
  const [activeTab, setActiveTab] = useState<Tab>('perfil');
  const { items: wishlistItems, removeItem: removeWishlistItem } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  const [profile, setProfile] = useState({
    name: 'Juan Pérez',
    email: 'juan.perez@ejemplo.com',
    phone: '+506 8888-1234',
  });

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
            <span className="text-neutral-800 dark:text-white font-medium">Mi Perfil</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 overflow-hidden">
              {/* Profile Card */}
              <div className="p-6 text-center border-b border-neutral-100 dark:border-dark-lightest/10">
                <div className="relative w-20 h-20 rounded-full mx-auto mb-3 bg-primary/10 flex items-center justify-center">
                  <User size={32} className="text-primary" />
                  <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                    <Camera size={14} />
                  </button>
                </div>
                <h3 className="font-bold text-neutral-800 dark:text-white">{profile.name}</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{profile.email}</p>
              </div>

              {/* Navigation */}
              <nav className="p-3">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-dark-light'
                      }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                      {tab.id === 'favoritos' && wishlistItems.length > 0 && (
                        <span className="ml-auto bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                          {wishlistItems.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {/* Profile Tab */}
              {activeTab === 'perfil' && (
                <motion.div
                  key="perfil"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-6 lg:p-8"
                >
                  <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-6">
                    Información Personal
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Miembro desde
                      </label>
                      <input
                        type="text"
                        value="Enero 2024"
                        disabled
                        className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-100 dark:bg-dark-light/50 text-neutral-500 dark:text-neutral-400 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25">
                      Guardar Cambios
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Orders Tab */}
              {activeTab === 'pedidos' && (
                <motion.div
                  key="pedidos"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                      Mis Pedidos
                    </h2>
                  </div>

                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <div>
                          <p className="font-mono text-sm font-bold text-neutral-800 dark:text-white">
                            {order.order_number}
                          </p>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            {formatDate(order.created_at)}
                          </p>
                        </div>
                        <span
                          className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${statusColors[order.status]}`}
                        >
                          {statusLabels[order.status]}
                        </span>
                      </div>

                      <div className="border-t border-neutral-100 dark:border-dark-lightest/10 pt-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                              {order.items} {order.items === 1 ? 'producto' : 'productos'}:{' '}
                              {order.products.join(', ')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-neutral-800 dark:text-white">
                              {formatPrice(order.total)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <button className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-dark font-medium transition-colors">
                          <Eye size={16} />
                          Ver detalles
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Wishlist Tab */}
              {activeTab === 'favoritos' && (
                <motion.div
                  key="favoritos"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-6">
                    Mis Favoritos
                  </h2>

                  {wishlistItems.length === 0 ? (
                    <div className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <Heart size={28} className="text-primary" />
                      </div>
                      <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-2">
                        Sin favoritos aún
                      </h3>
                      <p className="text-neutral-500 dark:text-neutral-400 mb-6">
                        Explora productos y guarda tus favoritos para comprarlos después.
                      </p>
                      <Link
                        href="/productos"
                        className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-xl transition-all"
                      >
                        <ShoppingBag size={18} />
                        Ver Productos
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {wishlistItems.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 overflow-hidden group"
                        >
                          <div className="relative h-40 overflow-hidden">
                            <Image
                              src={product.thumbnail}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <Link
                              href={`/productos/${product.slug}`}
                              className="font-semibold text-neutral-800 dark:text-white hover:text-primary transition-colors line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <p className="text-lg font-bold text-primary mt-1">
                              {formatPrice(product.price)}
                            </p>
                            <div className="flex items-center gap-2 mt-3">
                              <button
                                onClick={() => addToCart(product)}
                                className="flex-1 flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 rounded-lg transition-all"
                              >
                                <ShoppingBag size={16} />
                                Agregar
                              </button>
                              <button
                                onClick={() => removeWishlistItem(product.id)}
                                className="p-2.5 border border-neutral-200 dark:border-dark-lightest/30 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'direcciones' && (
                <motion.div
                  key="direcciones"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                      Mis Direcciones
                    </h2>
                    <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-all">
                      <Plus size={16} />
                      Agregar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockAddresses.map((address) => (
                      <div
                        key={address.id}
                        className={`bg-white dark:bg-dark rounded-2xl border p-6 relative ${
                          address.is_default
                            ? 'border-primary ring-1 ring-primary/20'
                            : 'border-neutral-200 dark:border-dark-lightest/20'
                        }`}
                      >
                        {address.is_default && (
                          <span className="absolute top-4 right-4 text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full">
                            Principal
                          </span>
                        )}
                        <div className="flex items-center gap-2 mb-3">
                          <MapPin size={18} className="text-primary" />
                          <h3 className="font-bold text-neutral-800 dark:text-white">
                            {address.label}
                          </h3>
                        </div>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                          {address.address_line}<br />
                          {address.district}, {address.canton}<br />
                          {address.province}, {address.postal_code}
                        </p>
                        <div className="flex items-center gap-2 mt-4">
                          <button className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-dark font-medium transition-colors">
                            <Edit3 size={14} />
                            Editar
                          </button>
                          {!address.is_default && (
                            <button className="inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors ml-4">
                              <Trash2 size={14} />
                              Eliminar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === 'configuracion' && (
                <motion.div
                  key="configuracion"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                    Configuración
                  </h2>

                  {/* Change Password */}
                  <div className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Lock size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-neutral-800 dark:text-white">
                          Cambiar Contraseña
                        </h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                          Actualiza tu contraseña de acceso
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                          Contraseña actual
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                          Nueva contraseña
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                          Confirmar nueva contraseña
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-lg border border-neutral-200 dark:border-dark-lightest/30 bg-neutral-50 dark:bg-dark-light text-neutral-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                      </div>
                      <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25">
                        Actualizar Contraseña
                      </button>
                    </div>
                  </div>

                  {/* Notification Preferences */}
                  <div className="bg-white dark:bg-dark rounded-2xl border border-neutral-200 dark:border-dark-lightest/20 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Bell size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-neutral-800 dark:text-white">
                          Notificaciones
                        </h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                          Controla qué notificaciones recibes
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { label: 'Actualizaciones de pedidos', desc: 'Estado de envío y entregas', defaultChecked: true },
                        { label: 'Promociones y ofertas', desc: 'Descuentos y ofertas especiales', defaultChecked: true },
                        { label: 'Nuevos productos', desc: 'Notificaciones de nuevos arrivals', defaultChecked: false },
                        { label: 'Newsletter semanal', desc: 'Tips, rutas y noticias del ciclismo', defaultChecked: false },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2">
                          <div>
                            <p className="font-medium text-neutral-800 dark:text-white text-sm">
                              {item.label}
                            </p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              {item.desc}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={item.defaultChecked}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-neutral-200 dark:bg-dark-lightest/40 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
