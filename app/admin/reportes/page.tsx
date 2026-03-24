'use client'

import { useState } from 'react'
import { Download, Filter } from 'lucide-react'
import { toast } from 'sonner'
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { areaChartData, pieChartData, stackedBarData, mockOrders } from '@/lib/mock-data'
import { formatPrice, formatDate, cn } from '@/lib/utils'

const RADIAN = Math.PI / 180
const renderCustomLabel = (props: { cx?: number; cy?: number; midAngle?: number; innerRadius?: number; outerRadius?: number; percent?: number }) => {
  const { cx = 0, cy = 0, midAngle = 0, innerRadius = 0, outerRadius = 0, percent = 0 } = props
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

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

export default function AdminReportesPage() {
  const [fechaInicio, setFechaInicio] = useState('2024-10-01')
  const [fechaFin, setFechaFin] = useState('2025-03-31')

  const handleExport = (tipo: string) => {
    toast.success(`Exportando ${tipo}... (demo)`)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Reportes</h1>
          <p className="text-gray-500 text-sm mt-1">Análisis y métricas de negocio</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('CSV')}
            className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-secondary text-gray-700 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors shadow-card"
          >
            <Download size={14} /> Exportar CSV
          </button>
          <button
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-2 bg-primary hover:bg-primary-light text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <Download size={14} /> Exportar PDF
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-card p-4 mb-8 flex flex-wrap items-center gap-4">
        <Filter size={16} className="text-gray-500" />
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-500 uppercase">Desde</label>
          <input
            type="date"
            value={fechaInicio}
            onChange={e => setFechaInicio(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-500 uppercase">Hasta</label>
          <input
            type="date"
            value={fechaFin}
            onChange={e => setFechaFin(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <button className="bg-primary hover:bg-primary-light text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
          Aplicar
        </button>
      </div>

      {/* Charts grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Area chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-base font-bold text-gray-900 mb-5">Ingresos por plan de suscripción</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={areaChartData}>
              <defs>
                <linearGradient id="mensual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2E6B5E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2E6B5E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="trimestral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4714A" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C4714A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="anual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1f4a41" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1f4a41" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v, name) => [formatPrice(Number(v ?? 0)), String(name).charAt(0).toUpperCase() + String(name).slice(1)]} />
              <Legend />
              <Area type="monotone" dataKey="mensual" stroke="#2E6B5E" fill="url(#mensual)" strokeWidth={2} />
              <Area type="monotone" dataKey="trimestral" stroke="#C4714A" fill="url(#trimestral)" strokeWidth={2} />
              <Area type="monotone" dataKey="anual" stroke="#1f4a41" fill="url(#anual)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-base font-bold text-gray-900 mb-5">Distribución por plan</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {pieChartData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stacked bar */}
      <div className="bg-white rounded-2xl shadow-card p-6 mb-8">
        <h2 className="text-base font-bold text-gray-900 mb-5">Suscripciones: nuevas, renovadas y canceladas</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={stackedBarData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="nuevos" name="Nuevos" stackId="a" fill="#C4714A" />
            <Bar dataKey="renovados" name="Renovados" stackId="a" fill="#2E6B5E" />
            <Bar dataKey="cancelados" name="Cancelados" stackId="a" fill="#f87171" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Últimos pedidos</h2>
          <button
            onClick={() => handleExport('pedidos')}
            className="flex items-center gap-1.5 text-xs text-primary font-medium hover:text-primary-light"
          >
            <Download size={12} /> Exportar
          </button>
        </div>
        <table className="w-full min-w-[520px]">
          <thead className="bg-secondary/50">
            <tr>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Pedido</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Fecha</th>
              <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Estado</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {mockOrders.map(order => (
              <tr key={order.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-gray-800">{order.id}</p>
                  <p className="text-xs text-gray-500">{order.productos.length} producto{order.productos.length !== 1 ? 's' : ''}</p>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <p className="text-sm text-gray-600">{formatDate(order.fecha)}</p>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', estadoColors[order.estado])}>
                    {estadoLabels[order.estado]}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="font-bold text-gray-800 text-sm">{formatPrice(order.total)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
