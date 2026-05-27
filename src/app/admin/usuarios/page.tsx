'use client';

import { useState } from 'react';
import {
  Users,
  Shield,
  UserCheck,
  UserPlus,
  Search,
  Edit,
  Eye,
  MoreVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mockUsers = [
  { id: '1', name: 'Admin Pigo Pérez', email: 'admin@pigoperez.com', role: 'admin' as const, status: 'active', date: '2023-01-15', avatar: null, orders: 0 },
  { id: '2', name: 'Carlos Rodríguez', email: 'carlos@email.com', role: 'customer' as const, status: 'active', date: '2024-03-20', avatar: null, orders: 5 },
  { id: '3', name: 'María Fernández', email: 'maria@email.com', role: 'customer' as const, status: 'active', date: '2024-05-10', avatar: null, orders: 3 },
  { id: '4', name: 'José Mora', email: 'jose@email.com', role: 'customer' as const, status: 'active', date: '2024-06-01', avatar: null, orders: 2 },
  { id: '5', name: 'Ana López', email: 'ana@email.com', role: 'customer' as const, status: 'inactive', date: '2024-02-14', avatar: null, orders: 1 },
  { id: '6', name: 'Pedro Jiménez', email: 'pedro@email.com', role: 'customer' as const, status: 'active', date: '2024-07-22', avatar: null, orders: 8 },
  { id: '7', name: 'Laura Solano', email: 'laura@email.com', role: 'admin' as const, status: 'active', date: '2023-06-01', avatar: null, orders: 0 },
];

const statsCards = [
  {
    label: 'Total Usuarios',
    value: mockUsers.length,
    icon: Users,
    color: 'bg-blue-500',
  },
  {
    label: 'Administradores',
    value: mockUsers.filter((u) => u.role === 'admin').length,
    icon: Shield,
    color: 'bg-purple-500',
  },
  {
    label: 'Clientes Activos',
    value: mockUsers.filter((u) => u.role === 'customer' && u.status === 'active').length,
    icon: UserCheck,
    color: 'bg-emerald-500',
  },
  {
    label: 'Nuevos este Mes',
    value: 3,
    icon: UserPlus,
    color: 'bg-orange-500',
  },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function UsuariosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Gesti&oacute;n de Usuarios
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
          Administra los usuarios y sus permisos.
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

      {/* Search */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-700 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800">
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Email
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Rol
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Fecha Registro
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Estado
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-neutral-100 dark:border-neutral-700/50 hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0',
                        user.role === 'admin'
                          ? 'bg-[#00B4D8]/15 text-[#00B4D8]'
                          : 'bg-neutral-200 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-300'
                      )}>
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {user.orders} {user.orders === 1 ? 'orden' : '&oacute;rdenes'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-neutral-600 dark:text-neutral-300">
                    {user.email}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
                        user.role === 'admin'
                          ? 'bg-[#00B4D8]/10 text-[#00B4D8] dark:bg-[#00B4D8]/20 dark:text-[#00B4D8]'
                          : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-400'
                      )}
                    >
                      {user.role === 'admin' && <Shield size={12} />}
                      {user.role === 'admin' ? 'Admin' : 'Cliente'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-neutral-500 dark:text-neutral-400">
                    {new Intl.DateTimeFormat('es-CR', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }).format(new Date(user.date))}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                        user.status === 'active'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      )}
                    >
                      {user.status === 'active' ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="relative flex items-center gap-1">
                      <button className="p-1.5 rounded-lg text-neutral-500 hover:text-primary hover:bg-primary/10 transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1.5 rounded-lg text-neutral-500 hover:text-primary hover:bg-primary/10 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
                        className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {openMenuId === user.id && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-1 z-50">
                            <button
                              onClick={() => setOpenMenuId(null)}
                              className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 w-full text-left"
                            >
                              <Eye size={14} />
                              Ver perfil
                            </button>
                            <button
                              onClick={() => setOpenMenuId(null)}
                              className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 w-full text-left"
                            >
                              <Edit size={14} />
                              Editar
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <Users size={40} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-3" />
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      No se encontraron usuarios.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0',
                user.role === 'admin'
                  ? 'bg-[#00B4D8]/15 text-[#00B4D8]'
                  : 'bg-neutral-200 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-300'
              )}>
                {getInitials(user.name)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {user.email}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'inline-flex px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0',
                      user.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    )}
                  >
                    {user.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
                      user.role === 'admin'
                        ? 'bg-[#00B4D8]/10 text-[#00B4D8]'
                        : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-400'
                    )}
                  >
                    {user.role === 'admin' && <Shield size={10} />}
                    {user.role === 'admin' ? 'Admin' : 'Cliente'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg text-neutral-500 hover:text-primary hover:bg-primary/10 transition-colors">
                      <Edit size={14} />
                    </button>
                    <button className="p-1.5 rounded-lg text-neutral-500 hover:text-primary hover:bg-primary/10 transition-colors">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredUsers.length === 0 && (
          <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-8 text-center shadow-sm">
            <Users size={40} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-3" />
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No se encontraron usuarios.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
