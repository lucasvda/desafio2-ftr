import {
  Utensils, Car, Heart, ShoppingCart, Home, Briefcase, Gift,
  Gamepad2, Film, Music, Star, Building, Wallet, PiggyBank,
  Book, Monitor, Smartphone, Zap, Tag,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  utensils: Utensils,
  car: Car,
  heart: Heart,
  'shopping-cart': ShoppingCart,
  home: Home,
  briefcase: Briefcase,
  gift: Gift,
  'gamepad-2': Gamepad2,
  film: Film,
  music: Music,
  star: Star,
  building: Building,
  wallet: Wallet,
  'piggy-bank': PiggyBank,
  book: Book,
  monitor: Monitor,
  smartphone: Smartphone,
  zap: Zap,
}

interface CategoryIconProps {
  icon: string | null | undefined
  color: string
  size?: number
  className?: string
}

export function CategoryIcon({ icon, color, size = 20, className }: CategoryIconProps) {
  const IconComponent = icon ? iconMap[icon] : null
  const FinalIcon = IconComponent || Tag

  return <FinalIcon size={size} className={className} style={{ color }} />
}
