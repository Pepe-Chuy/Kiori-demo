'use client'

import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { productos, Categoria } from '@/lib/mock-data'
import ProductCard from '@/components/ui/ProductCard'
import { cn } from '@/lib/utils'

const categorias: { id: Categoria | 'all'; label: string }[] = [
  { id: 'all', label: 'Todo' },
  { id: 'aromaterapia', label: 'Aromaterapia' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'suplementos', label: 'Suplementos' },
  { id: 'yoga', label: 'Yoga' },
]

const preciosFiltros = [
  { id: 'all', label: 'Cualquier precio' },
  { id: '0-300', label: 'Hasta $300' },
  { id: '300-500', label: '$300 - $500' },
  { id: '500-1000', label: '$500 - $1,000' },
  { id: '1000+', label: 'Más de $1,000' },
]

function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card animate-pulse">
      <div className="aspect-square bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-10 bg-gray-200 rounded-xl" />
      </div>
    </div>
  )
}

export default function TiendaPage() {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState<Categoria | 'all'>('all')
  const [precio, setPrecio] = useState('all')
  const [loading] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const productosFiltrados = useMemo(() => {
    return productos.filter(p => {
      const matchesBusqueda =
        p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(busqueda.toLowerCase())
      const matchesCategoria = categoria === 'all' || p.categoria === categoria
      const matchesPrecio = (() => {
        if (precio === 'all') return true
        if (precio === '0-300') return p.precio <= 300
        if (precio === '300-500') return p.precio > 300 && p.precio <= 500
        if (precio === '500-1000') return p.precio > 500 && p.precio <= 1000
        if (precio === '1000+') return p.precio > 1000
        return true
      })()
      return matchesBusqueda && matchesCategoria && matchesPrecio
    })
  }, [busqueda, categoria, precio])

  const clearFilters = () => {
    setBusqueda('')
    setCategoria('all')
    setPrecio('all')
  }

  const hasFilters = busqueda || categoria !== 'all' || precio !== 'all'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-accent text-sm font-semibold uppercase tracking-wider">Kiori Shop</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-1">Nuestra tienda</h1>
        <p className="text-gray-500 mt-2 max-w-lg">
          Productos cuidadosamente seleccionados para tu bienestar. {productos.length} productos disponibles.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-card p-4 sm:p-5 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-secondary placeholder-gray-400"
            />
          </div>

          {/* Mobile filter toggle */}
          <button
            className="sm:hidden flex items-center gap-2 px-4 py-2.5 bg-secondary rounded-xl text-sm text-gray-600 font-medium"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={16} /> Filtros
          </button>

          {/* Desktop filters */}
          <div className="hidden sm:flex items-center gap-3">
            <select
              value={categoria}
              onChange={e => setCategoria(e.target.value as Categoria | 'all')}
              className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {categorias.map(c => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <select
              value={precio}
              onChange={e => setPrecio(e.target.value)}
              className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {preciosFiltros.map(p => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <X size={14} /> Limpiar
              </button>
            )}
          </div>
        </div>

        {/* Mobile filters expanded */}
        {filtersOpen && (
          <div className="sm:hidden mt-4 space-y-3 pt-4 border-t border-gray-100">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Categoría</p>
              <div className="flex flex-wrap gap-2">
                {categorias.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setCategoria(c.id as Categoria | 'all')}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                      categoria === c.id
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-gray-600 hover:bg-primary/10'
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Precio</p>
              <div className="flex flex-wrap gap-2">
                {preciosFiltros.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPrecio(p.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                      precio === p.id
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-gray-600 hover:bg-primary/10'
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category pills - desktop */}
      <div className="hidden sm:flex gap-2 mb-8 flex-wrap">
        {categorias.map(c => (
          <button
            key={c.id}
            onClick={() => setCategoria(c.id as Categoria | 'all')}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-colors',
              categoria === c.id
                ? 'bg-primary text-white shadow-card'
                : 'bg-white text-gray-600 hover:bg-primary/10 hover:text-primary shadow-card'
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-500">
          {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''} encontrado{productosFiltrados.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
        </div>
      ) : productosFiltrados.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-primary/40" />
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">Sin resultados</h3>
          <p className="text-gray-500 text-sm mb-5">No encontramos productos con esos filtros.</p>
          <button onClick={clearFilters} className="text-primary font-semibold hover:underline text-sm">
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productosFiltrados.map(p => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      )}
    </div>
  )
}
