'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Building2, Users, Mail, Lock, Phone, Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userType, setUserType] = useState<'client' | 'agency'>('client')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    company_name: '',
    instagram_handle: '',
    acceptTerms: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as any
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validações
      if (!formData.name || !formData.email || !formData.password) {
        throw new Error('Preencha todos os campos obrigatórios')
      }

      if (formData.password !== formData.confirmPassword) {
        throw new Error('As senhas não coincidem')
      }

      if (formData.password.length < 6) {
        throw new Error('Senha deve ter no mínimo 6 caracteres')
      }

      if (!formData.acceptTerms) {
        throw new Error('Você deve aceitar os termos de serviço')
      }

      if (userType === 'agency' && !formData.company_name) {
        throw new Error('Nome da empresa é obrigatório para agências')
      }

      // Aqui você vai conectar ao backend:
      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     name: formData.name,
      //     email: formData.email,
      //     password: formData.password,
      //     phone: formData.phone,
      //     type: userType,
      //     company_name: userType === 'agency' ? formData.company_name : undefined,
      //     instagram_handle: userType === 'agency' ? formData.instagram_handle : undefined,
      //   })
      // })

      // Por enquanto, simular sucesso
      setError('')
      router.push('/auth/login?registered=true')
    } catch (err: any) {
      setError(err.message || 'Erro ao registrar')
    } finally {
      setLoading(false)
    }
  }

  const isAgency = userType === 'agency'


  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-3xl font-bold text-gray-900">MyTrip</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Junte-se a Nós</h1>
          <p className="text-gray-600">Comece sua jornada com a MyTrip hoje</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lado esquerdo - Info */}
          <div className="hidden lg:flex flex-col justify-center space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="text-green-700" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Para Clientes</h3>
                  <p className="text-sm text-gray-600">Viaje e explore aventuras</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">Descubra viagens incríveis de agências locais, reserve facilmente e crie memórias inesquecíveis.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Building2 className="text-green-700" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Para Agências</h3>
                  <p className="text-sm text-gray-600">Venda suas viagens online</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">Crie sua presença online, gerencie reservas e receba pagamentos de forma segura e fácil.</p>
            </div>

            <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-xl p-6 text-white">
              <p className="text-sm mb-2 opacity-90">✓ Seguro e confiável</p>
              <p className="text-sm mb-2 opacity-90">✓ Suporte 24/7</p>
              <p className="text-sm opacity-90">✓ Sem taxas ocultas</p>
            </div>
          </div>

          {/* Lado direito - Formulário */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            {/* Seletor de tipo de usuário */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-900 mb-3">Tipo de Conta</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setUserType('client')}
                  className={`p-4 rounded-lg font-medium transition duration-200 border-2 flex items-center justify-center gap-2 ${
                    userType === 'client'
                      ? 'bg-green-500 text-white border-green-700'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-green-300'
                  }`}
                >
                  <Users size={20} />
                  <span>Cliente</span>
                </button>
                <button
                  onClick={() => setUserType('agency')}
                  className={`p-4 rounded-lg font-medium transition duration-200 border-2 flex items-center justify-center gap-2 ${
                    userType === 'agency'
                      ? 'bg-green-500 text-white border-green-700'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-green-300'
                  }`}
                >
                  <Building2 size={20} />
                  <span>Agência</span>
                </button>
              </div>
            </div>

            {/* Mensagens de erro/sucesso */}
            {error && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
                <span className="text-lg">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo *</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="João Silva"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                    required
                  />
                </div>
              </div>

              {/* Campos específicos para agências */}
              {isAgency && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome da Empresa *</label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-3.5 text-gray-400" size={20} />
                      <input
                        type="text"
                        name="company_name"
                        value={formData.company_name}
                        onChange={handleChange}
                        placeholder="AgenTravel Viagens"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Instagram (@usuário)</label>
                    <input
                      type="text"
                      name="instagram_handle"
                      value={formData.instagram_handle}
                      onChange={handleChange}
                      placeholder="@sua_agencia"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                    />
                  </div>
                </>
              )}

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(11) 99999-9999"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                  />
                </div>
              </div>

              {/* Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Senha *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Confirmar Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirmar Senha *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Termos */}
              <div className="flex gap-3 pt-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-gray-300 text-green-700 mt-0.5" 
                  required
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  Concordo com os <a href="#" className="text-green-700 font-medium hover:underline">Termos de Serviço</a> e <a href="#" className="text-green-700 font-medium hover:underline">Política de Privacidade</a>
                </label>
              </div>

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition duration-200 mt-6"
              >
                {loading ? 'Criando conta...' : 'Criar Conta Grátis'}
              </button>
            </form>

            {/* Link para login */}
            <p className="text-center text-gray-600 mt-6">
              Já tem conta? <Link href="/auth/login" className="text-green-700 font-bold hover:underline">Faça login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
