'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export type Rol = 'guest' | 'user' | 'premium' | 'admin'

export interface Usuario {
  nombre: string
  email: string
  telefono: string
  direccion: string
  rol: Rol
  suscripcion: {
    plan: string
    activa: boolean
    fechaRenovacion: string
    preferencias: Record<string, unknown>
  }
  codigoReferido: string
  referidosHechos: number
  creditoGanado: number
}

export interface CartItem {
  productoId: string
  nombre: string
  precio: number
  cantidad: number
  imagenUrl: string
}

export interface MockContextType {
  usuario: Usuario
  carrito: CartItem[]
  agregarAlCarrito: (item: Omit<CartItem, 'cantidad'>) => void
  quitarDelCarrito: (productoId: string) => void
  actualizarCantidad: (productoId: string, cantidad: number) => void
  cambiarRol: (rol: Rol) => void
  actualizarUsuario: (data: Partial<Usuario>) => void
  actualizarPreferencias: (prefs: Record<string, unknown>) => void
  cancelarSuscripcion: () => void
  confirmarSuscripcion: (plan: string, preferencias: Record<string, unknown>) => void
}

const defaultUsuario: Usuario = {
  nombre: 'Valeria Torres',
  email: 'valeria@email.com',
  telefono: '+52 55 1234 5678',
  direccion: 'Av. Insurgentes Sur 1234, Col. Del Valle, CDMX',
  rol: 'premium',
  suscripcion: {
    plan: 'mensual',
    activa: true,
    fechaRenovacion: '2025-04-15',
    preferencias: {
      yoga: true,
      aromaterapia: true,
      skincare: false,
      suplementos: true,
    },
  },
  codigoReferido: 'VALE2024',
  referidosHechos: 3,
  creditoGanado: 450,
}

const MockContext = createContext<MockContextType | undefined>(undefined)

export function MockProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario>(defaultUsuario)
  const [carrito, setCarrito] = useState<CartItem[]>([])

  const agregarAlCarrito = useCallback((item: Omit<CartItem, 'cantidad'>) => {
    setCarrito(prev => {
      const existente = prev.find(i => i.productoId === item.productoId)
      if (existente) {
        return prev.map(i =>
          i.productoId === item.productoId
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        )
      }
      return [...prev, { ...item, cantidad: 1 }]
    })
  }, [])

  const quitarDelCarrito = useCallback((productoId: string) => {
    setCarrito(prev => prev.filter(i => i.productoId !== productoId))
  }, [])

  const actualizarCantidad = useCallback((productoId: string, cantidad: number) => {
    if (cantidad <= 0) {
      setCarrito(prev => prev.filter(i => i.productoId !== productoId))
      return
    }
    setCarrito(prev =>
      prev.map(i => i.productoId === productoId ? { ...i, cantidad } : i)
    )
  }, [])

  const cambiarRol = useCallback((rol: Rol) => {
    setUsuario(prev => ({
      ...prev,
      rol,
      suscripcion: {
        ...prev.suscripcion,
        activa: rol === 'premium' || rol === 'admin',
        plan: rol === 'premium' || rol === 'admin' ? (prev.suscripcion.plan || 'mensual') : '',
      }
    }))
  }, [])

  const actualizarUsuario = useCallback((data: Partial<Usuario>) => {
    setUsuario(prev => ({ ...prev, ...data }))
  }, [])

  const actualizarPreferencias = useCallback((prefs: Record<string, unknown>) => {
    setUsuario(prev => ({
      ...prev,
      suscripcion: {
        ...prev.suscripcion,
        preferencias: { ...prev.suscripcion.preferencias, ...prefs },
      }
    }))
  }, [])

  const cancelarSuscripcion = useCallback(() => {
    setUsuario(prev => ({
      ...prev,
      suscripcion: {
        ...prev.suscripcion,
        activa: false,
      }
    }))
  }, [])

  const confirmarSuscripcion = useCallback((plan: string, preferencias: Record<string, unknown>) => {
    setUsuario(prev => ({
      ...prev,
      rol: 'premium',
      suscripcion: {
        plan,
        activa: true,
        fechaRenovacion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        preferencias,
      }
    }))
  }, [])

  return (
    <MockContext.Provider value={{
      usuario,
      carrito,
      agregarAlCarrito,
      quitarDelCarrito,
      actualizarCantidad,
      cambiarRol,
      actualizarUsuario,
      actualizarPreferencias,
      cancelarSuscripcion,
      confirmarSuscripcion,
    }}>
      {children}
    </MockContext.Provider>
  )
}

export function useMock() {
  const ctx = useContext(MockContext)
  if (!ctx) throw new Error('useMock must be used within MockProvider')
  return ctx
}
