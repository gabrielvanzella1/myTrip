'use client'

import React, { ReactNode } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

interface PrincipalLayoutProps {
  children: ReactNode
}

export function PrincipalLayout({ children }: PrincipalLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-xl">MyTrip</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex gap-8">
            <a href="/" className="text-gray-600 hover:text-gray-900 transition">Início</a>
            <a href="/trips" className="text-gray-600 hover:text-gray-900 transition">Viagens</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition">Para Agências</a>
          </div>

          {/* Botões Desktop */}
          <div className="hidden md:flex gap-3">
            <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2 transition">
              Login
            </Link>
            <Link href="/auth/register" className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition">
              Cadastro
            </Link>
          </div>

          {/* Menu Mobile */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-gray-50 px-4 py-4 space-y-3">
            <a href="/" className="block text-gray-600 hover:text-gray-900">Início</a>
            <a href="/trips" className="block text-gray-600 hover:text-gray-900">Viagens</a>
            <a href="#" className="block text-gray-600 hover:text-gray-900">Para Agências</a>
            <Link href="/auth/login" className="block text-gray-600 hover:text-gray-900">Login</Link>
            <Link href="/auth/register" className="block bg-red-500 text-white font-medium px-4 py-2 rounded-lg text-center">
              Cadastro
            </Link>
          </div>
        )}
      </nav>

      {/* Conteúdo */}
      <main className="pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">MyTrip</h3>
              <p className="text-sm">Conectando viajantes a experiências inesquecíveis.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/trips" className="hover:text-white transition">Viagens</a></li>
                <li><a href="#" className="hover:text-white transition">Para Agências</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li>📧 suporte@mytrip.com</li>
                <li>📱 @mytrip</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 MyTrip. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default PrincipalLayout
