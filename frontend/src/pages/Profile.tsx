import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation } from '@apollo/client/react'
import { User, Mail, LogOut } from 'lucide-react'
import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Avatar } from '@/components/Avatar'
import { useAuth } from '@/contexts/AuthContext'
import { useToast } from '@/components/Toast'
import { UPDATE_USER_MUTATION } from '@/graphql/auth'

interface ProfileFormData {
  name: string
}

export function Profile() {
  const navigate = useNavigate()
  const { user, updateUser, logout } = useAuth()
  const { showToast } = useToast()

  const { register, handleSubmit, reset } = useForm<ProfileFormData>()

  const [updateUserMutation, { loading }] = useMutation(UPDATE_USER_MUTATION)

  useEffect(() => {
    if (user) {
      reset({ name: user.name })
    }
  }, [user, reset])

  async function onSubmit(data: ProfileFormData) {
    try {
      const result = await updateUserMutation({ variables: { input: { name: data.name } } })
      updateUser(result.data.updateUser)
      showToast('Perfil atualizado com sucesso!', 'success')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar perfil'
      showToast(message, 'error')
    }
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  if (!user) return null

  return (
    <div className="flex justify-center pt-12">
      <Card className="w-full max-w-md">
        {/* Avatar + info centered */}
        <div className="flex flex-col items-center mb-8">
          <div className="ring-2 ring-gray-200 ring-offset-2 rounded-full mb-4">
            <Avatar name={user.name} size="lg" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Nome completo"
            icon={<User size={18} />}
            {...register('name')}
          />

          <div>
            <Input
              label="E-mail"
              icon={<Mail size={18} />}
              value={user.email}
              disabled
            />
            <p className="mt-1 text-xs text-gray-400">O e-mail não pode ser alterado</p>
          </div>

          <Button type="submit" fullWidth size="lg" isLoading={loading}>
            Salvar alterações
          </Button>
        </form>

        <div className="mt-4">
          <Button variant="outline" fullWidth onClick={handleLogout}>
            <LogOut size={16} className="mr-2 text-danger-500" />
            Sair da conta
          </Button>
        </div>
      </Card>
    </div>
  )
}
