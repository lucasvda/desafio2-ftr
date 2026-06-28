import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@apollo/client/react'
import { Mail, Lock, Eye, EyeOff, UserPlus } from 'lucide-react'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/components/Toast'
import { LOGIN_MUTATION } from '@/graphql/auth'
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema'

export function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const [loginMutation, { loading }] = useMutation(LOGIN_MUTATION)

  async function onSubmit(data: LoginFormData) {
    try {
      const result = await loginMutation({ variables: { input: data } })
      const { token, user } = result.data.login
      login(token, user)
      showToast('Login realizado com sucesso!', 'success')
      navigate('/')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer login'
      showToast(message, 'error')
    }
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Fazer login</h1>
        <p className="text-sm text-gray-500 mt-1">Entre na sua conta para continuar</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="E-mail"
          type="email"
          placeholder="mail@exemplo.com"
          icon={<Mail size={18} />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Senha"
          type={showPassword ? 'text' : 'password'}
          placeholder="Digite sua senha"
          icon={<Lock size={18} />}
          rightIcon={
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="cursor-pointer">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          error={errors.password?.message}
          {...register('password')}
        />

        {/* Figma: Lembrar-me checkbox + Recuperar senha link */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" className="rounded border-gray-300 text-primary-700 focus:ring-primary-500 w-4 h-4" />
            Lembrar-me
          </label>
          <span className="text-sm text-primary-700 font-medium cursor-pointer hover:text-primary-800">
            Recuperar senha
          </span>
        </div>

        <Button type="submit" fullWidth size="lg" isLoading={loading}>
          Entrar
        </Button>
      </form>

      <div className="mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-4 text-gray-500">ou</span>
          </div>
        </div>

        <p className="text-center text-sm text-gray-600 mt-5">
          Ainda não tem uma conta?
        </p>
        <Link to="/register">
          <Button variant="outline" fullWidth className="mt-3">
            <UserPlus size={16} className="mr-2" />
            Criar conta
          </Button>
        </Link>
      </div>
    </div>
  )
}
