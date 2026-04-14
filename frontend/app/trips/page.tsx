'use client'

import { useState, useEffect } from 'react'
import { Trip } from '@/types'
import TripCard from '@/components/TripCard'
import { Search, Filter } from 'lucide-react'

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('recent')

  useEffect(() => {
    // Simular busca de viagens (depois você conecta ao backend)
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      setLoading(true)
      
      // IMPORTANTE: Aqui você chamaria a API real:
      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trips`)
      // const data = await response.json()
      // setTrips(data.data || [])
      
      // Por enquanto, vamos usar dados mockados (simulados)
      const mockTrips: Trip[] = [
        {
          id: 1,
          agency_id: 1,
          title: 'Fim de Semana em Florianópolis',
          slug: 'fds-floripa',
          description: 'Aproveite 3 dias incríveis em uma das praias mais lindas do Brasil.',
          destination: 'Florianópolis, SC',
          departure_date: '2026-05-10',
          return_date: '2026-05-13',
          price: 1500,
          max_people: 20,
          current_people: 5,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 2,
          agency_id: 1,
          title: 'Aventura na Serra da Mantiqueira',
          slug: 'aventura-mantiqueira',
          description: 'Trilhas desafiadoras e paisagens de tirar o fôlego.',
          destination: 'Mantiqueira, MG',
          departure_date: '2026-06-01',
          return_date: '2026-06-04',
          price: 2200,
          max_people: 15,
          current_people: 8,
          image_url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 3,
          agency_id: 1,
          title: 'Praia e Mergulho em Fernando de Noronha',
          slug: 'fernando-noronha',
          description: 'Mergulho com peixes e paisagens paradisíacas.',
          destination: 'Fernando de Noronha, PE',
          departure_date: '2026-07-15',
          return_date: '2026-07-20',
          price: 3500,
          max_people: 12,
          current_people: 3,
          image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
      ]
      
      setTrips(mockTrips)
    } catch (error) {
      console.error('Erro ao buscar viagens:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filtrar e ordenar viagens
  let filteredTrips = trips.filter(trip => 
    trip.title.toLowerCase().includes(search.toLowerCase()) ||
    trip.destination.toLowerCase().includes(search.toLowerCase())
  )

  // Ordenar
  if (sortBy === 'price-low') {
    filteredTrips = [...filteredTrips].sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filteredTrips = [...filteredTrips].sort((a, b) => b.price - a.price)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Todas as Viagens</h1>
          <p className="text-xl text-gray-600">
            Encontre a viagem perfeita entre {trips.length} opções incríveis
          </p>
        </div>

        {/* Search e Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar destino ou viagem..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
              >
                <option value="recent">Mais Recentes</option>
                <option value="price-low">Menor Preço</option>
                <option value="price-high">Maior Preço</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin">
              <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full"></div>
            </div>
          </div>
        )}

        {/* Grid de Viagens */}
        {!loading && (
          <>
            {filteredTrips.length > 0 ? (
              <>
                <p className="text-gray-600 mb-6">
                  Mostrando {filteredTrips.length} de {trips.length} viagens
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredTrips.map(trip => (
                    <TripCard key={trip.id} trip={trip} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Nenhuma viagem encontrada</h2>
                <p className="text-gray-600 mb-6">Tente ajustar sua busca</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSortBy('recent')
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-lg transition"
                >
                  Limpar Filtros
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
