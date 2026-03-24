'use client'

import { useState } from 'react'
import { Copy, Check, Gift, Users, DollarSign, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { useMock } from '@/lib/mock-context'
import { referidos } from '@/lib/mock-data'
import { formatPrice, formatDate, cn } from '@/lib/utils'

const estadoColors: Record<string, string> = {
  activo: 'bg-green-100 text-green-700',
  pendiente: 'bg-amber-100 text-amber-700',
  cancelado: 'bg-red-100 text-red-700',
}

export default function ReferidosPage() {
  const { usuario } = useMock()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(usuario.codigoReferido)
    setCopied(true)
    toast.success('Código copiado al portapapeles')
    setTimeout(() => setCopied(false), 2500)
  }

  const referidosActivos = referidos.filter(r => r.estado === 'activo').length
  const creditoTotal = referidos.reduce((a, r) => a + r.creditoGenerado, 0)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <span className="text-accent text-sm font-semibold uppercase tracking-wider">Programa de referidos</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-1">Mis referidos</h1>
        <p className="text-gray-500 mt-2">Comparte tu código y gana crédito por cada amiga que se suscriba.</p>
      </div>

      {/* Referral code */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary-light rounded-3xl p-8 text-white mb-8 shadow-medium">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
            <Gift size={32} className="text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-white/80 text-sm mb-1">Tu código de referido único</p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <span className="text-3xl font-extrabold tracking-widest">{usuario.codigoReferido}</span>
              <button
                onClick={handleCopy}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
                  copied
                    ? 'bg-green-500 text-white'
                    : 'bg-white/20 hover:bg-white/30 text-white'
                )}
              >
                {copied ? <><Check size={14} /> ¡Copiado!</> : <><Copy size={14} /> Copiar código</>}
              </button>
            </div>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-xs mb-1">Por cada referida activa</p>
            <p className="text-3xl font-extrabold">$150</p>
            <p className="text-white/70 text-xs">de crédito</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Users, label: 'Total referidas', value: usuario.referidosHechos, color: 'text-primary', bg: 'bg-primary/10' },
          { icon: Users, label: 'Referidas activas', value: referidosActivos, color: 'text-green-600', bg: 'bg-green-100' },
          { icon: DollarSign, label: 'Crédito ganado', value: formatPrice(creditoTotal), color: 'text-accent', bg: 'bg-accent/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-card p-5 flex items-center gap-4">
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', stat.bg)}>
              <stat.icon size={22} className={stat.color} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">{stat.label}</p>
              <p className={cn('text-xl font-extrabold mt-0.5', stat.color)}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Referrals table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Historial de referidos</h2>
        </div>
        {referidos.length === 0 ? (
          <div className="py-12 text-center text-gray-500 text-sm">Aún no tienes referidos</div>
        ) : (
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Amiga</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Fecha</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Estado</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Crédito</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {referidos.map(ref => (
                <tr key={ref.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-gray-800">{ref.nombre}</p>
                    <p className="text-xs text-gray-500">{ref.email}</p>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <p className="text-sm text-gray-600">{formatDate(ref.fecha)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full capitalize', estadoColors[ref.estado])}>
                      {ref.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn('text-sm font-bold', ref.creditoGenerado > 0 ? 'text-primary' : 'text-gray-400')}>
                      {ref.creditoGenerado > 0 ? formatPrice(ref.creditoGenerado) : '—'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* How it works */}
      <div className="bg-white rounded-2xl shadow-card p-6">
        <h2 className="text-base font-bold text-gray-900 mb-5">¿Cómo funciona?</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { num: '1', title: 'Comparte tu código', desc: 'Envía tu código único a tus amigas por WhatsApp, redes sociales o correo.' },
            { num: '2', title: 'Se suscriben', desc: 'Tu amiga usa el código al suscribirse y recibe $100 de descuento en su primer mes.' },
            { num: '3', title: 'Ganas crédito', desc: 'Cuando su suscripción se activa, recibes $150 de crédito para usar en tienda.' },
          ].map(step => (
            <div key={step.num} className="flex gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                {step.num}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 mb-1">{step.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">El crédito no expira y se aplica automáticamente en tu próxima compra.</p>
          <button className="flex items-center gap-1.5 text-primary text-xs font-semibold hover:text-primary-light transition-colors">
            Ver términos <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}
