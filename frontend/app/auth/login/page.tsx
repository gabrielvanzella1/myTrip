'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import authService from '@/services/authService'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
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

      await authService.login(formData.email, formData.password)

      // Redirecionar baseado no tipo de usuário
      const user = authService.getLocalUser()
      if (user?.type === 'agency') {
        router.push('/dashboard/agency')
      } else {
        router.push('/trips')
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Email ou senha inválidos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Lado esquerdo - Info */}
          <div className="hidden md:flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Bem-vindo de Volta!</h1>
            <p className="text-lg text-gray-600 mb-8">
              Acesse sua conta e comece a explorar viagens incríveis ou gerencie suas ofertas.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">🔒</span>
                </div>
                <p className="text-gray-600">Acesso seguro com criptografia</p>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">⚡</span>
                </div>
                <p className="text-gray-600">Acesso rápido em qualquer lugar</p>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">📱</span>
                </div>
                <p className="text-gray-600">Sincroniza em todos seus dispositivos</p>
              </div>
            </div>

            {/* Depoimento */}
            <div className="mt-12 bg-white rounded-lg p-4 shadow-sm border border-red-100">
              <p className="text-gray-700 italic mb-3">
                "Adorei a plataforma! Muito fácil de usar e as viagens são incríveis."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-r from-red-400 to-red-500 rounded-full"></div>
                <div>
                  <p className="font-bold text-gray-900">Maria Silva</p>
                  <p className="text-sm text-gray-600">Cliente</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lado direito - Formulário */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Login</h2>
            <p className="text-gray-600 mb-8">Acesse sua conta MyTrip</p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                  required
                />
              </div>

              {/* Senha */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Senha</label>
                  <a href="#" className="text-sm text-red-500 hover:underline">Esqueceu?</a>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                  required
                />
              </div>

              {/* Remember Me */}
              <div className="flex gap-2">
                <input 
                  type="checkbox" 
                  id="rememberMe" 
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="rememberMe" className="text-sm text-gray-600">
                  Lembrar-se de mim
                </label>
              </div>

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition mt-6"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou continue com</span>
              </div>
            </div>

            {/* Social Login (future) */}
            <div className="grid grid-cols-2 gap-4">
              <button className="border border-gray-300 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
                Google
              </button>
              <button className="border border-gray-300 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
                Facebook
              </button>
            </div>

            {/* Link para registro */}
            <p className="text-center text-gray-600 mt-8">
              Não tem conta? <Link href="/auth/register" className="text-red-500 font-bold hover:underline">Cadastre-se</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
