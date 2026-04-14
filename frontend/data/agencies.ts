import { Agency, Trip } from '@/types'

export const mockAgencies: Agency[] = [
  {
    id: 1,
    name: 'Aventuras Brasil',
    email: 'contato@aventurasbrasil.com.br',
    phone: '(21) 3333-1111',
    description: 'Especializada em cruzeiros e viagens praianas com o melhor custo-benefício do Brasil.',
    logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aventuras&backgroundColor=ff6b6b',
    website: 'www.aventurasbrasil.com.br',
    rating: 4.8,
    total_trips: 24,
    established_year: 2015,
    city: 'Rio de Janeiro',
    created_at: '2026-01-01',
    updated_at: '2026-04-01',
  },
  {
    id: 2,
    name: 'Vou de Trip',
    email: 'contato@voudetrip.com.br',
    phone: '(11) 4444-2222',
    description: 'A maior plataforma de viagens em grupo do Brasil. Conectando viajantes a experiências incríveis.',
    logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=VouDeTrip&backgroundColor=fd7e14',
    website: 'www.voudetrip.com.br',
    rating: 4.9,
    total_trips: 156,
    established_year: 2010,
    city: 'São Paulo',
    created_at: '2026-01-01',
    updated_at: '2026-04-01',
  },
  {
    id: 3,
    name: 'Exploradores do Sul',
    email: 'contato@exploradoresdo sul.com.br',
    phone: '(41) 5555-3333',
    description: 'Especializada em trilhas, montanhismo e ecoturismo no sul do Brasil. Viagens aventureiras e seguras.',
    logo_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Exploradores&backgroundColor=51cf66',
    website: 'www.exploradoresdo sul.com.br',
    rating: 4.7,
    total_trips: 32,
    established_year: 2018,
    city: 'Curitiba',
    created_at: '2026-01-01',
    updated_at: '2026-04-01',
  },
]

export const enrichTripsWithAgencies = (trips: Trip[]): Trip[] => {
  return trips.map(trip => ({
    ...trip,
    agency: mockAgencies.find(a => a.id === trip.agency_id),
  }))
}
