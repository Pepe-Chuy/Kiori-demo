'use client'

import { useMock, Rol } from '@/lib/mock-context'

const roles: Rol[] = ['guest', 'user', 'premium', 'admin']
const roleLabels: Record<Rol, string> = {
  guest: 'Invitado',
  user: 'Usuario',
  premium: 'Premium',
  admin: 'Admin',
}

export default function RoleSwitcher() {
  const { usuario, cambiarRol } = useMock()

  const cycleRole = () => {
    const currentIndex = roles.indexOf(usuario.rol)
    const nextRole = roles[(currentIndex + 1) % roles.length]
    cambiarRol(nextRole)
  }

  return (
    <button
      onClick={cycleRole}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-accent hover:bg-accent-light text-white text-sm font-semibold px-5 py-3 rounded-full shadow-medium transition-all hover:scale-105 active:scale-95"
      title="Cambiar rol para demo"
    >
      <span className="opacity-80 text-xs font-normal hidden sm:inline">Demo:</span>
      <span>Rol: {roleLabels[usuario.rol]}</span>
      <span className="text-white/70 text-xs">→</span>
    </button>
  )
}
