'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { cn, formatPrice, formatDate } from '@/lib/utils';

const mockOrders = [
  { id: 'ORD-001', orderNumber: 'PP-K8F2-A3B1', customer: 'Carlos Rodríguez', email: 'carlos@email.com', items: 3, total: 285000, status: 'delivered' as const, date: '2024-09-15' },
  { id: 'ORD-002', orderNumber: 'PP-L9G3-B4C2', customer: 'María Fernández', email: 'maria@email.com', items: 1, total: 1850000, status: 'shipped' as const, date: '2024-09-18' },
  { id: 'ORD-003', orderNumber: 'PP-M1H4-C5D3', customer: 'José Mora', email: 'jose@email.com', items: 2, total: 107000, status: 'confirmed' as const, date: '2024-09-20' },
  { id: 'ORD-004', orderNumber: 'PP-N2I5-D6E4', customer: 'Ana López', email: 'ana@email.com', items: 4, total: 520000, status: 'pending' as const, date: '2024-09-22' },
  { id: 'ORD-005', orderNumber: 'PP-O3J6-E7F5', customer: 'Pedro Jiménez', email: 'pedro@email.com', items: 1, total: 685000, status: 'processing' as const, date: '2024-09-23' },
  { id: 'ORD-006', orderNumber: 'PP-P4K7-F8G6', customer: 'Laura Solano', email: 'laura@email.com', items: 2, total: 93000, status: 'cancelled' as const, date: '2024-09-10' },
  { id: 'ORD-007', orderNumber: 'PP-Q5L8-G9H7', customer: 'Roberto Vargas', email: 'roberto@email.com', items: 5, total: 412000, status: 'delivered' as const, date: '2024-09-08' },
  { id: 'ORD-008', orderNumber: 'PP-R6M9-H1I8', customer: 'Daniela Castro', email: 'daniela@email.com', items: 1, total: 175000, status: 'pending' as const, date: '2024-09-24' },
];

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

const statusConfig: Record<OrderStatus, { label: string; styles: string; icon: typeof Clock }> = {
  pending: {
    label: 'Pendiente',
    styles: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    icon: Clock,
  },
  confirmed: {
    label: 'Confirmada',
    styles: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    icon: CheckCircle,
  },
  processing: {
    label: 'Procesando',
    styles: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    icon: Package,
  },
  shipped: {
    label: 'Enviada',
    styles: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    icon: Truck,
  },
  delivered: {
    label: 'Entregada',
    styles: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    icon: CheckCircle,
  },
  cancelled: {
    label: 'Cancelada',
    styles: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    icon: XCircle,
  },
};

const filterTabs: { label: string; value: string }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Pendientes', value: 'pending' },
  { label: 'Confirmadas', value: 'confirmed' },
  { label: 'Enviadas', value: 'shipped' },
  { label: 'Entregadas', value: 'delivered' },
  { label: 'Canceladas', value: 'cancelled' },
];

export default function OrdenesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = mockOrders.filter((order) => {
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Gesti&oacute;n de &Oacute;rdenes
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {mockOrders.length} &oacute;rdenes en total
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium text-sm transition-colors shadow-sm">
          <Filter size={18} />
          Exportar
          <ChevronDown size={16} />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  activeTab === tab.value
                    ? 'bg-[#00B4D8] text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                )}
              >
                {tab.label}
                {tab.value !== 'all' && (
                  <span className="ml-1.5 text-xs opacity-75">
                    ({mockOrders.filter((o) => o.status === tab.value).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              placeholder="Buscar por n&uacute;mero de orden o cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-700 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800">
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  # Orden
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Items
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
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const config = statusConfig[order.status];
                const StatusIcon = config.icon;
                return (
                  <tr
                    key={order.id}
                    className="border-b border-neutral-100 dark:border-neutral-700/50 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-medium text-neutral-900 dark:text-white">
                        {order.orderNumber}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                          {order.customer}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {order.email}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300">
                      {order.items} {order.items === 1 ? 'item' : 'items'}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900 dark:text-white">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
                          config.styles
                        )}
                      >
                        <StatusIcon size={12} />
                        {config.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-neutral-500 dark:text-neutral-400">
                      {formatDate(order.date)}
                    </td>
                    <td className="px-5 py-3.5">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-primary hover:bg-primary/10 transition-colors">
                        <Eye size={16} />
                        Ver
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Package size={40} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-3" />
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      No se encontraron &oacute;rdenes con los filtros seleccionados.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-neutral-200 dark:divide-neutral-700">
          {filteredOrders.map((order) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;
            return (
              <div key={order.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    {order.orderNumber}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
                      config.styles
                    )}
                  >
                    <StatusIcon size={12} />
                    {config.label}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-neutral-700 dark:text-neutral-200">{order.customer}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{order.email}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {formatPrice(order.total)}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      {order.items} {order.items === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    {formatDate(order.date)}
                  </span>
                </div>
                <div className="flex justify-end pt-1">
                  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-primary hover:bg-primary/10 transition-colors">
                    <Eye size={16} />
                    Ver
                  </button>
                </div>
              </div>
            );
          })}
          {filteredOrders.length === 0 && (
            <div className="px-5 py-12 text-center">
              <Package size={40} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-3" />
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                No se encontraron &oacute;rdenes con los filtros seleccionados.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
