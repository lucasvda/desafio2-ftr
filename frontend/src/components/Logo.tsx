import { DollarSign } from 'lucide-react'
import clsx from 'clsx'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Logo({ size = 'md', className }: LogoProps) {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <div
        className={clsx('bg-primary-700 rounded-full flex items-center justify-center text-white', {
          'w-7 h-7': size === 'sm',
          'w-9 h-9': size === 'md',
          'w-11 h-11': size === 'lg',
        })}
      >
        <DollarSign size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />
      </div>
      <span
        className={clsx('font-bold text-gray-900 tracking-tight', {
          'text-lg': size === 'sm',
          'text-xl': size === 'md',
          'text-2xl': size === 'lg',
        })}
      >
        FINANCY
      </span>
    </div>
  )
}
