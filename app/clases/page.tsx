'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Lock, Crown, Calendar, Clock, Users, Play, Star } from 'lucide-react'
import { useMock } from '@/lib/mock-context'

const upcomingClasses = [
  {
    id: 1,
    titulo: 'Yoga Restaurativo con Andrea',
    fecha: 'Sábado 20 de abril, 9:00 AM',
    duracion: '60 min',
    nivel: 'Todos los niveles',
    inscritos: 48,
    cupo: 60,
    instructora: 'Andrea López',
    imagen: 'https://picsum.photos/seed/clase1/400/250',
    tipo: 'En vivo',
  },
  {
    id: 2,
    titulo: 'Meditación de 30 días',
    fecha: 'Miércoles 24 de abril, 7:00 AM',
    duracion: '30 min',
    nivel: 'Principiante',
    inscritos: 72,
    cupo: 100,
    instructora: 'Sofía Medina',
    imagen: 'https://picsum.photos/seed/clase2/400/250',
    tipo: 'En vivo',
  },
  {
    id: 3,
    titulo: 'Vinyasa Flow para energizarte',
    fecha: 'Viernes 26 de abril, 6:00 AM',
    duracion: '45 min',
    nivel: 'Intermedio',
    inscritos: 35,
    cupo: 50,
    instructora: 'Karla Vargas',
    imagen: 'https://picsum.photos/seed/clase3/400/250',
    tipo: 'En vivo',
  },
]

export default function ClasesPage() {
  const { usuario } = useMock()
  const isPremium = usuario.rol === 'premium' || usuario.rol === 'admin'

  if (!isPremium) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-accent text-sm font-semibold uppercase tracking-wider">Clases en línea</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Clases de bienestar</h1>
          <p className="text-gray-500 mt-3">Yoga, meditación y más, disponible para ti en cualquier momento.</p>
        </div>

        {/* Locked state */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* Blurred preview */}
          <div className="blur-sm pointer-events-none">
            <div className="bg-white rounded-3xl shadow-card p-6 mb-6">
              <div className="aspect-video bg-gray-800 rounded-2xl mb-4" />
              <div className="h-6 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-card">
                  <div className="aspect-video bg-gray-200 rounded-xl mb-3" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>

          {/* Lock overlay */}
          <div className="absolute inset-0 bg-secondary/70 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-8">
            <div className="bg-white rounded-3xl p-10 shadow-medium max-w-md">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Lock size={32} className="text-accent" />
              </div>
              <Crown size={20} className="text-accent mx-auto mb-3" />
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Contenido exclusivo</h2>
              <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                Las clases en línea son exclusivas para suscriptores premium. Únete hoy y accede a más de 50 clases de yoga, meditación y bienestar.
              </p>
              <Link
                href="/suscripciones"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
              >
                <Crown size={16} /> Ver planes premium
              </Link>
              <p className="text-xs text-gray-400 mt-4">Cancela cuando quieras · Sin compromisos</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-accent text-sm font-semibold uppercase tracking-wider">Clases en línea</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Tus clases de bienestar</h1>
        <p className="text-gray-500 mt-2">Accede ilimitadamente a todas nuestras clases como suscriptora premium.</p>
      </div>

      {/* Featured class */}
      <div className="bg-primary-dark rounded-3xl overflow-hidden mb-10 shadow-medium">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative aspect-video md:aspect-auto">
            <div className="w-full h-full">
              <iframe
                src="https://www.youtube.com/embed/v7AYKMP6rOE"
                title="Clase de yoga Kiori"
                className="w-full h-full min-h-[280px]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <div className="p-8 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 bg-accent/20 text-accent-light text-xs font-bold px-3 py-1.5 rounded-full w-fit mb-4">
              <Play size={12} fill="currentColor" /> Clase destacada
            </span>
            <h2 className="text-2xl font-extrabold text-white mb-3">Yoga para principiantes: Flujo matutino</h2>
            <p className="text-white/70 text-sm mb-5 leading-relaxed">
              Una sesión completa para comenzar tu día con energía y claridad. Perfecta para cualquier nivel, enfocada en respiración y consciencia corporal.
            </p>
            <div className="flex flex-wrap gap-4 mb-5 text-white/70 text-sm">
              <span className="flex items-center gap-1.5"><Clock size={14} /> 45 min</span>
              <span className="flex items-center gap-1.5"><Star size={14} /> 4.9/5</span>
              <span className="flex items-center gap-1.5"><Users size={14} /> 1,240 vistas</span>
            </div>
            {/* Availability bar */}
            <div>
              <div className="flex justify-between text-xs text-white/60 mb-1.5">
                <span>Cupo disponible</span>
                <span>48 / 60 inscritos</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full">
                <div className="h-2 bg-accent rounded-full" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming classes */}
      <div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Próximas clases en vivo</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {upcomingClasses.map(clase => {
            const pct = Math.round((clase.inscritos / clase.cupo) * 100)
            return (
              <div key={clase.id} className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-medium transition-shadow">
                <div className="relative aspect-video">
                  <Image
                    src={clase.imagen}
                    alt={clase.titulo}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">{clase.tipo}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2">{clase.titulo}</h3>
                  <p className="text-xs text-gray-500 mb-1 flex items-center gap-1.5">
                    <Calendar size={12} /> {clase.fecha}
                  </p>
                  <p className="text-xs text-gray-500 mb-1 flex items-center gap-1.5">
                    <Clock size={12} /> {clase.duracion} · {clase.nivel}
                  </p>
                  <p className="text-xs text-primary font-medium mb-3">con {clase.instructora}</p>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{clase.inscritos} inscritos</span>
                      <span>{clase.cupo - clase.inscritos} lugares</span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full">
                      <div
                        className={`h-1.5 rounded-full ${pct >= 90 ? 'bg-red-400' : pct >= 70 ? 'bg-amber-400' : 'bg-primary'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <button className="mt-4 w-full bg-primary hover:bg-primary-light text-white text-xs font-semibold py-2.5 rounded-xl transition-colors">
                    Reservar lugar
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
