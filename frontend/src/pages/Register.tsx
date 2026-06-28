import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@apollo/client/react'
import { User, Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/components/Toast'
import { REGISTER_MUTATION } from '@/graphql/auth'
import { registerSchema, type RegisterFormData } from '@/schemas/auth.schema'

export function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()

  const { register: registerField, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const [registerMutation, { loading }] = useMutation(REGISTER_MUTATION)

  async function onSubmit(data: RegisterFormData) {
    try {
      const result = await registerMutation({ variables: { input: data } })
      const { token, user } = result.data.register
      login(token, user)
      showToast('Conta criada com sucesso!', 'success')
      navigate('/')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar conta'
      showToast(message, 'error')
    }
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Criar conta</h1>
        <p className="text-sm text-gray-500 mt-1">Comece a controlar suas finanças ainda hoje</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Nome completo"
          placeholder="Seu nome completo"
          icon={<User size={18} />}
          error={errors.name?.message}
          {...registerField('name')}
        />

        <Input
          label="E-mail"
          type="email"
          placeholder="mail@exemplo.com"
          icon={<Mail size={18} />}
          error={errors.email?.message}
          {...registerField('email')}
        />

        <div>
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
            {...registerField('password')}
          />
          {!errors.password && (
            <p className="mt-1 text-xs text-gray-400">A senha deve ter no mínimo 8 caracteres</p>
          )}
        </div>

        <Button type="submit" fullWidth size="lg" isLoading={loading}>
          Cadastrar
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

        <p className="text-center text-sm text-gray-600 mt-5">Já tem uma conta?</p>
        <Link to="/login">
          <Button variant="outline" fullWidth className="mt-3">
            <LogIn size={16} className="mr-2" />
            Fazer login
          </Button>
        </Link>
      </div>
    </div>
  )
}
