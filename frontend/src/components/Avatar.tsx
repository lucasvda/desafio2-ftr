import clsx from 'clsx'
import { getInitials } from '@/utils/format'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <div
      className={clsx(
        'rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-semibold',
        {
          'w-8 h-8 text-xs': size === 'sm',
          'w-10 h-10 text-sm': size === 'md',
          'w-16 h-16 text-lg': size === 'lg',
        },
        className,
      )}
    >
      {getInitials(name)}
    </div>
  )
}
