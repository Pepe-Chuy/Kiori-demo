'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Edit2, X, Check, Package } from 'lucide-react'
import { productos as initialProductos, Producto } from '@/lib/mock-data'
import { formatPrice, cn } from '@/lib/utils'
import { toast } from 'sonner'
import StockBadge from '@/components/ui/StockBadge'

export default function AdminProductosPage() {
  const [prods, setProds] = useState(initialProductos)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editStock, setEditStock] = useState<number>(0)
  const [modalProduct, setModalProduct] = useState<Producto | null>(null)

  const openEdit = (p: Producto) => {
    setEditingId(p.id)
    setEditStock(p.stock)
    setModalProduct(p)
  }

  const saveStock = () => {
    setProds(prev => prev.map(p => p.id === editingId ? { ...p, stock: editStock } : p))
    toast.success('Stock actualizado')
    setEditingId(null)
    setModalProduct(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Productos</h1>
          <p className="text-gray-500 text-sm mt-1">{prods.length} productos en catálogo</p>
        </div>
        <button className="bg-primary hover:bg-primary-light text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2">
          <Package size={16} /> Nuevo producto
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="bg-secondary/50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Producto</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Categoría</th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Precio</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Stock</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Estado</th>
                <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {prods.map(p => (
                <tr key={p.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-secondary shrink-0">
                        <Image src={p.imagenUrl} alt={p.nombre} fill className="object-cover" sizes="40px" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800 line-clamp-1">{p.nombre}</p>
                        <p className="text-xs text-gray-400">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-medium text-gray-600 bg-secondary px-2.5 py-1 rounded-full capitalize">{p.categoria}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-sm font-bold text-gray-800">{formatPrice(p.precio)}</span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className={cn(
                      'text-sm font-semibold',
                      p.stock === 0 ? 'text-red-500' : p.stock <= 5 ? 'text-amber-500' : 'text-gray-800'
                    )}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <StockBadge stock={p.stock} />
                    {p.stock > 5 && <span className="text-xs text-green-600 font-medium">Disponible</span>}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => openEdit(p)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-light bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Edit2 size={12} /> Editar stock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit stock modal */}
      {modalProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-medium">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Editar stock</h3>
              <button onClick={() => setModalProduct(null)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={16} className="text-gray-500" />
              </button>
            </div>
            <div className="flex items-center gap-3 mb-6 bg-secondary rounded-xl p-4">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                <Image src={modalProduct.imagenUrl} alt={modalProduct.nombre} fill className="object-cover" sizes="48px" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 line-clamp-2">{modalProduct.nombre}</p>
                <p className="text-xs text-gray-500 capitalize">{modalProduct.categoria}</p>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Stock actual</label>
              <input
                type="number"
                min={0}
                max={999}
                value={editStock}
                onChange={e => setEditStock(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-secondary text-gray-800 font-semibold text-center text-lg"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setModalProduct(null)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl text-sm"
              >
                Cancelar
              </button>
              <button
                onClick={saveStock}
                className="flex-1 bg-primary hover:bg-primary-light text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <Check size={14} /> Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
