'use client'

import { useState } from 'react'
import { X, Package, Crown } from 'lucide-react'
import { mockUsers, planes } from '@/lib/mock-data'
import { formatDate, formatPrice, cn } from '@/lib/utils'

const suscripciones = mockUsers
  .filter(u => u.plan && u.rol === 'premium')
  .map((u, i) => ({
    id: `sub-${i + 1}`,
    usuario: u.nombre,
    email: u.email,
    plan: u.plan,
    activo: u.activo,
    fechaRegistro: u.fechaRegistro,
    creditoGanado: u.creditoGanado,
    referidos: u.referidosHechos,
  }))

const boxContents: Record<string, string[]> = {
  mensual: [
    'Aceite Esencial de Lavanda (10ml)',
    'Sérum de Vitamina C (30ml)',
    'Magnesio Glicinato (30 cáps.)',
    'Correa de Yoga de Algodón',
  ],
  trimestral: [
    'Difusor Ultrasónico Bamboo',
    'Aceite Esencial de Eucalipto (20ml)',
    'Colágeno Marino Premium (60 serv.)',
    'Crema Hidratante Rosa Mosqueta',
    'Bloques de Yoga de Corcho',
  ],
  anual: [
    'Mat de Yoga Premium 6mm',
    'Ashwagandha KSM-66 Premium (60 cáps.)',
    'Mascarilla de Arcilla Kaolín',
    'Aceite Esencial de Lavanda (30ml)',
    'Colágeno Marino Premium (90 serv.)',
    'Set completo de aromaterapia',
  ],
}

export default function AdminSuscripcionesPage() {
  const [selectedSub, setSelectedSub] = useState<typeof suscripciones[0] | null>(null)

  const planData = planes.reduce((acc, p) => {
    acc[p.id] = { nombre: p.nombre, precio: p.precio, periodo: p.periodo }
    return acc
  }, {} as Record<string, { nombre: string; precio: number; periodo: string }>)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Suscripciones</h1>
        <p className="text-gray-500 text-sm mt-1">{suscripciones.length} suscripciones activas</p>
      </div>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {planes.map(plan => {
          const count = suscripciones.filter(s => s.plan === plan.id).length
          return (
            <div key={plan.id} className="bg-white rounded-2xl shadow-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <Crown size={18} className="text-primary" />
                <p className="font-bold text-gray-800">{plan.nombre}</p>
              </div>
              <p className="text-3xl font-extrabold text-primary mb-1">{count}</p>
              <p className="text-sm text-gray-500">{formatPrice(plan.precio)} / {plan.periodo}</p>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <table className="w-full min-w-[640px]">
          <thead className="bg-secondary/50 border-b border-gray-100">
            <tr>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Suscriptora</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Plan</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Desde</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Estado</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Caja</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {suscripciones.map(sub => (
              <tr key={sub.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {sub.usuario.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{sub.usuario}</p>
                      <p className="text-xs text-gray-500">{sub.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className="text-sm font-semibold text-primary capitalize">
                    {planData[sub.plan]?.nombre || sub.plan}
                  </span>
                </td>
                <td className="px-5 py-4 text-center hidden sm:table-cell">
                  <p className="text-sm text-gray-600">{formatDate(sub.fechaRegistro)}</p>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', sub.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600')}>
                    {sub.activo ? 'Activa' : 'Cancelada'}
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={() => setSelectedSub(sub)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <Package size={12} /> Ver caja
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Box modal */}
      {selectedSub && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-medium">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Caja del mes</h3>
                <p className="text-xs text-gray-500">{selectedSub.usuario} · Plan {planData[selectedSub.plan]?.nombre}</p>
              </div>
              <button onClick={() => setSelectedSub(null)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div className="space-y-2.5 mb-6">
              {(boxContents[selectedSub.plan] || []).map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-secondary rounded-xl px-4 py-3">
                  <Package size={14} className="text-primary shrink-0" />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">Valor estimado de la caja</span>
              <span className="font-bold text-primary">{formatPrice(planData[selectedSub.plan]?.precio || 0)}</span>
            </div>
            <button
              onClick={() => setSelectedSub(null)}
              className="mt-4 w-full bg-primary hover:bg-primary-light text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
