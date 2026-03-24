import Link from 'next/link'

const socialLinks = [
  { label: 'Instagram', symbol: 'IG' },
  { label: 'Facebook', symbol: 'FB' },
  { label: 'Twitter', symbol: 'TW' },
  { label: 'YouTube', symbol: 'YT' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-3">Kiori</h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Bienestar curado con amor. Cada caja es una experiencia diseñada para nutrir tu cuerpo y mente.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors text-xs font-bold"
                  aria-label={s.label}
                >
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wider mb-4">Explorar</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/tienda', label: 'Tienda' },
                { href: '/suscripciones', label: 'Suscripciones' },
                { href: '/clases', label: 'Clases' },
                { href: '/perfil/referidos', label: 'Programa de referidos' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wider mb-4">Ayuda</h4>
            <ul className="space-y-2.5">
              {[
                { href: '#', label: 'Preguntas frecuentes' },
                { href: '#', label: 'Política de envíos' },
                { href: '#', label: 'Devoluciones' },
                { href: '#', label: 'Contacto' },
                { href: '#', label: 'Aviso de privacidad' },
              ].map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">© 2025 Kiori. Todos los derechos reservados.</p>
          <p className="text-xs text-white/50">Hecho con cuidado en México 🌿</p>
        </div>
      </div>
    </footer>
  )
}
