'use client'

import { TrendingUp, Users, CreditCard, Package, ArrowUpRight } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { adminKPIs, lineChartData, barChartData } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'

const kpiCards = [
  {
    label: 'Total usuarios',
    value: adminKPIs.totalUsuarios.toLocaleString('es-MX'),
    change: `+${adminKPIs.crecimientoUsuarios}%`,
    icon: Users,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    label: 'Suscripciones activas',
    value: adminKPIs.suscripcionesActivas.toLocaleString('es-MX'),
    change: '+8.2%',
    icon: CreditCard,
    color: 'bg-primary/10 text-primary',
  },
  {
    label: 'Ingresos del mes',
    value: formatPrice(adminKPIs.ingresosMes),
    change: `+${adminKPIs.crecimientoIngresos}%`,
    icon: TrendingUp,
    color: 'bg-accent/10 text-accent',
  },
  {
    label: 'Pedidos del mes',
    value: adminKPIs.pedidosMes.toLocaleString('es-MX'),
    change: '+5.7%',
    icon: Package,
    color: 'bg-amber-50 text-amber-600',
  },
]

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen de actividad — Marzo 2025</p>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {kpiCards.map((kpi, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.color}`}>
                <kpi.icon size={20} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <ArrowUpRight size={12} /> {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 mb-1">{kpi.value}</p>
            <p className="text-sm text-gray-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Line chart */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-base font-bold text-gray-900 mb-5">Ingresos y usuarios — últimos 6 meses</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 12 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value, name) => [
                  name === 'ingresos' ? formatPrice(Number(value ?? 0)) : (value ?? 0),
                  name === 'ingresos' ? 'Ingresos' : 'Usuarios'
                ]}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="ingresos" stroke="#2E6B5E" strokeWidth={2.5} dot={{ r: 4 }} name="ingresos" />
              <Line yAxisId="right" type="monotone" dataKey="usuarios" stroke="#C4714A" strokeWidth={2.5} dot={{ r: 4 }} name="usuarios" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-base font-bold text-gray-900 mb-5">Ventas por categoría</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="categoria" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => [value ?? 0, 'Ventas']} />
              <Bar dataKey="ventas" fill="#2E6B5E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
