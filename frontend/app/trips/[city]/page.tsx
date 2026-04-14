'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Trip } from '@/types'
import TripCard from '@/components/TripCard'
import { enrichTripsWithAgencies } from '@/data/agencies'
import { Header } from '@/components/Header'
import { ArrowLeft, MapPin, Search } from 'lucide-react'

export default function CityTripsPage() {
  const params = useParams()
  const city = decodeURIComponent(params.city as string)
  
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('price-low')

  useEffect(() => {
    fetchTrips()
  }, [city])

  const fetchTrips = async () => {
    try {
      setLoading(true)

      // Mock de todas as trips
      const mockTrips: Trip[] = [
        {
          id: 1,
          agency_id: 1,
          title: 'Fim de Semana em Florianópolis',
          slug: 'fds-floripa',
          description: 'Aproveite 3 dias incríveis em uma das praias mais lindas do Brasil.',
          destination: 'Florianópolis',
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
          destination: 'Mantiqueira',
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
          agency_id: 2,
          title: 'Praia e Mergulho em Fernando de Noronha',
          slug: 'fernando-noronha',
          description: 'Mergulho com peixes e paisagens paradisíacas.',
          destination: 'Fernando de Noronha',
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
        {
          id: 4,
          agency_id: 2,
          title: 'Outro passeio em Florianópolis',
          slug: 'floripa-aventura',
          description: 'Aventura e lagoas em Florianópolis.',
          destination: 'Florianópolis',
          departure_date: '2026-05-24',
          return_date: '2026-05-27',
          price: 1800,
          max_people: 25,
          current_people: 10,
          image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 5,
          agency_id: 3,
          title: 'Foz do Iguaçu - Cataratas Espetaculares',
          slug: 'foz-iguacu',
          description: 'Visite uma das 7 maravilhas naturais do mundo.',
          destination: 'Foz do Iguaçu',
          departure_date: '2026-05-10',
          return_date: '2026-05-14',
          price: 2800,
          max_people: 30,
          current_people: 15,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 6,
          agency_id: 1,
          title: 'Rio de Janeiro - Pão de Açúcar',
          slug: 'rio-paodeacucar',
          description: 'Explore a cidade maravilhosa com vistas espetaculares.',
          destination: 'Rio',
          departure_date: '2026-06-10',
          return_date: '2026-06-14',
          price: 2500,
          max_people: 20,
          current_people: 8,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 7,
          agency_id: 2,
          title: 'Jericoacoara - Paraíso no Ceará',
          slug: 'jericoacoara',
          description: 'Praias virgens, falésias de areia colorida e lagoas de água doce.',
          destination: 'Jericoacoara',
          departure_date: '2026-07-01',
          return_date: '2026-07-05',
          price: 2300,
          max_people: 18,
          current_people: 6,
          image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 8,
          agency_id: 3,
          title: 'Bonito - Snorkel em Rios Cristalinos',
          slug: 'bonito-snorkel',
          description: 'Mergulhe em águas cristalinas e veja peixes coloridos.',
          destination: 'Bonito',
          departure_date: '2026-05-20',
          return_date: '2026-05-23',
          price: 2100,
          max_people: 16,
          current_people: 9,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 9,
          agency_id: 1,
          title: 'Salvador - Cultura e Praia',
          slug: 'salvador-cultura',
          description: 'Conheça a história da Bahia e suas lindas praias.',
          destination: 'Salvador',
          departure_date: '2026-06-20',
          return_date: '2026-06-24',
          price: 1900,
          max_people: 22,
          current_people: 11,
          image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 10,
          agency_id: 2,
          title: 'Fernando de Noronha - Mergulho Avançado',
          slug: 'noronha-avancado',
          description: 'Mergulho com experiência em um dos melhores spots do Brasil.',
          destination: 'Fernando de Noronha',
          departure_date: '2026-08-05',
          return_date: '2026-08-10',
          price: 4000,
          max_people: 10,
          current_people: 4,
          image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 11,
          agency_id: 3,
          title: 'Mantiqueira - Camping & Trilhas',
          slug: 'mantiqueira-camping',
          description: 'Acampe nas montanhas e explore trilhas incríveis.',
          destination: 'Mantiqueira',
          departure_date: '2026-07-10',
          return_date: '2026-07-13',
          price: 1700,
          max_people: 25,
          current_people: 12,
          image_url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 12,
          agency_id: 1,
          title: 'Foz do Iguaçu - Lado Argentino',
          slug: 'foz-argentina',
          description: 'Visite as cataratas pelo lado argentino para uma perspectiva diferente.',
          destination: 'Foz do Iguaçu',
          departure_date: '2026-08-15',
          return_date: '2026-08-19',
          price: 3100,
          max_people: 28,
          current_people: 14,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 13,
          agency_id: 1,
          title: 'Florianópolis - Praia do Campeche',
          slug: 'floripa-campeche',
          description: 'Conheça uma das praias mais tranquilas de Florianópolis.',
          destination: 'Florianópolis',
          departure_date: '2026-06-15',
          return_date: '2026-06-18',
          price: 1650,
          max_people: 18,
          current_people: 7,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
        {
          id: 14,
          agency_id: 2,
          title: 'Florianópolis - Trilha e Cachoeira',
          slug: 'floripa-trilha',
          description: 'Trilhas na natureza com paisagens incríveis em Florianópolis.',
          destination: 'Florianópolis',
          departure_date: '2026-07-20',
          return_date: '2026-07-23',
          price: 1900,
          max_people: 16,
          current_people: 9,
          image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          status: 'active',
          created_at: '2026-04-01',
          updated_at: '2026-04-01',
        },
      ]

      // Filtrar trips da cidade
      const cityTrips = mockTrips.filter(
        trip => trip.destination.toLowerCase() === city.toLowerCase()
      )

      // Enriquecer com dados de agência
      const tripsWithAgencies = enrichTripsWithAgencies(cityTrips)

      setTrips(tripsWithAgencies)
    } catch (error) {
      console.error('Erro ao buscar viagens:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filtrar por busca
  let filteredTrips = trips.filter(trip =>
    trip.title.toLowerCase().includes(search.toLowerCase())
  )

  // Ordenar
  if (sortBy === 'price-low') {
    filteredTrips = [...filteredTrips].sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filteredTrips = [...filteredTrips].sort((a, b) => b.price - a.price)
  } else if (sortBy === 'recent') {
    filteredTrips = [...filteredTrips].sort(
      (a, b) => new Date(b.departure_date).getTime() - new Date(a.departure_date).getTime()
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Header />
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-medium transition"
          >
            <ArrowLeft size={20} />
            Voltar para Cidades
          </Link>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={32} />
            <h1 className="text-5xl font-bold">{city}</h1>
          </div>
          <p className="text-xl text-green-100">
            {trips.length} {trips.length === 1 ? 'viagem disponível' : 'viagens disponíveis'}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar viagem..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200 transition"
          >
            <option value="price-low">Menor Preço</option>
            <option value="price-high">Maior Preço</option>
            <option value="recent">Proximidade da Data</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
            </div>
            <p className="text-gray-600 mt-4">Carregando viagens...</p>
          </div>
        )}

        {/* Viagens Grid */}
        {!loading && filteredTrips.length > 0 && (
          <>
            <p className="text-gray-600 mb-6">
              Mostrando {filteredTrips.length} de {trips.length} viagem{trips.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTrips.map(trip => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          </>
        )}

        {/* Sem resultados */}
        {!loading && trips.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">❌</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Nenhuma viagem encontrada
            </h3>
            <p className="text-gray-600 mb-6">
              Não há viagens para {city} no momento
            </p>
            <Link
              href="/trips"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-lg transition"
            >
              Explorar Outras Cidades
            </Link>
          </div>
        )}

        {/* Sem filtros */}
        {!loading && trips.length > 0 && filteredTrips.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Nenhuma viagem encontrada
            </h3>
            <p className="text-gray-600 mb-6">
              Tente buscar por outro termo
            </p>
            <button
              onClick={() => setSearch('')}
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-lg transition"
            >
              Limpar Busca
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
