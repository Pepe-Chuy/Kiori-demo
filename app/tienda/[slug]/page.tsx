'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ShoppingCart, Minus, Plus, ArrowLeft, Check, Truck, Shield, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { productos } from '@/lib/mock-data'
import { useMock } from '@/lib/mock-context'
import { formatPrice, cn } from '@/lib/utils'
import StockBadge from '@/components/ui/StockBadge'
import ProductCard from '@/components/ui/ProductCard'

interface Props {
  params: { slug: string }
}

export default function ProductoDetallePage({ params }: Props) {
  const producto = productos.find(p => p.slug === params.slug)
  if (!producto) notFound()

  const { agregarAlCarrito, usuario } = useMock()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  const isPremium = usuario.rol === 'premium' || usuario.rol === 'admin'
  const isGuest = usuario.rol === 'guest'

  const relacionados = productos
    .filter(p => p.categoria === producto.categoria && p.id !== producto.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    if (isGuest) {
      toast.error('Inicia sesión para agregar al carrito')
      return
    }
    for (let i = 0; i < cantidad; i++) {
      agregarAlCarrito({
        productoId: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagenUrl: producto.imagenUrl,
      })
    }
    setAgregado(true)
    toast.success(`${producto.nombre} agregado al carrito`)
    setTimeout(() => setAgregado(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
        <span>/</span>
        <Link href="/tienda" className="hover:text-primary transition-colors">Tienda</Link>
        <span>/</span>
        <span className="text-gray-800 capitalize">{producto.categoria}</span>
        <span>/</span>
        <span className="text-primary font-medium truncate max-w-xs">{producto.nombre}</span>
      </div>

      <Link href="/tienda" className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:text-primary-light mb-8 transition-colors">
        <ArrowLeft size={16} /> Volver a la tienda
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary shadow-card">
          <Image
            src={producto.imagenUrl}
            alt={producto.nombre}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute top-4 left-4">
            <StockBadge stock={producto.stock} />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="text-accent text-sm font-semibold capitalize mb-2">{producto.categoria}</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">{producto.nombre}</h1>

          <div className="flex items-end gap-3 mb-6">
            <span className="text-3xl font-extrabold text-primary">{formatPrice(producto.precio)}</span>
            {isPremium && (
              <span className="text-sm text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                15% descuento premium
              </span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{producto.descripcion}</p>

          {/* Beneficios */}
          {producto.beneficios && (
            <div className="bg-secondary rounded-2xl p-5 mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">Beneficios:</p>
              <ul className="grid grid-cols-2 gap-2">
                {producto.beneficios.map((b, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check size={14} className="text-primary shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity selector */}
          {producto.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-700">Cantidad:</span>
              <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-3 py-2">
                <button
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  className="w-7 h-7 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-semibold w-6 text-center">{cantidad}</span>
                <button
                  onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}
                  className="w-7 h-7 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-xs text-gray-400">{producto.stock} en stock</span>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={producto.stock === 0}
            className={cn(
              'flex items-center justify-center gap-2 py-4 px-8 rounded-xl text-sm font-semibold transition-all',
              producto.stock === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : agregado
                  ? 'bg-green-500 text-white'
                  : 'bg-primary hover:bg-primary-light text-white hover:scale-[1.02]'
            )}
          >
            {agregado ? (
              <><Check size={18} /> ¡Agregado!</>
            ) : (
              <><ShoppingCart size={18} /> {producto.stock === 0 ? 'Agotado' : `Agregar al carrito — ${formatPrice(producto.precio * cantidad)}`}</>
            )}
          </button>

          {/* Shipping info */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              {
                icon: Truck,
                title: isGuest ? 'Envío a calcular' : isPremium ? 'Envío express gratis' : 'Envío gratis',
                desc: isGuest ? 'Inicia sesión para ver' : isPremium ? 'Llegada en 2-3 días' : 'Llegada en 5-7 días',
              },
              { icon: Shield, title: 'Garantía', desc: '30 días' },
              { icon: RefreshCw, title: 'Devoluciones', desc: 'Sin costo' },
            ].map((info, i) => (
              <div key={i} className="bg-white rounded-xl p-3 text-center border border-gray-100">
                <info.icon size={18} className="text-primary mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-gray-700">{info.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {relacionados.length > 0 && (
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Productos relacionados</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relacionados.map(p => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
