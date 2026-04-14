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
      <Link href={`/trips/${trip.id}`}>
        <div className="relative h-48 overflow-hidden group cursor-pointer">
          <img 
            src={trip.image_url || 'https://via.placeholder.com/500x400'}
            alt={trip.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
          <button 
            onClick={(e) => {
              e.preventDefault()
              setIsFavorited(!isFavorited)
            }}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition"
          >
            <Heart 
              size={20} 
              className={isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-400'} 
            />
          </button>
        </div>
      </Link>

      {/* Conteúdo */}
      <div className="p-6">
        <Link href={`/trips/${trip.id}`} className="hover:text-red-500 transition">
          <h3 className="font-bold text-lg text-gray-900 mb-2">{trip.title}</h3>
        </Link>
        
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
            <p className="text-2xl font-bold text-red-500">
              R$ {trip.price.toFixed(0)}
            </p>
          </div>
          <Link 
            href={`/trips/${trip.id}`}
            className="bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-2 rounded-lg transition"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TripCard
