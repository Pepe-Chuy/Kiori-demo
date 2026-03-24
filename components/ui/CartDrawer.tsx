'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { useMock } from '@/lib/mock-context'
import { formatPrice } from '@/lib/utils'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { carrito, quitarDelCarrito, actualizarCantidad } = useMock()
  const [showSuccess, setShowSuccess] = useState(false)

  const subtotal = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0)

  const handleCheckout = () => {
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      onClose()
      toast.success('¡Pedido realizado! (demo)')
    }, 2500)
  }

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-medium flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-primary" />
            <h2 className="font-bold text-gray-800">Mi carrito</h2>
            {carrito.length > 0 && (
              <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {carrito.reduce((a, i) => a + i.cantidad, 0)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Success overlay */}
        {showSuccess && (
          <div className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center gap-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 size={48} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">¡Pedido confirmado!</h3>
            <p className="text-gray-500 text-sm text-center px-8">
              Este es un demo. En la versión real recibirías un correo de confirmación.
            </p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {carrito.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                <ShoppingBag size={28} className="text-primary/40" />
              </div>
              <p className="text-gray-500 text-sm">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {carrito.map(item => (
                <div key={item.productoId} className="flex gap-4 items-start bg-secondary rounded-2xl p-3">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={item.imagenUrl}
                      alt={item.nombre}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2">{item.nombre}</p>
                    <p className="text-primary font-bold text-sm mt-1">{formatPrice(item.precio)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => actualizarCantidad(item.productoId, item.cantidad - 1)}
                        className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-primary transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium w-5 text-center">{item.cantidad}</span>
                      <button
                        onClick={() => actualizarCantidad(item.productoId, item.cantidad + 1)}
                        className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-primary transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => quitarDelCarrito(item.productoId)}
                    className="p-1 hover:bg-red-50 rounded-full transition-colors shrink-0"
                  >
                    <X size={14} className="text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {carrito.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Subtotal</span>
              <span className="font-bold text-gray-800">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Envío</span>
              <span className="text-sm text-primary font-medium">Gratis</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="font-bold text-gray-800">Total</span>
              <span className="font-extrabold text-primary text-lg">{formatPrice(subtotal)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Pagar ahora
            </button>
            <p className="text-xs text-gray-400 text-center">Demo — no se realizará ningún cobro</p>
          </div>
        )}
      </div>
    </>
  )
}
