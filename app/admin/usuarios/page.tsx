'use client'

import { useState } from 'react'
import { X, Eye, Crown } from 'lucide-react'
import { mockUsers, MockUser } from '@/lib/mock-data'
import { formatDate, formatPrice, cn } from '@/lib/utils'

const rolColors: Record<string, string> = {
  premium: 'bg-accent/10 text-accent',
  user: 'bg-blue-50 text-blue-600',
  guest: 'bg-gray-100 text-gray-500',
  admin: 'bg-primary/10 text-primary',
}

const planLabels: Record<string, string> = {
  mensual: 'Mensual',
  trimestral: 'Trimestral',
  anual: 'Anual',
  '': 'Sin plan',
}

export default function AdminUsuariosPage() {
  const [selectedUser, setSelectedUser] = useState<MockUser | null>(null)
  const [search, setSearch] = useState('')

  const filteredUsers = mockUsers.filter(u =>
    u.nombre.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Usuarios</h1>
          <p className="text-gray-500 text-sm mt-1">{mockUsers.length} usuarios registrados</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar por nombre o correo..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <table className="w-full min-w-[640px]">
          <thead className="bg-secondary/50 border-b border-gray-100">
            <tr>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Usuario</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Registro</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Rol</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Plan</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Estado</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredUsers.map(u => (
              <tr key={u.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {u.nombre.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{u.nombre}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <p className="text-sm text-gray-600">{formatDate(u.fechaRegistro)}</p>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full capitalize inline-flex items-center gap-1', rolColors[u.rol])}>
                    {u.rol === 'premium' && <Crown size={10} />}
                    {u.rol}
                  </span>
                </td>
                <td className="px-5 py-4 text-center hidden md:table-cell">
                  <span className="text-sm text-gray-600">{planLabels[u.plan] || '—'}</span>
                </td>
                <td className="px-5 py-4 text-center hidden md:table-cell">
                  <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', u.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600')}>
                    {u.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => setSelectedUser(u)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <Eye size={12} /> Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User drawer */}
      {selectedUser && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setSelectedUser(null)} />
          <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-medium flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">Detalle de usuario</h3>
              <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Avatar */}
              <div className="flex items-center gap-4 bg-secondary rounded-2xl p-5">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {selectedUser.nombre.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{selectedUser.nombre}</p>
                  <p className="text-sm text-gray-500">{selectedUser.email}</p>
                  <span className={cn('text-xs font-semibold px-2 py-0.5 rounded-full capitalize', rolColors[selectedUser.rol])}>
                    {selectedUser.rol}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Referidos', value: selectedUser.referidosHechos },
                  { label: 'Crédito', value: formatPrice(selectedUser.creditoGanado) },
                  { label: 'Plan', value: planLabels[selectedUser.plan] || '—' },
                  { label: 'Estado', value: selectedUser.activo ? 'Activo' : 'Inactivo' },
                ].map((s, i) => (
                  <div key={i} className="bg-secondary rounded-xl p-3">
                    <p className="text-xs text-gray-500">{s.label}</p>
                    <p className="font-semibold text-gray-800 text-sm mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Preferences */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Preferencias</p>
                {Object.keys(selectedUser.preferencias).length === 0 ? (
                  <p className="text-sm text-gray-400">Sin preferencias definidas</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(selectedUser.preferencias).map(([key, val]) => (
                      <span
                        key={key}
                        className={cn('text-xs px-3 py-1.5 rounded-full font-medium capitalize', val ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-400 line-through')}
                      >
                        {key}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Fecha de registro</p>
                <p className="text-sm text-gray-700">{formatDate(selectedUser.fechaRegistro)}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
