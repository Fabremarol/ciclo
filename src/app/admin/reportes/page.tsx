'use client';

import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Package,
  Calendar,
  Download,
  BarChart3,
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

const monthlyRevenue = [
  { month: 'Ene', revenue: 2800000 },
  { month: 'Feb', revenue: 3200000 },
  { month: 'Mar', revenue: 2950000 },
  { month: 'Abr', revenue: 3800000 },
  { month: 'May', revenue: 4100000 },
  { month: 'Jun', revenue: 3600000 },
  { month: 'Jul', revenue: 4250000 },
  { month: 'Ago', revenue: 4800000 },
  { month: 'Sep', revenue: 5200000 },
];

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue));
const totalRevenue = monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0);
const avgTicket = Math.round(totalRevenue / 348);

const kpiCards = [
  {
    label: 'Ventas Totales',
    value: formatPrice(totalRevenue),
    change: '+18.2%',
    icon: DollarSign,
    color: 'bg-emerald-500',
  },
  {
    label: 'Ticket Promedio',
    value: formatPrice(avgTicket),
    change: '+5.4%',
    icon: ShoppingCart,
    color: 'bg-blue-500',
  },
  {
    label: 'Tasa de Conversión',
    value: '3.8%',
    change: '+0.6%',
    icon: TrendingUp,
    color: 'bg-purple-500',
  },
  {
    label: 'Productos Vendidos',
    value: '1,247',
    change: '+22%',
    icon: Package,
    color: 'bg-orange-500',
  },
];

const topCategories = [
  { name: 'Bicicletas', itemsSold: 89, revenue: 12450000 },
  { name: 'Componentes', itemsSold: 234, revenue: 8920000 },
  { name: 'Accesorios', itemsSold: 412, revenue: 5680000 },
  { name: 'Vestimenta', itemsSold: 187, revenue: 3240000 },
  { name: 'Llantas y Neumáticos', itemsSold: 156, revenue: 2890000 },
];

const topProducts = [
  { name: 'Trek Domane SL 5', units: 24, revenue: 44400000 },
  { name: 'Continental GP 5000 S TR', units: 89, revenue: 3738000 },
  { name: 'Shimano Ultegra R8100 Di2', units: 18, revenue: 22500000 },
  { name: 'Giant Revolt Advanced 2', units: 15, revenue: 20250000 },
  { name: 'Giro Aether MIPS', units: 42, revenue: 7770000 },
];

export default function ReportesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Reportes y Anal&iacute;ticas
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Resumen de rendimiento del negocio.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Date range selector (visual only) */}
          <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm text-neutral-700 dark:text-neutral-200 shadow-sm">
            <Calendar size={16} className="text-neutral-400" />
            <span>Ene 2024 - Sep 2024</span>
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium text-sm transition-colors shadow-sm">
            <Download size={18} />
            Exportar
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className={cn('p-2.5 rounded-lg text-white', card.color)}>
                <card.icon size={20} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full text-emerald-700 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30">
                <TrendingUp size={12} />
                {card.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">{card.value}</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                {card.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm p-5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Ingresos Mensuales
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Enero - Septiembre 2024
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <BarChart3 size={16} />
            Total: {formatPrice(totalRevenue)}
          </div>
        </div>
        {/* Bar chart */}
        <div className="flex items-end justify-between gap-3 h-52 px-2">
          {monthlyRevenue.map((month) => {
            const heightPercent = (month.revenue / maxRevenue) * 100;
            return (
              <div key={month.month} className="flex-1 flex flex-col items-center gap-2 group">
                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-neutral-700 dark:text-neutral-200 whitespace-nowrap">
                  {formatPrice(month.revenue)}
                </div>
                <div className="w-full flex justify-center flex-1 items-end">
                  <div
                    className="w-full max-w-[48px] bg-[#00B4D8]/20 dark:bg-[#00B4D8]/10 rounded-t-md relative overflow-hidden transition-all group-hover:bg-[#00B4D8]/30"
                    style={{ height: `${heightPercent}%` }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-[#00B4D8] rounded-t-md transition-all"
                      style={{ height: '100%' }}
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {month.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom grid: Categories + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Categories */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Top Categor&iacute;as
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              Por ingresos generados
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Categor&iacute;a
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Vendidos
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                    Ingresos
                  </th>
                </tr>
              </thead>
              <tbody>
                {topCategories.map((category) => (
                  <tr
                    key={category.name}
                    className="border-b border-neutral-100 dark:border-neutral-700/50 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900 dark:text-white">
                      {category.name}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300">
                      {category.itemsSold.toLocaleString()} items
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900 dark:text-white">
                      {formatPrice(category.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
          <div className="p-5 border-b border-neutral-200 dark:border-neutral-700">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Top Productos
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              Productos m&aacute;s vendidos
            </p>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-700/50">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="p-4 flex items-center gap-3 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors"
              >
                <span
                  className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                    index === 0
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : index === 1
                      ? 'bg-neutral-200 text-neutral-600 dark:bg-neutral-600 dark:text-neutral-300'
                      : index === 2
                      ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                      : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400'
                  )}
                >
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {product.units} unidades vendidas
                  </p>
                </div>
                <span className="text-sm font-semibold text-neutral-900 dark:text-white whitespace-nowrap">
                  {formatPrice(product.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
