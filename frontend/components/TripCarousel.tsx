'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import TripCard from './TripCard'
import { Trip } from '@/types'

export function TripCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Mock data de viagens
  const trips: Trip[] = [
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
      agency_id: 1,
      title: 'Trilha das Cataratas do Iguazu',
      slug: 'trilha-iguazu',
      description: 'Explore as maravilhas naturais das Cataratas do Iguazu com segurança.',
      destination: 'Foz do Iguaçu',
      departure_date: '2026-07-01',
      return_date: '2026-07-04',
      price: 2100,
      max_people: 20,
      current_people: 12,
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      status: 'active',
      created_at: '2026-04-01',
      updated_at: '2026-04-01',
    },
    {
      id: 6,
      agency_id: 2,
      title: 'Praia de Jericoacoara',
      slug: 'jericoacoara',
      description: 'Uma das mais belas praias do Brasil com lagoas cristalinas.',
      destination: 'Jericoacoara',
      departure_date: '2026-06-15',
      return_date: '2026-06-19',
      price: 1900,
      max_people: 18,
      current_people: 6,
      image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      status: 'active',
      created_at: '2026-04-01',
      updated_at: '2026-04-01',
    },
  ]

  const itemsPerSlide = 3
  const totalSlides = Math.ceil(trips.length / itemsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const visibleTrips = trips.slice(
    currentSlide * itemsPerSlide,
    currentSlide * itemsPerSlide + itemsPerSlide
  )

  return (
    <div className="relative">
      {/* Carousel Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleTrips.map((trip) => (
          <div key={trip.id} className="flex">
            <TripCard trip={trip} />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      {totalSlides > 1 && (
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-green-700 hover:bg-green-800 text-white transition transform hover:scale-110"
            aria-label="Slide anterior"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition ${
                  idx === currentSlide ? 'bg-green-700 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-green-700 hover:bg-green-800 text-white transition transform hover:scale-110"
            aria-label="Próximo slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Slide Counter */}
      <div className="text-center mt-8 text-gray-600">
        <p className="text-sm">
          Slide {currentSlide + 1} de {totalSlides}
        </p>
      </div>
    </div>
  )
}

export default TripCarousel
