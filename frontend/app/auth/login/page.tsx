'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })

  useEffect(() => {
    if (searchParams.get('registered')) {
      setSuccess('Conta criada com sucesso! Faça login para continuar.')
    }
  }, [searchParams])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (!formData.email || !formData.password) {
        throw new Error('Email e senha são obrigatórios')
      }

      // Aqui você vai conectar ao backend:
      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     email: formData.email,
      //     password: formData.password,
      //   })
      // })

      // Por enquanto, simular sucesso
      router.push('/trips')
    } catch (err: any) {
      setError(err.message || 'Email ou senha inválidos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-3xl font-bold text-gray-900">MyTrip</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bien-vindo de Volta!</h1>
          <p className="text-gray-600">Acesse sua conta e continue sua jornada</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lado esquerdo - Info */}
          <div className="hidden lg:flex flex-col justify-center space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🔒</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Segurança Total</h3>
                  <p className="text-sm text-gray-600 mt-1">Seus dados estão protegidos com criptografia de ponta</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Acesso Rápido</h3>
                  <p className="text-sm text-gray-600 mt-1">Sincronize em todos seus dispositivos instantaneamente</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📱</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Suporte 24/7</h3>
                  <p className="text-sm text-gray-600 mt-1">Equipe sempre pronta para ajudar quando você precisar</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-xl p-6 text-white">
              <p className="font-bold mb-3">"Melhor plataforma de viagens!"</p>
              <p className="text-sm opacity-90 mb-4">Estou amando usar a MyTrip. Super fácil e as opções de viagens são incríveis.</p>
              <p className="text-sm font-medium">- João Silva, Cliente</p>
            </div>
          </div>

          {/* Lado direito - Formulário */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            {/* Título */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Fazer Login</h2>
              <p className="text-gray-600">Entre com suas credenciais de acesso</p>
            </div>

            {/* Mensagens */}
            {error && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
                <span className="text-lg">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
                <span className="text-lg">✓</span>
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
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

              {/* Senha */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Senha *</label>
                  <a href="#" className="text-sm text-green-700 hover:underline font-medium">Esqueceu a senha?</a>
                </div>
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

              {/* Remember Me */}
              <div className="flex gap-3 pt-1">
                <input 
                  type="checkbox" 
                  id="rememberMe" 
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-gray-300 text-green-700 mt-0.5"
                />
                <label htmlFor="rememberMe" className="text-sm text-gray-600">
                  Lembrar-se de mim neste dispositivo
                </label>
              </div>

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition duration-200 mt-6 flex items-center justify-center gap-2"
              >
                {loading ? 'Entrando...' : (
                  <>
                    Entrar
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou continue com</span>
              </div>
            </div>

            {/* Social Login (future) */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button 
                type="button"
                className="border-2 border-gray-300 hover:border-green-300 rounded-lg py-3 font-medium text-gray-700 hover:bg-green-50 transition duration-200 flex items-center justify-center gap-2"
              >
                <span>Google</span>
              </button>
              <button 
                type="button"
                className="border-2 border-gray-300 hover:border-green-300 rounded-lg py-3 font-medium text-gray-700 hover:bg-green-50 transition duration-200 flex items-center justify-center gap-2"
              >
                <span>Apple</span>
              </button>
            </div>

            {/* Link para registro */}
            <div className="text-center border-t border-gray-200 pt-6">
              <p className="text-gray-600">
                Não tem conta? <Link href="/auth/register" className="text-green-700 font-bold hover:underline">Cadastre-se grátis</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
