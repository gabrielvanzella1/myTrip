'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Heart, Users, Zap, MapPin, Star, ArrowRight, Calendar } from 'lucide-react'
import { useState } from 'react'
import { TripFilters } from '@/components/TripFilters'
import { TripCarousel } from '@/components/TripCarousel'
import { Header } from '@/components/Header'

const feriados = [
  { id: 1, nome: 'Dia do Trabalho', data: '01/05', desc: 'Maio' },
  { id: 2, nome: 'Corpus Christi', data: '04/06', desc: 'Junho' },
  { id: 3, nome: 'São João', data: '24/06', desc: 'Junho' },
  { id: 4, nome: 'Independência', data: '07/09', desc: 'Setembro' },
  { id: 5, nome: 'Nossa Senhora Aparecida', data: '12/10', desc: 'Outubro' },
  { id: 6, nome: 'Finados', data: '02/11', desc: 'Novembro' },
  { id: 7, nome: 'Consciência Negra', data: '20/11', desc: 'Novembro' },
  { id: 8, nome: 'Natal', data: '25/12', desc: 'Dezembro' },
]

export default function Home() {
  const router = useRouter()
  const [feriadoSelecionado, setFeriadoSelecionado] = useState<number | null>(null)
  
  const handleFeriadoClick = (feriado: typeof feriados[0]) => {
    setFeriadoSelecionado(feriado.id)
    router.push(`/trips?date=${feriado.data.replace(/\//g, '-')}`)
  }
  
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* TRIP FILTERS */}
      <TripFilters />

      {/* FEATURED TRIPS */}
      <section id="trips" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Destinos que estão bombando</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              As viagens mais procuradas agora. Reserve já sua vaga antes que se esgote!
            </p>
          </div>

          {/* Carousel */}
          <TripCarousel />

          {/* CTA para mais viagens */}
          <div className="text-center mt-16">
            <Link href="/trips" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-lg transition">
              Ver Todas as Viagens <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* PRÓXIMOS FERIADOS */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Próximos Feriados</h2>
            <p className="text-xl text-gray-600">Livre para pensar em algo? Confira viagens para cada feriado!</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {feriados.map((feriado) => (
              <button
                key={feriado.id}
                onClick={() => handleFeriadoClick(feriado)}
                className={`p-6 rounded-lg transition transform hover:scale-105 cursor-pointer ${
                  feriadoSelecionado === feriado.id
                    ? 'bg-green-700 text-white shadow-lg'
                    : 'bg-white text-gray-900 shadow-sm hover:shadow-lg'
                }`}
              >
                <div className="flex items-center justify-center mb-3">
                  <Calendar size={24} />
                </div>
                <h3 className="font-bold text-sm mb-2 line-clamp-2">{feriado.nome}</h3>
                <p className={`text-xs ${feriadoSelecionado === feriado.id ? 'text-green-100' : 'text-gray-600'}`}>
                  {feriado.data}
                </p>
              </button>
            ))}
          </div>

          {/* Viagens para o feriado selecionado */}
          {feriadoSelecionado && (
            <div className="mt-12 p-8 bg-white rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Viagens para {feriados.find(f => f.id === feriadoSelecionado)?.nome}
              </h3>
              <p className="text-gray-600 mb-6">
                Confira as melhores opções de viagem para {feriados.find(f => f.id === feriadoSelecionado)?.data}
              </p>
              <TripCarousel />
            </div>
          )}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-green-700 to-green-800 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Pronto para sua próxima aventura?</h2>
          <p className="text-lg mb-8 opacity-90">Comece a explorar viagens incríveis agora mesmo</p>
          <Link href="/auth/register" className="inline-block bg-white text-green-800 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition transform hover:scale-105">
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
