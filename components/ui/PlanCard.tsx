'use client'

import Link from 'next/link'
import { Check, Crown } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import type { Plan } from '@/lib/mock-data'

interface PlanCardProps {
  plan: Plan
  isPopular?: boolean
  onSelect?: () => void
  selected?: boolean
}

export default function PlanCard({ plan, isPopular, onSelect, selected }: PlanCardProps) {
  return (
    <div
      className={cn(
        'relative bg-white rounded-3xl p-8 border-2 transition-all duration-300',
        isPopular
          ? 'border-accent shadow-medium scale-105'
          : 'border-gray-100 shadow-card hover:shadow-medium hover:-translate-y-1',
        selected && 'border-primary ring-2 ring-primary/20'
      )}
    >
      {/* Popular badge */}
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
            <Crown size={12} /> Más popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{plan.nombre}</h3>
        <p className="text-sm text-gray-500">{plan.descripcion}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-extrabold text-primary">{formatPrice(plan.precio)}</span>
        <span className="text-gray-500 text-sm ml-1">/ {plan.periodo}</span>
      </div>

      <ul className="space-y-3 mb-8">
        {plan.caracteristicas.map((feat, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
            <Check size={16} className="text-primary mt-0.5 shrink-0" />
            {feat}
          </li>
        ))}
      </ul>

      {onSelect ? (
        <button
          onClick={onSelect}
          className={cn(
            'w-full py-3 rounded-xl text-sm font-semibold transition-colors',
            isPopular
              ? 'bg-accent hover:bg-accent-light text-white'
              : 'bg-primary hover:bg-primary-light text-white'
          )}
        >
          Suscribirme
        </button>
      ) : (
        <Link
          href={`/suscripciones/formulario?plan=${plan.id}`}
          className={cn(
            'block w-full text-center py-3 rounded-xl text-sm font-semibold transition-colors',
            isPopular
              ? 'bg-accent hover:bg-accent-light text-white'
              : 'bg-primary hover:bg-primary-light text-white'
          )}
        >
          Suscribirme
        </Link>
      )}
    </div>
  )
}
