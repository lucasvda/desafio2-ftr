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
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Logo size="sm" />
              <nav className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      clsx(
                        'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                        isActive
                          ? 'text-primary-700 bg-primary-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
                      )
                    }
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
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
      <nav className="md:hidden bg-white border-b border-gray-200 px-4 py-2 flex gap-1 overflow-x-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors',
                isActive
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-gray-600 hover:text-gray-900',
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
