'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { useMock } from '@/lib/mock-context'
import { planes } from '@/lib/mock-data'
import { cn, formatPrice } from '@/lib/utils'

const metas = [
  { id: 'reducir_estres', label: 'Reducir el estrés' },
  { id: 'mejor_sueno', label: 'Mejorar el sueño' },
  { id: 'cuidado_piel', label: 'Cuidado de la piel' },
  { id: 'energia', label: 'Más energía' },
  { id: 'equilibrio', label: 'Equilibrio mental' },
  { id: 'actividad_fisica', label: 'Actividad física' },
  { id: 'nutricion', label: 'Nutrición consciente' },
  { id: 'mindfulness', label: 'Mindfulness' },
]

const estiloVida = [
  {
    id: 'actividad',
    label: '¿Cuánto ejercicio haces por semana?',
    opciones: ['Poco o nada', '1-2 veces', '3-4 veces', 'Todos los días'],
  },
  {
    id: 'dieta',
    label: '¿Cómo describirías tu alimentación?',
    opciones: ['Sin restricciones', 'Vegetariana', 'Vegana', 'Sin gluten', 'Otra'],
  },
  {
    id: 'sueno',
    label: '¿Cuántas horas duermes en promedio?',
    opciones: ['Menos de 5h', '5-6h', '7-8h', 'Más de 8h'],
  },
]

const preferenciasSliders = [
  { id: 'aromaterapia', label: 'Aromaterapia', emoji: '🌿' },
  { id: 'skincare', label: 'Skincare', emoji: '✨' },
  { id: 'yoga', label: 'Yoga & Meditación', emoji: '🧘' },
  { id: 'suplementos', label: 'Suplementos', emoji: '💊' },
  { id: 'bienestar_mental', label: 'Bienestar mental', emoji: '🧠' },
]

function FormularioContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get('plan') || 'mensual'
  const plan = planes.find(p => p.id === planId) || planes[0]

  const { confirmarSuscripcion } = useMock()

  const [paso, setPaso] = useState(1)
  const [completado, setCompletado] = useState(false)
  const [metsSeleccionadas, setMetsSeleccionadas] = useState<string[]>([])
  const [estiloRespuestas, setEstiloRespuestas] = useState<Record<string, string>>({})
  const [sliders, setSliders] = useState<Record<string, number>>({
    aromaterapia: 50,
    skincare: 50,
    yoga: 50,
    suplementos: 50,
    bienestar_mental: 50,
  })

  const totalPasos = 3

  const toggleMeta = (id: string) => {
    setMetsSeleccionadas(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    if (paso < totalPasos) setPaso(paso + 1)
    else {
      const preferencias = {
        metas: metsSeleccionadas,
        estilo: estiloRespuestas,
        intensidades: sliders,
      }
      confirmarSuscripcion(planId, preferencias)
      setCompletado(true)
      toast.success('¡Suscripción confirmada!')
      setTimeout(() => router.push('/perfil'), 2500)
    }
  }

  const canNext = paso === 1
    ? metsSeleccionadas.length >= 2
    : paso === 2
      ? Object.keys(estiloRespuestas).length === estiloVida.length
      : true

  if (completado) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} className="text-primary" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-3">¡Bienvenida a Kiori!</h2>
        <p className="text-gray-500 mb-2">Tu suscripción al plan <strong>{plan.nombre}</strong> ha sido confirmada.</p>
        <p className="text-gray-400 text-sm">Redirigiendo a tu perfil...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Plan selected */}
      <div className="bg-primary/10 rounded-2xl px-5 py-4 mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Plan seleccionado</p>
          <p className="font-bold text-primary">{plan.nombre} — {formatPrice(plan.precio)} / {plan.periodo}</p>
        </div>
        <a href="/suscripciones" className="text-xs text-primary hover:underline font-medium">Cambiar plan</a>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          {['Mis metas', 'Estilo de vida', 'Preferencias'].map((label, i) => (
            <div key={i} className={cn('flex items-center gap-2 text-sm', paso > i + 1 ? 'text-primary' : paso === i + 1 ? 'text-primary font-semibold' : 'text-gray-400')}>
              <span className={cn(
                'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold',
                paso > i + 1
                  ? 'bg-primary text-white'
                  : paso === i + 1
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-500'
              )}>
                {paso > i + 1 ? '✓' : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
          ))}
        </div>
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(paso / totalPasos) * 100}%` }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="bg-white rounded-3xl shadow-card p-6 sm:p-8 mb-6">
        {paso === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">¿Cuáles son tus metas de bienestar?</h2>
            <p className="text-gray-500 text-sm mb-6">Selecciona al menos 2 para personalizar tu caja.</p>
            <div className="grid grid-cols-2 gap-3">
              {metas.map(m => (
                <button
                  key={m.id}
                  onClick={() => toggleMeta(m.id)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-medium text-left border-2 transition-all',
                    metsSeleccionadas.includes(m.id)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 text-gray-600 hover:border-primary/40 hover:bg-primary/5'
                  )}
                >
                  {metsSeleccionadas.includes(m.id) && <span className="mr-2">✓</span>}
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {paso === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Cuéntanos sobre tu estilo de vida</h2>
            <p className="text-gray-500 text-sm mb-6">Esto nos ayuda a seleccionar los productos ideales.</p>
            <div className="space-y-6">
              {estiloVida.map(item => (
                <div key={item.id}>
                  <p className="text-sm font-semibold text-gray-800 mb-3">{item.label}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {item.opciones.map(op => (
                      <label
                        key={op}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all text-sm',
                          estiloRespuestas[item.id] === op
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-gray-200 text-gray-600 hover:border-primary/40'
                        )}
                      >
                        <input
                          type="radio"
                          name={item.id}
                          value={op}
                          checked={estiloRespuestas[item.id] === op}
                          onChange={() => setEstiloRespuestas(prev => ({ ...prev, [item.id]: op }))}
                          className="sr-only"
                        />
                        <span className={cn(
                          'w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0',
                          estiloRespuestas[item.id] === op ? 'border-primary' : 'border-gray-300'
                        )}>
                          {estiloRespuestas[item.id] === op && (
                            <span className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </span>
                        {op}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {paso === 3 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">¿Qué tanto te interesan estas categorías?</h2>
            <p className="text-gray-500 text-sm mb-6">Mueve los controles para indicar tu nivel de interés.</p>
            <div className="space-y-6">
              {preferenciasSliders.map(item => (
                <div key={item.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.emoji} {item.label}</span>
                    <span className="text-primary text-sm font-bold">{sliders[item.id]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={sliders[item.id]}
                    onChange={e => setSliders(prev => ({ ...prev, [item.id]: Number(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Poco interés</span>
                    <span>Mucho interés</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setPaso(paso - 1)}
          disabled={paso === 1}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft size={16} /> Anterior
        </button>
        <button
          onClick={handleNext}
          disabled={!canNext}
          className="flex items-center gap-2 bg-primary hover:bg-primary-light disabled:bg-gray-200 disabled:cursor-not-allowed text-white disabled:text-gray-400 font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          {paso === totalPasos ? 'Confirmar suscripción' : 'Continuar'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default function FormularioPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <FormularioContent />
    </Suspense>
  )
}
