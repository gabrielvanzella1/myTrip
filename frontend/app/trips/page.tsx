'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Trip } from '@/types'
import { enrichTripsWithAgencies } from '@/data/agencies'
import { Header } from '@/components/Header'
import { MapPin, Users, Star, Heart, ArrowLeft } from 'lucide-react'

interface CityWithTrips {
  city: string
  state: string
  tripCount: number
  price: number
  image: string
}

export default function TripsPage() {
  const searchParams = useSearchParams()
  const dateParam = searchParams.get('date')
  
  const [allTrips, setAllTrips] = useState<Trip[]>([])
  const [cities, setCities] = useState<CityWithTrips[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [displayed, setDisplayed] = useState(10)
  
  // Mock de todas as trips
  const mockTrips: Trip[] = [
    {
      id: 1,
      agency_id: 1,
      title: 'Fim de Semana em Florianópolis',
      slug: 'fds-floripa',
      description: 'Aproveite 3 dias incríveis em uma das praias mais lindas do Brasil.',
      destination: 'Florianópolis',
      departure_date: '2026-05-01',
      return_date: '2026-05-04',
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
  ]

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      setAllTrips(mockTrips)

      // Agrupar trips por cidade
      const cityMap = new Map<string, Trip[]>()
      mockTrips.forEach(trip => {
        if (!cityMap.has(trip.destination)) {
          cityMap.set(trip.destination, [])
        }
        cityMap.get(trip.destination)!.push(trip)
      })

      // Transformar em array de cidades com info
      const citiesData: CityWithTrips[] = Array.from(cityMap.entries()).map(
        ([city, trips]) => {
          const minPrice = Math.min(...trips.map(t => t.price))
          return {
            city,
            state: '',
            tripCount: trips.length,
            price: minPrice,
            image: trips[0].image_url,
          }
        }
      )

      setCities(citiesData)
    } catch (error) {
      console.error('Erro ao buscar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  // Se houver date param, mostrar viagens em grid
  if (dateParam) {
    const displayedTrips = allTrips.slice(0, displayed)

    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-8">
          <div className="max-w-6xl mx-auto px-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-green-100 hover:text-white mb-4 transition"
            >
              <ArrowLeft size={20} />
              Voltar
            </Link>
            <h1 className="text-4xl font-bold mb-2">Viagens para {dateParam.replace(/-/g, '/')}</h1>
            <p className="text-green-100">
              {allTrips.length} viagens disponíveis
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
              </div>
              <p className="text-gray-600 mt-4">Carregando viagens...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedTrips.map((trip) => (
                  <Link
                    key={trip.id}
                    href={`/trips/${encodeURIComponent(trip.destination)}/${trip.id}`}
                    className="group"
                  >
                    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-2 duration-300 h-full flex flex-col">
                      {/* Imagem */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={trip.image_url}
                          alt={trip.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-green-50 transition">
                          <Heart size={20} className="text-gray-400 hover:text-green-700" />
                        </button>
                      </div>

                      {/* Conteúdo */}
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{trip.title}</h3>
                        
                        <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
                          <MapPin size={16} />
                          {trip.destination}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <span className="text-xs text-gray-600">(24 avaliações)</span>
                        </div>

                        {/* Info */}
                        <div className="text-xs text-gray-600 mb-3">
                          Até {trip.max_people} pessoas
                        </div>

                        {/* Preço e CTA */}
                        <div className="flex items-center justify-between mt-auto">
                          <div>
                            <p className="text-gray-600 text-xs">A partir de</p>
                            <p className="text-xl font-bold text-green-700">R$ {trip.price.toLocaleString('pt-BR')}</p>
                          </div>
                          <button className="bg-green-700 hover:bg-green-800 text-white font-bold px-4 py-2 rounded transition text-sm">
                            Ver
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Carregar Mais */}
              {displayed < allTrips.length && (
                <div className="text-center mt-12">
                  <button
                    onClick={() => setDisplayed(displayed + 10)}
                    className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-lg transition"
                  >
                    Carregar Mais ({allTrips.length - displayed} restantes)
                  </button>
                </div>
              )}

              {displayed >= allTrips.length && allTrips.length > 10 && (
                <div className="text-center mt-12">
                  <p className="text-gray-600">Todos as {allTrips.length} viagens foram carregadas</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    )
  }

  // Comportamento padrão: mostrar cidades
  const filteredCities = cities.filter(city =>
    city.city.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Escolha seu Destino</h1>
          <p className="text-xl text-green-100">
            Encontre viagens incríveis para {cities.length} cidades diferentes
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar cidade..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none text-lg"
            />
            <MapPin className="absolute right-4 top-4 text-gray-400" size={24} />
          </div>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
            </div>
            <p className="text-gray-600 mt-4">Carregando cidades...</p>
          </div>
        )}

        {!loading && filteredCities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city) => (
              <Link
                key={city.city}
                href={`/trips/${encodeURIComponent(city.city)}`}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={city.image}
                      alt={city.city}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h2 className="text-3xl font-bold mb-2">{city.city}</h2>
                      <div className="flex items-center gap-2 text-sm opacity-90">
                        <Users size={16} />
                        <span>{city.tripCount} {city.tripCount === 1 ? 'viagem' : 'viagens'} disponível</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-sm text-gray-600">A partir de</span>
                      <span className="text-3xl font-bold text-green-700">
                        R$ {city.price.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <button className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white font-bold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2">
                      Ver Viagens
                      <span className="text-xl">→</span>
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && filteredCities.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Nenhuma cidade encontrada
            </h3>
            <p className="text-gray-600">
              Tente buscar por outro nome de cidade
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
