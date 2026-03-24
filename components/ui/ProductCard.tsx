'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { useMock } from '@/lib/mock-context'
import { formatPrice } from '@/lib/utils'
import StockBadge from './StockBadge'
import type { Producto } from '@/lib/mock-data'

interface ProductCardProps {
  producto: Producto
}

export default function ProductCard({ producto }: ProductCardProps) {
  const { agregarAlCarrito, usuario } = useMock()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (producto.stock === 0) return
    if (usuario.rol === 'guest') {
      toast.error('Inicia sesión para agregar al carrito')
      return
    }
    agregarAlCarrito({
      productoId: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagenUrl: producto.imagenUrl,
    })
    toast.success(`${producto.nombre} agregado al carrito`)
  }

  return (
    <Link href={`/tienda/${producto.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square bg-secondary overflow-hidden">
          <Image
            src={producto.imagenUrl}
            alt={producto.nombre}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {/* Stock badge */}
          <div className="absolute top-3 left-3">
            <StockBadge stock={producto.stock} />
          </div>
          {/* Category */}
          <div className="absolute top-3 right-3">
            <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-medium px-2.5 py-1 rounded-full capitalize">
              {producto.categoria}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2 group-hover:text-primary transition-colors">
            {producto.nombre}
          </h3>
          <p className="text-lg font-bold text-primary mt-2">{formatPrice(producto.precio)}</p>

          <button
            onClick={handleAddToCart}
            disabled={producto.stock === 0}
            className="mt-3 w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-light disabled:bg-gray-200 disabled:cursor-not-allowed text-white disabled:text-gray-400 text-sm font-medium py-2.5 rounded-xl transition-colors"
          >
            <ShoppingCart size={16} />
            {producto.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </Link>
  )
}
