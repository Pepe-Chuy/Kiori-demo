import { cn } from '@/lib/utils'

interface StockBadgeProps {
  stock: number
  className?: string
}

export default function StockBadge({ stock, className }: StockBadgeProps) {
  if (stock > 5) return null

  if (stock === 0) {
    return (
      <span className={cn('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700', className)}>
        Agotado
      </span>
    )
  }

  return (
    <span className={cn('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700', className)}>
      Pocas unidades
    </span>
  )
}
