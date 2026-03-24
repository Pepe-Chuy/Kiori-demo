'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ShoppingCart,
  User,
  Crown,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Settings,
  LayoutDashboard,
} from 'lucide-react'
import { useMock } from '@/lib/mock-context'
import { cn } from '@/lib/utils'
import CartDrawer from '@/components/ui/CartDrawer'

const navLinks = [
  { href: '/tienda', label: 'Tienda' },
  { href: '/suscripciones', label: 'Suscripciones' },
  { href: '/clases', label: 'Clases' },
]

export default function Navbar() {
  const { usuario, carrito } = useMock()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0)
  const isGuest = usuario.rol === 'guest'
  const isAdmin = usuario.rol === 'admin'
  const isPremium = usuario.rol === 'premium'

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-secondary/95 backdrop-blur-md border-b border-primary/10 shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-primary tracking-tight hover:text-primary-light transition-colors">
              Kiori
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary',
                    pathname.startsWith(link.href)
                      ? 'text-primary border-b-2 border-primary pb-0.5'
                      : 'text-gray-600'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-primary transition-colors"
                aria-label="Carrito"
              >
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* User area */}
              {isGuest ? (
                <Link
                  href="/suscripciones"
                  className="hidden md:flex items-center gap-2 bg-primary text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-primary-light transition-colors"
                >
                  Iniciar sesión
                </Link>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-full hover:bg-primary/10 transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {usuario.nombre.charAt(0)}
                    </div>
                    {isPremium && <Crown size={14} className="text-accent" />}
                    <ChevronDown size={14} className="text-gray-500 hidden md:block" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-medium border border-gray-100 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-50">
                        <p className="text-sm font-semibold text-gray-800">{usuario.nombre}</p>
                        <p className="text-xs text-gray-500 truncate">{usuario.email}</p>
                        {isPremium && (
                          <span className="inline-flex items-center gap-1 text-xs text-accent font-medium mt-1">
                            <Crown size={10} /> Premium
                          </span>
                        )}
                      </div>
                      <Link
                        href="/perfil"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-secondary transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Settings size={15} className="text-primary" /> Mi perfil
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-secondary transition-colors"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <LayoutDashboard size={15} className="text-primary" /> Admin
                        </Link>
                      )}
                      <Link
                        href="/perfil/referidos"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-secondary transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User size={15} className="text-primary" /> Mis referidos
                      </Link>
                      <hr className="my-1 border-gray-100" />
                      <button
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <LogOut size={15} /> Cerrar sesión
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 text-gray-600 hover:text-primary transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-secondary border-t border-primary/10 px-4 py-4 space-y-2">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block py-2.5 px-4 rounded-xl text-sm font-medium transition-colors',
                  pathname.startsWith(link.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 hover:bg-primary/5 hover:text-primary'
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isGuest && (
              <Link
                href="/suscripciones"
                className="block w-full text-center py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-light transition-colors mt-3"
                onClick={() => setMobileOpen(false)}
              >
                Iniciar sesión
              </Link>
            )}
            {!isGuest && (
              <>
                <Link
                  href="/perfil"
                  className="block py-2.5 px-4 rounded-xl text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Mi perfil
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="block py-2.5 px-4 rounded-xl text-sm text-gray-600 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Overlay for dropdown */}
      {dropdownOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </>
  )
}
