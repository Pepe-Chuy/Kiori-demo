'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Package, Star, ArrowRight, Leaf, Heart, Zap, Play, Quote } from 'lucide-react'
import { useMock } from '@/lib/mock-context'
import { productos, planes, testimonials } from '@/lib/mock-data'
import ProductCard from '@/components/ui/ProductCard'
import PlanCard from '@/components/ui/PlanCard'

const steps = [
  {
    icon: Heart,
    title: 'Elige tu plan',
    description: 'Selecciona el plan que mejor se adapte a ti y personaliza tus preferencias de bienestar.',
    color: 'bg-accent/10 text-accent',
  },
  {
    icon: Leaf,
    title: 'Curación experta',
    description: 'Nuestro equipo selecciona cuidadosamente los mejores productos para tu perfil de bienestar.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Package,
    title: 'Recíbela en casa',
    description: 'Tu caja llega directo a tu puerta cada mes, cuidadosamente empacada con amor.',
    color: 'bg-amber-100 text-amber-600',
  },
]

const destacados = productos.filter(p => p.destacado).slice(0, 4)

export default function HomePage() {
  const { usuario } = useMock()
  const isPremium = usuario.rol === 'premium' || usuario.rol === 'admin'

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-light min-h-[85vh] flex items-center overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Zap size={14} /> Nueva colección de primavera disponible
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Bienestar que se entrega{' '}
              <span className="text-accent-light">en tu puerta</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-md">
              Suscríbete y recibe cada mes una caja curada con los mejores productos de bienestar, skincare, aromaterapia y yoga.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/suscripciones"
                className="flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-semibold px-7 py-4 rounded-full transition-all hover:scale-105 shadow-medium"
              >
                Comenzar ahora <ArrowRight size={18} />
              </Link>
              <Link
                href="/tienda"
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-7 py-4 rounded-full transition-colors border border-white/30"
              >
                Ver tienda
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10">
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white">1,248</p>
                <p className="text-white/60 text-xs">Suscriptoras</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white">4.9</p>
                <p className="text-white/60 text-xs">Rating promedio</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-white">+50</p>
                <p className="text-white/60 text-xs">Productos curados</p>
              </div>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-white/10 rounded-3xl" />
              <Image
                src="https://picsum.photos/seed/hero/500/500"
                alt="Caja Kiori"
                fill
                className="object-cover rounded-3xl opacity-90"
                priority
                sizes="500px"
              />
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-medium">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Package size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Próxima entrega</p>
                    <p className="text-sm font-bold text-gray-800">15 de abril</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Simple y fácil</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Cómo funciona</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              En tres pasos sencillos comenzarás a recibir tu caja de bienestar personalizada.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center group">
                <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                  <step.icon size={28} />
                </div>
                <div className="w-8 h-0.5 bg-primary/20 mx-auto mb-5" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Suscripciones</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Elige tu plan</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              Todos los planes incluyen envío gratis y acceso a nuestra comunidad de bienestar.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 items-start pt-6">
            {planes.map(plan => (
              <PlanCard key={plan.id} plan={plan} isPopular={plan.isPopular} />
            ))}
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Tienda</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Productos destacados</h2>
            </div>
            <Link
              href="/tienda"
              className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-primary-light transition-colors"
            >
              Ver todos <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destacados.map(p => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light transition-colors"
            >
              Ver todos los productos <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Próxima clase - solo premium */}
      {isPremium && (
        <section className="py-16 bg-primary/5 border-y border-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2 bg-primary-dark rounded-3xl overflow-hidden relative aspect-video">
                <Image
                  src="https://picsum.photos/seed/clase/600/338"
                  alt="Clase de yoga"
                  fill
                  className="object-cover opacity-80"
                  sizes="600px"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link
                    href="/clases"
                    className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-medium"
                  >
                    <Play size={24} className="text-primary fill-primary ml-1" />
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  <Zap size={13} /> Próxima clase en vivo
                </span>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Yoga Restaurativo con Andrea</h2>
                <p className="text-gray-500 mb-4">Sábado 20 de abril · 9:00 AM CDT</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Una sesión relajante de yoga restaurativo diseñada para liberar tensiones y reconectar con tu cuerpo. Perfecta para todos los niveles.
                </p>
                <Link
                  href="/clases"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Ver clases <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimoniales */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Testimonios</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Lo que dicen nuestras suscriptoras</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-card">
                <Quote size={28} className="text-primary/20 mb-4" />
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{t.texto}</p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-secondary">
                    <Image
                      src={t.avatarUrl}
                      alt={t.nombre}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{t.nombre}</p>
                    <p className="text-xs text-gray-500">{t.ciudad} · Plan {t.plan}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-accent">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            ¿Lista para comenzar tu viaje de bienestar?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Únete a más de 1,200 mujeres que ya cuidan su bienestar con Kiori.
          </p>
          <Link
            href="/suscripciones"
            className="inline-flex items-center gap-2 bg-white text-accent font-bold px-8 py-4 rounded-full hover:bg-secondary transition-colors shadow-medium"
          >
            Ver planes <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
