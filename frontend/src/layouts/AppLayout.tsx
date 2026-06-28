import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/Logo'
import { Avatar } from '@/components/Avatar'
import { useAuth } from '@/contexts/AuthContext'
import clsx from 'clsx'

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Transações', path: '/transactions' },
  { label: 'Categorias', path: '/categories' },
]

export function AppLayout() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header — Figma: logo left, nav center, avatar right */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Logo size="sm" />

            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    clsx(
                      'text-sm transition-colors',
                      isActive
                        ? 'text-gray-900 font-semibold'
                        : 'text-gray-500 hover:text-gray-900 font-medium',
                    )
                  }
                  end={item.path === '/'}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              onClick={() => navigate('/profile')}
              className="cursor-pointer"
            >
              <Avatar name={user?.name || 'U'} size="sm" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav */}
      <nav className="md:hidden bg-white border-b border-gray-200 px-4 py-2 flex gap-4 overflow-x-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'text-sm whitespace-nowrap transition-colors py-1',
                isActive
                  ? 'text-gray-900 font-semibold'
                  : 'text-gray-500 hover:text-gray-900 font-medium',
              )
            }
            end={item.path === '/'}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
