'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Trip, Agency } from '@/types'
import TripCard from '@/components/TripCard'
import { mockAgencies, enrichTripsWithAgencies } from '@/data/agencies'
import { Header } from '@/components/Header'
import { ArrowLeft, Mail, Phone, Globe, Star, MapPin } from 'lucide-react'

export default function AgencyProfilePage() {
  const params = useParams()
  const agencyId = parseInt(params.id as string)
  
  const [agency, setAgency] = useState<Agency | null>(null)
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAgencyData()
  }, [agencyId])

  const fetchAgencyData = async () => {
    try {
      setLoading(true)
      const foundAgency = mockAgencies.find(a => a.id === agencyId)
      setAgency(foundAgency || null)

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
          title: 'teste',
          slug: 'teste',
          description: 'teste',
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
      ]

      const agencyTrips = mockTrips.filter(trip => trip.agency_id === agencyId)
      const tripsWithAgencies = enrichTripsWithAgencies(agencyTrips)
      setTrips(tripsWithAgencies)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!agency) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Agência não encontrada</h1>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Header />
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/trips" className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-medium transition">
            <ArrowLeft size={20} />
            Voltar para Cidades
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-end gap-8 mb-8">
            <div className="flex-shrink-0">
              {agency.logo_url ? (
                <img
                  src={agency.logo_url}
                  alt={agency.name}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center text-6xl font-bold">
                  {agency.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-2">{agency.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="fill-yellow-300 text-yellow-300" size={24} />
                  <span className="text-2xl font-bold">{agency.rating?.toFixed(1) || '4.5'}</span>
                </div>
                {agency.total_trips && (
                  <div className="text-xl font-bold">{agency.total_trips} viagens</div>
                )}
              </div>
              {agency.city && (
                <div className="flex items-center gap-2">
                  <MapPin size={20} />
                  <span>{agency.city}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Sobre</h2>
              <p className="text-gray-700 mb-8">{agency.description}</p>

              {agency.established_year && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Fundada em</p>
                  <p className="text-lg font-semibold">{agency.established_year}</p>
                </div>
              )}

              <h3 className="text-lg font-bold mb-4">Contato</h3>

              {agency.email && (
                <a href={`mailto:${agency.email}`} className="flex items-center gap-3 mb-4 text-gray-700 hover:text-green-700 transition">
                  <Mail size={20} />
                  <span className="text-sm">{agency.email}</span>
                </a>
              )}

              {agency.phone && (
                <a href={`tel:${agency.phone}`} className="flex items-center gap-3 mb-4 text-gray-700 hover:text-green-700 transition">
                  <Phone size={20} />
                  <span className="text-sm">{agency.phone}</span>
                </a>
              )}

              {agency.website && (
                <a href={`https://${agency.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 mb-4 text-gray-700 hover:text-green-700 transition">
                  <Globe size={20} />
                  <span className="text-sm">{agency.website}</span>
                </a>
              )}

              <button className="w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 text-white font-bold py-3 rounded-lg transition mt-8">
                Fale Conosco
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Viagens ({trips.length})</h2>

            {trips.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {trips.map(trip => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-600">Nenhuma viagem cadastrada</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
