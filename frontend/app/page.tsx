'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Users, Zap, MapPin, Star, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-xl">MyTrip</span>
          </div>

          {/* Menu */}
          <div className="hidden md:flex gap-8">
            <a href="#trips" className="text-gray-600 hover:text-gray-900">Viagens</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Como Funciona</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Agências</a>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3">
            <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2">
              Login
            </Link>
            <Link href="/auth/register" className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition">
              Cadastro
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4 background-gradient">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Texto */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Viagens <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">incríveis</span> te esperam
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Descubra experiências únicas com agências locais. Viagens bem planejadas, preços justos e memórias inesquecíveis.
              </p>
              
              {/* CTA Primário */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/trips" className="inline-flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-8 py-4 rounded-lg transition transform hover:scale-105">
                  Explorar Viagens <ArrowRight size={20} />
                </Link>
                <Link href="#" className="inline-flex items-center justify-center gap-2 border-2 border-red-500 text-red-500 hover:bg-red-50 font-bold px-8 py-4 rounded-lg transition">
                  Ver Como Funciona
                </Link>
              </div>

              {/* Social Proof */}
              <div className="mt-12 flex items-center gap-6">
                <div>
                  <p className="text-3xl font-bold text-gray-900">2.5K+</p>
                  <p className="text-gray-600">Viagens cadastradas</p>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">10K+</p>
                  <p className="text-gray-600">Viajantes felizes</p>
                </div>
              </div>
            </div>

            {/* Imagem */}
            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 rounded-3xl opacity-10 blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=600&fit=crop"
                alt="Aventura"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TRIPS */}
      <section id="trips" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Viagens em Destaque</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Escolhidas especialmente para você. Experiências únicas que vão transformar sua vida.
            </p>
          </div>

          {/* Cards de Viagens */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <TripCard 
              title="Fim de Semana em Florianópolis"
              destination="Florianópolis, SC"
              price="R$ 1.500"
              image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop"
              rating={4.8}
              reviews={124}
              days={3}
            />
            
            {/* Card 2 */}
            <TripCard 
              title="Aventura na Serra da Mantiqueira"
              destination="Mantiqueira, MG"
              price="R$ 2.200"
              image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=400&fit=crop"
              rating={5.0}
              reviews={89}
              days={4}
            />

            {/* Card 3 */}
            <TripCard 
              title="Praia e Mergulho em Fernando de Noronha"
              destination="Fernando de Noronha, PE"
              price="R$ 3.500"
              image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop"
              rating={4.9}
              reviews={156}
              days={5}
            />
          </div>

          {/* CTA para mais viagens */}
          <div className="text-center mt-16">
            <Link href="/trips" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-8 py-4 rounded-lg transition">
              Ver Todas as Viagens <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Por que confiar na MyTrip?</h2>
            <p className="text-xl text-gray-600">Temos tudo que você precisa para uma viagem perfeita</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="text-red-500" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Agências Confiáveis</h3>
              <p className="text-gray-600">Todas as agências são verificadas. Segurança garantida!</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-red-500" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Melhor Preço</h3>
              <p className="text-gray-600">Diretamente dos organizadores. Sem intermediários caros.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-red-500" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comunidade Ativa</h3>
              <p className="text-gray-600">Avaliações reais de quem já viajou. Transparência total.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-500 to-red-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Pronto para sua próxima aventura?</h2>
          <p className="text-lg mb-8 opacity-90">Comece a explorar viagens incríveis agora mesmo</p>
          <Link href="/auth/register" className="inline-block bg-white text-red-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition transform hover:scale-105">
            Criar Conta Grátis
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">MyTrip</h3>
              <p className="text-sm">Conectando viajantes a experiências inesquecíveis.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Produt</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Viagens</a></li>
                <li><a href="#" className="hover:text-white">Para Agências</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Privacidade</a></li>
                <li><a href="#" className="hover:text-white">Termos</a></li>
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

// Componente reutilizável para card de viagem
function TripCard({ title, destination, price, image, rating, reviews, days }: any) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition transform hover:-translate-y-2 duration-300">
      {/* Imagem */}
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition">
          <Heart size={20} className="text-gray-400 hover:text-red-500" />
        </button>
      </div>

      {/* Conteúdo */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">{title}</h3>
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <MapPin size={16} />
              {destination}
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm text-gray-600">{rating} ({reviews})</span>
        </div>

        {/* Info */}
        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
          <span>{days} dias</span>
          <span>•</span>
          <span>Até 20 pessoas</span>
        </div>

        {/* Price e CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">A partir de</p>
            <p className="text-2xl font-bold text-red-500">{price}</p>
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-2 rounded-lg transition">
            Ver
          </button>
        </div>
      </div>
    </div>
  )
}
