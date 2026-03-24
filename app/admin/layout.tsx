'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useMock } from '@/lib/mock-context'
import AdminSidebar from '@/components/layout/AdminSidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { usuario } = useMock()
  const router = useRouter()

  useEffect(() => {
    if (usuario.rol !== 'admin') {
      router.push('/')
    }
  }, [usuario.rol, router])

  if (usuario.rol !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-secondary -mt-16 pt-16">
      <AdminSidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  )
}
