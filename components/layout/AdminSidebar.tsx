'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  Users,
  CreditCard,
  BarChart3,
  ArrowLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const adminLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/productos', label: 'Productos', icon: Package },
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/suscripciones', label: 'Suscripciones', icon: CreditCard },
  { href: '/admin/reportes', label: 'Reportes', icon: BarChart3 },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 bg-primary-dark min-h-screen flex flex-col py-6">
      <div className="px-5 mb-8">
        <Link href="/" className="text-xl font-bold text-white">Kiori</Link>
        <p className="text-white/50 text-xs mt-1">Panel de administración</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {adminLinks.map(link => {
          const Icon = link.icon
          const isActive = link.exact
            ? pathname === link.href
            : pathname.startsWith(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={18} />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 mt-6">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={16} />
          Volver al sitio
        </Link>
      </div>
    </aside>
  )
}
