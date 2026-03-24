'use client'

import Link from 'next/link'
import { Check, X as XIcon } from 'lucide-react'
import { planes } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import PlanCard from '@/components/ui/PlanCard'

const comparacionFeatures = [
  { feature: 'Productos por caja', mensual: '4-6', trimestral: '5-7', anual: '6-8' },
  { feature: 'Descuento en tienda', mensual: '10%', trimestral: '15%', anual: '20%' },
  { feature: 'Clases de yoga en línea', mensual: 'Grabadas', trimestral: 'En vivo + grabadas', anual: 'Ilimitado' },
  { feature: 'Tipo de envío', mensual: 'Estándar gratis', trimestral: 'Estándar gratis', anual: 'Express gratis' },
  { feature: 'Productos exclusivos', mensual: false, trimestral: true, anual: true },
  { feature: 'Personalización avanzada', mensual: false, trimestral: true, anual: true },
  { feature: 'Consulta nutricional', mensual: false, trimestral: false, anual: 'Trimestral' },
  { feature: 'Acceso anticipado', mensual: false, trimestral: false, anual: true },
  { feature: 'Comunidad privada', mensual: false, trimestral: false, anual: true },
  { feature: 'Soporte', mensual: 'Chat', trimestral: 'Prioritario', anual: 'VIP 24/7' },
]

function FeatureValue({ value }: { value: string | boolean }) {
  if (value === false) return <XIcon size={16} className="text-gray-300 mx-auto" />
  if (value === true) return <Check size={16} className="text-primary mx-auto" />
  return <span className="text-sm text-gray-700">{value}</span>
}

export default function SuscripcionesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="text-accent text-sm font-semibold uppercase tracking-wider">Planes y precios</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">Elige tu suscripción</h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-base">
          Todos los planes incluyen envío gratis, acceso a la comunidad y garantía de 30 días. Sin compromisos.
        </p>
      </div>

      {/* Plan cards */}
      <div className="grid sm:grid-cols-3 gap-8 items-start mb-20 pt-4">
        {planes.map(plan => (
          <PlanCard key={plan.id} plan={plan} isPopular={plan.isPopular} />
        ))}
      </div>

      {/* Comparison table */}
      <div className="mb-16">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">Comparación detallada</h2>
        <div className="bg-white rounded-3xl shadow-card overflow-hidden border border-gray-100">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-500 w-1/3">Característica</th>
                {planes.map(plan => (
                  <th key={plan.id} className="px-4 py-4 text-center">
                    <div className="text-sm font-bold text-gray-900">{plan.nombre}</div>
                    <div className="text-primary font-extrabold text-base">{formatPrice(plan.precio)}</div>
                    <div className="text-gray-400 text-xs">/ {plan.periodo}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparacionFeatures.map((row, i) => (
                <tr key={i} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-secondary/30' : 'bg-white'}`}>
                  <td className="px-6 py-4 text-sm text-gray-700">{row.feature}</td>
                  <td className="px-4 py-4 text-center"><FeatureValue value={row.mensual} /></td>
                  <td className="px-4 py-4 text-center"><FeatureValue value={row.trimestral} /></td>
                  <td className="px-4 py-4 text-center"><FeatureValue value={row.anual} /></td>
                </tr>
              ))}
              <tr>
                <td className="px-6 py-5" />
                {planes.map(plan => (
                  <td key={plan.id} className="px-4 py-5 text-center">
                    <Link
                      href={`/suscripciones/formulario?plan=${plan.id}`}
                      className="inline-block bg-primary hover:bg-primary-light text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                    >
                      Elegir {plan.nombre}
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-3xl shadow-card p-8 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Preguntas frecuentes</h2>
        <div className="space-y-5">
          {[
            { q: '¿Puedo cancelar en cualquier momento?', a: 'Sí, puedes cancelar tu suscripción en cualquier momento desde tu perfil, sin penalizaciones.' },
            { q: '¿Qué incluye la personalización?', a: 'Completas un formulario de preferencias y nuestro equipo selecciona productos alineados con tus metas de bienestar.' },
            { q: '¿Cuándo se realiza el cargo?', a: 'El cargo se realiza el día en que te suscribes y se renueva automáticamente según tu plan.' },
            { q: '¿Hacen envíos fuera de México?', a: 'Por ahora solo enviamos dentro de México. Próximamente a Latinoamérica.' },
          ].map((item, i) => (
            <div key={i} className="border-b border-gray-100 pb-5">
              <p className="font-semibold text-gray-800 mb-1.5">{item.q}</p>
              <p className="text-sm text-gray-500">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
