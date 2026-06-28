import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 text-center">
      <Logo size="lg" className="mb-8" />
      <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
      <p className="text-xl text-gray-600 mb-2">Página não encontrada</p>
      <p className="text-sm text-gray-400 mb-8 max-w-sm">
        A página que você está procurando não existe ou foi movida.
      </p>
      <Link to="/">
        <Button>
          <Home size={16} className="mr-2" />
          Voltar ao início
        </Button>
      </Link>
    </div>
  )
}
