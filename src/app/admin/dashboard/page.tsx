'use client';

import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

const statsCards = [
  {
    label: 'Ventas del Mes',
    value: '₡4,250,000',
    change: '+12.5%',
    trend: 'up' as const,
    icon: DollarSign,
    color: 'bg-emerald-500',
  },
  {
    label: 'Órdenes',
    value: '48',
    change: '+8%',
    trend: 'up' as const,
    icon: ShoppingCart,
    color: 'bg-blue-500',
  },
  {
    label: 'Productos',
    value: '156',
    subtitle: '12 activos',
    change: '',
    trend: 'up' as const,
    icon: Package,
    color: 'bg-purple-500',
  },
  {
    label: 'Clientes',
    value: '324',
    change: '+15%',
    trend: 'up' as const,
    icon: Users,
    color: 'bg-orange-500',
  },
];

const recentOrders = [
  {
    id: 'PP-2024-001',
    client: 'Carlos Rodríguez',
    products: 'Trek Domane SL 5',
    total: 1850000,
    status: 'Entregado' as const,
    date: '2024-12-20',
  },
  {
    id: 'PP-2024-002',
    client: 'María Fernández',
    products: 'Shimano Ultegra R8100 Di2',
    total: 1250000,
    status: 'Enviado' as const,
    date: '2024-12-19',
  },
  {
    id: 'PP-2024-003',
    client: 'Andrés Mora',
    products: 'Rockhopper Expert 29, GP5000',
    total: 727000,
    status: 'Confirmado' as const,
    date: '2024-12-18',
  },
  {
    id: 'PP-2024-004',
    client: 'Laura Jiménez',
    products: 'Giant Revolt Advanced 2',
    total: 1350000,
    status: 'Pendiente' as const,
    date: '2024-12-18',
  },
  {
    id: 'PP-2024-005',
    client: 'Diego Vargas',
    products: 'Giro Aether MIPS, Jersey Castelli',
    total: 253000,
    status: 'Cancelado' as const,
    date: '2024-12-17',
  },
];

const topProducts = [
  {
    name: 'Continental GP 5000 S TR',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=100&h=100&fit=crop',
    sold: 45,
    revenue: 1890000,
  },
  {
    name: 'Trek Domane SL 5',
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=100&h=100&fit=crop',
    sold: 12,
    revenue: 22200000,
  },
  {
    name: 'Shimano Deore XT M8100',
    image: 'https://images.unsplash.com/photo-1596738501837-34be7a427b1f?w=100&h=100&fit=crop',
    sold: 32,
    revenue: 2080000,
  },
  {
    name: 'Giro Aether MIPS',
    image: 'https://images.unsplash.com/photo-1557803175-2f0778561669?w=100&h=100&fit=crop',
    sold: 18,
    revenue: 3330000,
  },
  {
    name: 'Castelli Aero Race Jersey',
    image: 'https://images.unsplash.com/photo-1565108444-3c6db0c32e56?w=100&h=100&fit=crop',
    sold: 28,
    revenue: 1904000,
  },
];

const statusStyles: Record<string, string> = {
  Pendiente: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  Confirmado: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  Enviado: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  Entregado: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Cancelado: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

// Simple bar chart data for revenue trend
const revenueMonths = [
  { month: 'Jul', value: 65 },
  { month: 'Ago', value: 72 },
  { month: 'Sep', value: 58 },
  { month: 'Oct', value: 80 },
  { month: 'Nov', value: 90 },
  { month: 'Dic', value: 100 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Bienvenido de vuelta, Administrador
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 mt-1">
          Aqu&iacute; tienes un resumen de tu tienda hoy.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsCards.map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className={cn('p-2.5 rounded-lg text-white', card.color)}>
                <card.icon size={20} />
              </div>
              {card.change && (
                <span
                  className={cn(
                    'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
                    card.trend === 'up'
                      ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30'
                      : 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
                  )}
                >
                  {card.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {card.change}
                </span>
              )}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">{card.value}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                {card.label}
                {card.subtitle && (
                  <span className="text-neutral-400 dark:text-neutral-500 ml-1">
                    ({card.subtitle})
                  </span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders - takes 2 cols */}
        <div className="xl:col-span-2 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              &Oacute;rdenes Recientes
            </h2>
            <a
              href="/admin/ordenes"
              className="text-sm text-primary hover:text-primary-dark font-medium"
            >
              Ver todas
            </a>
          </div>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-700">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    # Orden
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Cliente
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Productos
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Fecha
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-neutral-100 dark:border-neutral-700/50 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900 dark:text-white">
                      {order.id}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300">
                      {order.client}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300 max-w-[200px] truncate">
                      {order.products}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900 dark:text-white">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={cn(
                          'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                          statusStyles[order.status]
                        )}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-500 dark:text-neutral-400">
                      {order.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-neutral-200 dark:divide-neutral-700">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    {order.id}
                  </span>
                  <span
                    className={cn(
                      'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                      statusStyles[order.status]
                    )}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{order.client}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    {formatPrice(order.total)}
                  </span>
                  <span className="text-xs text-neutral-500">{order.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Productos Top
            </h2>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-700/50">
            {topProducts.map((product, index) => (
              <div key={product.name} className="p-4 flex items-center gap-3 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors">
                <span className="text-sm font-bold text-neutral-400 w-5">{index + 1}</span>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {product.sold} vendidos
                  </p>
                </div>
                <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {formatPrice(product.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm p-5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Tendencia de Ventas
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              &Uacute;ltimos 6 meses
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <BarChart3 size={16} />
            Ingresos mensuales
          </div>
        </div>
        {/* Simple CSS bar chart */}
        <div className="flex items-end justify-between gap-3 h-40 px-2">
          {revenueMonths.map((month) => (
            <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex justify-center">
                <div
                  className="w-full max-w-[48px] bg-primary/20 dark:bg-primary/30 rounded-t-md relative overflow-hidden"
                  style={{ height: `${month.value}%` }}
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-md transition-all"
                    style={{ height: `${month.value}%` }}
                  />
                </div>
              </div>
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {month.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
