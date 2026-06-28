import { Outlet } from 'react-router-dom'
import { Logo } from '@/components/Logo'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <Logo size="lg" className="mb-8" />
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 shadow-sm px-8 py-10">
        <Outlet />
      </div>
    </div>
  )
}
