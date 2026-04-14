'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { Header } from '@/components/Header'
import { MapPin, Calendar, Users, Star, ArrowLeft, Share2, Heart, Clock, DollarSign, CheckCircle, XCircle } from 'lucide-react'

interface Trip {
  id: number
  title: string
  destination: string
  description: string
  price: number
  duration_days: number
  departure_date: string
  return_date: string
  image_url: string
  agency_name: string
  agency_rating: number
  max_people: number
  current_people: number
  includes: string[]
  not_includes: string[]
  itinerary: Array<{
    day: number
    title: string
    description: string
    activities: string[]
  }>
  boarding_points: Array<{
    location: string
    time: string
  }>
}

export default function TripDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const tripId = params.id as string
  const [isFavorited, setIsFavorited] = useState(false)
  const [selectedTab, setSelectedTab] = useState('overview')

  // Mock data - Depois você vai buscar do backend
  const mockTrip: Trip = {
    id: parseInt(tripId),
    title: 'FOZ DO IGUAÇU, ARGENTINA E PARAGUAI',
    destination: 'Foz do Iguaçu',
    description: 'Venha viver um dos mais belos espetáculos da natureza! O majestoso Rio Iguaçu forma as impressionantes Cataratas, na fronteira entre Brasil e Argentina.',
    price: 1791.40,
    duration_days: 4,
    departure_date: '2026-04-17',
    return_date: '2026-04-21',
    image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
    agency_name: 'TataTur - Agência de Turismo',
    agency_rating: 4.6,
    max_people: 50,
    current_people: 35,
    includes: [
      'Transporte executivo (Semi-leito)',
      'Hospedagem em hotel 4 estrelas',
      'Café da manhã',
      'Guia de Turismo local',
      'Transfers',
      'Equipe TataTur',
    ],
    not_includes: [
      'Ingressos para atrações',
      'Refeições (almoço e jantar)',
      'Passeios opcionais',
      'Seguro viagem',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chegada em Foz do Iguaçu',
        description: 'Chegada prevista às 13h. Check-in no hotel.',
        activities: [
          'Parada para almoço (valor não incluso)',
          'Check-in',
          'Passeio Argentina (opcional: R$ 120)',
          'Feirinha noturna',
          'Cassino Iguaçu',
        ],
      },
      {
        day: 2,
        title: 'Cataratas e Parque das Aves',
        description: 'Dia inteiro explorando as maravilhas naturais.',
        activities: [
          'Café da manhã',
          'Cataratas do Iguaçu (ingresso não incluso)',
          'Parque das Aves (ingresso não incluso)',
          'Retorno ao hotel',
          'Opcional: Jantar Show Churrascaria Rafain',
        ],
      },
      {
        day: 3,
        title: 'Compras no Paraguai',
        description: 'Dia de compras e Marco das 3 Fronteiras.',
        activities: [
          'Café da manhã',
          'Compras no Paraguai (opcional: R$ 120)',
          'Marco das 3 Fronteiras (ingresso não incluso)',
          'Wonder Park / Dreams Park Show',
          'Retorno ao hotel',
        ],
      },
      {
        day: 4,
        title: 'Retorno a São Paulo',
        description: 'Visita à Usina Hidrelétrica e retorno.',
        activities: [
          'Café da manhã',
          'Check-out',
          'Usina Hidrelétrica Itapu',
          'Retorno previsto para 04h00',
        ],
      },
    ],
    boarding_points: [
      { location: 'Metrô Vila Matilde', time: '18:30' },
      { location: 'Metrô Palmeiras-Barra Funda', time: '19:00' },
      { location: 'Metrô Tatuapé', time: '19:30' },
    ],
  }

  const availableSpots = mockTrip.max_people - mockTrip.current_people
  const occupancy_percentage = (mockTrip.current_people / mockTrip.max_people) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-2">
          <Link
            href={`/trips/${params.city}`}
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-600 font-medium"
          >
            <ArrowLeft size={20} />
            Voltar
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative">
        <img
          src={mockTrip.image_url}
          alt={mockTrip.title}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 text-white p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold mb-4">{mockTrip.title}</h1>
            <div className="flex flex-wrap gap-6 text-lg">
              <div className="flex items-center gap-2">
                <Calendar size={24} />
                <span>{mockTrip.departure_date} • {mockTrip.duration_days} dias</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={24} />
                <span>{mockTrip.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={24} />
                <span>{availableSpots} lugares disponíveis de {mockTrip.max_people}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-200">
              <button
                onClick={() => setSelectedTab('overview')}
                className={`pb-4 px-2 font-medium border-b-2 transition ${
                  selectedTab === 'overview'
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Visão Geral
              </button>
              <button
                onClick={() => setSelectedTab('itinerary')}
                className={`pb-4 px-2 font-medium border-b-2 transition ${
                  selectedTab === 'itinerary'
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Roteiro
              </button>
              <button
                onClick={() => setSelectedTab('boarding')}
                className={`pb-4 px-2 font-medium border-b-2 transition ${
                  selectedTab === 'boarding'
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Embarque
              </button>
            </div>

            {/* Overview Tab */}
            {selectedTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre a viagem</h2>
                  <p className="text-gray-600 text-lg leading-relaxed">{mockTrip.description}</p>
                </div>

                {/* Incluso e Não Incluso */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <CheckCircle className="text-green-500" size={24} />
                      O que está incluso
                    </h3>
                    <ul className="space-y-3">
                      {mockTrip.includes.map((item, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-600">
                          <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <XCircle className="text-red-500" size={24} />
                      O que não está incluso
                    </h3>
                    <ul className="space-y-3">
                      {mockTrip.not_includes.map((item, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-600">
                          <XCircle className="text-red-500 flex-shrink-0 mt-1" size={20} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Itinerary Tab */}
            {selectedTab === 'itinerary' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Roteiro Detalhado</h2>
                {mockTrip.itinerary.map((dayItinerary) => (
                  <div key={dayItinerary.day} className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
                        {dayItinerary.day}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{dayItinerary.title}</h3>
                        <p className="text-gray-600 mt-1">{dayItinerary.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 ml-16">
                      {dayItinerary.activities.map((activity, idx) => (
                        <li key={idx} className="text-gray-600 flex gap-2">
                          <span className="text-red-500">•</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Boarding Tab */}
            {selectedTab === 'boarding' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Pontos de Embarque</h2>
                <div className="space-y-4">
                  {mockTrip.boarding_points.map((point, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-6 shadow-sm flex items-center gap-4">
                      <div className="bg-red-100 rounded-full p-3">
                        <MapPin className="text-red-500" size={24} />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Ponto {idx + 1}</p>
                        <h4 className="text-lg font-bold text-gray-900">{point.location}</h4>
                        <p className="text-red-500 font-semibold">{point.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Preço e CTA */}
          <div className="lg:col-span-1">
            {/* Card de Preço */}
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-gray-600 text-sm mb-2">A partir de</p>
                <p className="text-4xl font-bold text-red-500 mb-2">
                  R$ {mockTrip.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-gray-600 text-sm">por pessoa</p>
              </div>

              {/* Ocupação */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    {availableSpots} lugares disponíveis
                  </span>
                  <span className="text-sm font-medium text-gray-600">
                    {Math.round(occupancy_percentage)}% ocupado
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all"
                    style={{ width: `${occupancy_percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Agência */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Organizado por</p>
                <h4 className="font-bold text-gray-900 mb-2">{mockTrip.agency_name}</h4>
                <div className="flex items-center gap-1">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < Math.floor(mockTrip.agency_rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">{mockTrip.agency_rating}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <button
                  onClick={() => router.push(`/checkout/${mockTrip.id}`)}
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 rounded-lg transition duration-200"
                >
                  Reservar Agora
                </button>
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="w-full border-2 border-red-500 text-red-500 hover:bg-red-50 font-bold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                >
                  <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
                  {isFavorited ? 'Salvo' : 'Salvar'}
                </button>
                <button className="w-full text-red-500 hover:bg-red-50 font-medium py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2">
                  <Share2 size={20} />
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
