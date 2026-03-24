'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { User, Package, CreditCard, Settings, ChevronRight, Crown, AlertTriangle, Check } from 'lucide-react'
import { useMock } from '@/lib/mock-context'
import { mockOrders, planes } from '@/lib/mock-data'
import { formatPrice, formatDate, cn } from '@/lib/utils'
import Link from 'next/link'

type Tab = 'cuenta' | 'pedidos' | 'suscripcion' | 'preferencias'

const estadoColors: Record<string, string> = {
  entregado: 'bg-green-100 text-green-700',
  en_camino: 'bg-blue-100 text-blue-700',
  procesando: 'bg-amber-100 text-amber-700',
  cancelado: 'bg-red-100 text-red-700',
}

const estadoLabels: Record<string, string> = {
  entregado: 'Entregado',
  en_camino: 'En camino',
  procesando: 'Procesando',
  cancelado: 'Cancelado',
}

const preferenciasOpciones = [
  { id: 'yoga', label: 'Yoga & Meditación', emoji: '🧘' },
  { id: 'aromaterapia', label: 'Aromaterapia', emoji: '🌿' },
  { id: 'skincare', label: 'Skincare', emoji: '✨' },
  { id: 'suplementos', label: 'Suplementos', emoji: '💊' },
  { id: 'bienestar_mental', label: 'Bienestar mental', emoji: '🧠' },
  { id: 'nutricion', label: 'Nutrición', emoji: '🥗' },
]

export default function PerfilPage() {
  const { usuario, actualizarUsuario, actualizarPreferencias, cancelarSuscripcion } = useMock()
  const [activeTab, setActiveTab] = useState<Tab>('cuenta')
  const [showCancelModal, setShowCancelModal] = useState(false)

  // Form state
  const [nombre, setNombre] = useState(usuario.nombre)
  const [email, setEmail] = useState(usuario.email)
  const [telefono, setTelefono] = useState(usuario.telefono)
  const [direccion, setDireccion] = useState(usuario.direccion)

  const [editPrefs, setEditPrefs] = useState(false)
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      Object.entries(usuario.suscripcion.preferencias).map(([k, v]) => [k, Boolean(v)])
    )
  )

  const isPremium = usuario.rol === 'premium' || usuario.rol === 'admin'
  const currentPlan = planes.find(p => p.id === usuario.suscripcion.plan)

  const handleSaveCuenta = () => {
    actualizarUsuario({ nombre, email, telefono, direccion })
    toast.success('Perfil actualizado correctamente')
  }

  const handleSavePrefs = () => {
    actualizarPreferencias(prefs)
    setEditPrefs(false)
    toast.success('Preferencias guardadas')
  }

  const handleCancel = () => {
    cancelarSuscripcion()
    setShowCancelModal(false)
    toast.success('Suscripción cancelada')
  }

  const tabs = [
    { id: 'cuenta' as Tab, label: 'Mi cuenta', icon: User },
    { id: 'pedidos' as Tab, label: 'Mis pedidos', icon: Package },
    { id: 'suscripcion' as Tab, label: 'Mi suscripción', icon: CreditCard },
    { id: 'preferencias' as Tab, label: 'Mis preferencias', icon: Settings },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Mi perfil</h1>
        <p className="text-gray-500 mt-1">Gestiona tu cuenta y suscripción</p>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow-card p-4 space-y-1">
            {/* User card */}
            <div className="flex items-center gap-3 p-3 mb-3 border-b border-gray-100 pb-5">
              <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
                {usuario.nombre.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{usuario.nombre}</p>
                {isPremium && (
                  <span className="inline-flex items-center gap-1 text-xs text-accent font-medium">
                    <Crown size={10} /> Premium
                  </span>
                )}
              </div>
            </div>

            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left',
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 hover:bg-secondary hover:text-primary'
                )}
              >
                <tab.icon size={16} />
                {tab.label}
                {activeTab === tab.id && <ChevronRight size={14} className="ml-auto" />}
              </button>
            ))}

            <div className="pt-3 border-t border-gray-100">
              <Link
                href="/perfil/referidos"
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-secondary hover:text-primary transition-colors"
              >
                <User size={16} />
                Mis referidos
              </Link>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="md:col-span-3">
          {/* Mi cuenta */}
          {activeTab === 'cuenta' && (
            <div className="bg-white rounded-2xl shadow-card p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Información personal</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Nombre completo', value: nombre, setter: setNombre, type: 'text' },
                  { label: 'Correo electrónico', value: email, setter: setEmail, type: 'email' },
                  { label: 'Teléfono', value: telefono, setter: setTelefono, type: 'tel' },
                ].map(field => (
                  <div key={field.label}>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      value={field.value}
                      onChange={e => field.setter(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-secondary"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Dirección de envío</label>
                  <input
                    type="text"
                    value={direccion}
                    onChange={e => setDireccion(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-secondary"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveCuenta}
                className="mt-6 bg-primary hover:bg-primary-light text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
              >
                Guardar cambios
              </button>
            </div>
          )}

          {/* Mis pedidos */}
          {activeTab === 'pedidos' && (
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">Historial de pedidos</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {mockOrders.map(order => (
                  <div key={order.id} className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{order.id}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{formatDate(order.fecha)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn('text-xs font-semibold px-3 py-1 rounded-full', estadoColors[order.estado])}>
                          {estadoLabels[order.estado]}
                        </span>
                        <span className="font-bold text-primary text-sm">{formatPrice(order.total)}</span>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      {order.productos.map((prod, i) => (
                        <div key={i} className="flex justify-between text-sm text-gray-600">
                          <span>{prod.cantidad}x {prod.nombre}</span>
                          <span className="text-gray-800 font-medium">{formatPrice(prod.precio * prod.cantidad)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mi suscripción */}
          {activeTab === 'suscripcion' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Estado de suscripción</h2>
                {isPremium && usuario.suscripcion.activa ? (
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Crown size={22} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">Plan {currentPlan?.nombre || usuario.suscripcion.plan}</p>
                        <p className="text-sm text-green-600 font-medium flex items-center gap-1">
                          <Check size={13} /> Activa
                        </p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-xl font-extrabold text-primary">{currentPlan ? formatPrice(currentPlan.precio) : ''}</p>
                        <p className="text-xs text-gray-500">/ {currentPlan?.periodo}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="bg-secondary rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Próxima renovación</p>
                        <p className="font-semibold text-gray-800 text-sm">{formatDate(usuario.suscripcion.fechaRenovacion)}</p>
                      </div>
                      <div className="bg-secondary rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Crédito acumulado</p>
                        <p className="font-semibold text-primary text-sm">{formatPrice(usuario.creditoGanado)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowCancelModal(true)}
                      className="text-sm text-red-500 hover:text-red-600 font-medium hover:underline transition-colors"
                    >
                      Cancelar suscripción
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-5">No tienes una suscripción activa.</p>
                    <Link
                      href="/suscripciones"
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                    >
                      <Crown size={16} /> Ver planes
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mis preferencias */}
          {activeTab === 'preferencias' && (
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Preferencias de bienestar</h2>
                {!editPrefs && (
                  <button
                    onClick={() => setEditPrefs(true)}
                    className="text-sm text-primary font-medium hover:text-primary-light transition-colors"
                  >
                    Editar
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {preferenciasOpciones.map(pref => (
                  <button
                    key={pref.id}
                    onClick={() => editPrefs && setPrefs(prev => ({ ...prev, [pref.id]: !prev[pref.id] }))}
                    disabled={!editPrefs}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium text-left transition-all',
                      prefs[pref.id]
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-gray-200 text-gray-500',
                      editPrefs && !prefs[pref.id] && 'hover:border-primary/40 cursor-pointer',
                      !editPrefs && 'cursor-default'
                    )}
                  >
                    <span className="text-base">{pref.emoji}</span>
                    {pref.label}
                    {!!prefs[pref.id] && <Check size={14} className="ml-auto" />}
                  </button>
                ))}
              </div>
              {editPrefs && (
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={handleSavePrefs}
                    className="bg-primary hover:bg-primary-light text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => {
                      setPrefs(Object.fromEntries(Object.entries(usuario.suscripcion.preferencias).map(([k, v]) => [k, Boolean(v)])))
                      setEditPrefs(false)
                    }}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Cancel modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-medium">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <AlertTriangle size={28} className="text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">¿Cancelar suscripción?</h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              Perderás acceso a las clases, descuentos y productos exclusivos al terminar tu periodo actual.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl text-sm transition-colors"
              >
                Mantener plan
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
              >
                Sí, cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
