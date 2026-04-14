'use client'

import { useState, useEffect } from 'react'
import { Calendar, MapPin } from 'lucide-react'

interface FilterProps {
  onFilterChange?: (filters: { month: string; city: string }) => void
}

export function TripFilters({ onFilterChange }: FilterProps) {
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [months, setMonths] = useState<Array<{ value: string; label: string }>>([])
  const [cities] = useState([
    'Florianópolis',
    'Mantiqueira',
    'Fernando de Noronha',
    'Foz do Iguaçu',
    'Rio de Janeiro',
    'Salvador',
    'Jericoacoara',
    'Bonito',
  ])

  useEffect(() => {
    // Gerar meses a partir da data atual (abril/2026)
    const currentDate = new Date(2026, 3, 14) // 14 de abril de 2026
    const generatedMonths: Array<{ value: string; label: string }> = []

    for (let i = 0; i < 12; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1)
      const monthName = date.toLocaleString('pt-BR', { month: 'long', year: 'numeric' })
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      generatedMonths.push({
        value,
        label: monthName.charAt(0).toUpperCase() + monthName.slice(1),
      })
    }

    setMonths(generatedMonths)
    // Selecionar o mês atual por padrão
    setSelectedMonth(generatedMonths[0].value)
  }, [])

  useEffect(() => {
    if (onFilterChange) {
      onFilterChange({ month: selectedMonth, city: selectedCity })
    }
  }, [selectedMonth, selectedCity, onFilterChange])

  return (
    <div className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white py-8 px-4 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Encontre sua próxima aventura</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Filter by Month */}
          <div className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
            <Calendar size={20} />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-white/70 outline-none font-medium"
            >
              <option value="" disabled>
                Selecione o mês
              </option>
              {months.map((month) => (
                <option key={month.value} value={month.value} className="text-gray-900">
                  {month.label}
                </option>
              ))}
            </select>
          </div>

          {/* Filter by City with Button */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3">
              <MapPin size={20} />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-white/70 outline-none font-medium"
              >
                <option value="">Todas as cidades</option>
                {cities.map((city) => (
                  <option key={city} value={city} className="text-gray-900">
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <button className="bg-white text-green-700 hover:bg-green-50 font-bold px-6 py-3 rounded-lg transition transform hover:scale-105 whitespace-nowrap">
              Buscar
            </button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedMonth || selectedCity) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedMonth && (
              <div className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                <Calendar size={16} />
                {months.find((m) => m.value === selectedMonth)?.label}
                <button
                  onClick={() => setSelectedMonth('')}
                  className="ml-2 hover:bg-white/30 rounded-full p-1"
                >
                  ✕
                </button>
              </div>
            )}
            {selectedCity && (
              <div className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                <MapPin size={16} />
                {selectedCity}
                <button
                  onClick={() => setSelectedCity('')}
                  className="ml-2 hover:bg-white/30 rounded-full p-1"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
