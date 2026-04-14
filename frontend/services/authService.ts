import api from './api'
import { User, ApiResponse } from '@/types'

export const authService = {
  /**
   * Registrar novo usuário
   */
  async register(data: {
    name: string
    email: string
    password: string
    type: 'client' | 'agency'
  }): Promise<ApiResponse<User>> {
    try {
      const response = await api.post('/auth/register', data)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Login
   */
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> {
    try {
      const response = await api.post('/auth/login', { email, password })
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
      }
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Logout
   */
  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  /**
   * Obter usuário local
   */
  getLocalUser(): User | null {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  /**
   * Verificar se está autenticado
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token')
  },
}

export default authService
