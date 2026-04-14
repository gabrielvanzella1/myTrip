'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Trip } from '@/types'
import { MapPin, Star, Users, Heart } from 'lucide-react'

export function TripCard({ trip }: { trip: Trip }) {
  const [isFavorited, setIsFavorited] = useState(false)

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition transform hover:-translate-y-2 duration-300">
      {/* Imagem */}
      <Link href={`/trips/${encodeURIComponent(trip.destination)}/${trip.id}`}>
        <div className="relative h-48 overflow-hidden group cursor-pointer">
          <img 
            src={trip.image_url || 'https://via.placeholder.com/500x400'}
            alt={trip.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
          
          {/* Logo da Agência */}
          {trip.agency && (
            <Link 
              href={`/agency/${trip.agency.id}`}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 left-3 bg-white rounded-full p-2 shadow-lg border-2 border-green-700 hover:shadow-xl hover:scale-110 transition"
            >
              {trip.agency.logo_url ? (
                <img 
                  src={trip.agency.logo_url}
                  alt={trip.agency.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center text-white text-xs font-bold">
                  {trip.agency.name.charAt(0).toUpperCase()}
                </div>
              )}
            </Link>
          )}
          
          <button 
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsFavorited(!isFavorited)
            }}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-green-50 transition"
          >
            <Heart 
              size={20} 
              className={isFavorited ? 'fill-green-700 text-green-700' : 'text-gray-400'} 
            />
          </button>
        </div>
      </Link>

      {/* Conteúdo */}
      <div className="p-6">
        <Link href={`/trips/${encodeURIComponent(trip.destination)}/${trip.id}`} className="hover:text-green-700 transition">
          <h3 className="font-bold text-lg text-gray-900 mb-2">{trip.title}</h3>
        </Link>
        
        {/* Agência */}
        {trip.agency && (
          <Link href={`/agency/${trip.agency.id}`}>
            <p className="text-sm text-green-700 hover:text-green-800 font-semibold mb-3 transition">
              {trip.agency.name}
            </p>
          </Link>
        )}
        
        <div className="flex items-center gap-1 text-gray-600 text-sm mb-4">
          <MapPin size={16} />
          <span>{trip.destination}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} 
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">(34 avaliações)</span>
        </div>

        {/* Info linha */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
          <Users size={16} />
          <span>{trip.max_people - trip.current_people} lugares</span>
        </div>

        {/* Preço e CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-xs">A partir de</p>
            <p className="text-2xl font-bold text-green-700">
              R$ {trip.price.toFixed(0)}
            </p>
          </div>
          <Link 
            href={`/trips/${encodeURIComponent(trip.destination)}/${trip.id}`}
            className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-2 rounded-lg transition"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TripCard
