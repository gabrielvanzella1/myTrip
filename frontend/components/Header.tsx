'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, MapPin, LogOut, User } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-green-700">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-green-700 to-green-900 rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg transition relative overflow-hidden">
              <span className="text-lg">☀️</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-lg text-gray-900">sol & trips</span>
              <p className="text-xs text-gray-600 font-medium">Viagens em Grupo</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-green-700 font-medium transition">
              Home
            </Link>
            <Link href="/trips" className="text-gray-700 hover:text-green-700 font-medium transition flex items-center gap-2">
              <MapPin size={18} />
              Viagens
            </Link>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition">
              Sobre
            </a>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition">
              Contato
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth/login" className="text-gray-700 hover:text-green-700 font-medium transition">
              Entrar
            </Link>
            <Link
              href="/auth/register"
              className="bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white font-bold px-6 py-2 rounded-lg transition"
            >
              Cadastrar
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded transition"
            >
              Home
            </Link>
            <Link
              href="/trips"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded transition flex items-center gap-2"
            >
              <MapPin size={18} />
              Viagens
            </Link>
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded transition"
            >
              Sobre
            </a>
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded transition"
            >
              Contato
            </a>
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <Link
                href="/auth/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded transition"
              >
                Entrar
              </Link>
              <Link
                href="/auth/register"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 bg-gradient-to-r from-green-700 to-green-800 text-white font-bold rounded transition text-center"
              >
                Cadastrar
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
