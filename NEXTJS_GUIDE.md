# 📚 Guia Prático: Aprendendo Next.js Fazendo

> Vamos aprender Next.js através de exemplos práticos. Como um Senior Dev + Marketing Digital, vou te mostrar como as coisas funcionam aplicadas ao MyTrip!

---

## 🎯 O Que é Next.js?

Next.js é um framework React que facilita criar sites modernos. Pense assim:

```
React = Motor do carro
Next.js = Carro completo (motor + direção + freios + esporte)
```

**Nosso stack:**
- Frontend: Next.js 14 (React moderno)
- Estilo: Tailwind CSS (classes CSS prontas)
- Linguagem: TypeScript (JavaScript com segurança)

---

## 🏗️ Estrutura de Pastas (O Que Cada Um Faz)

```
frontend/
├── app/                    # PÁGINAS (cada arquivo = uma rota)
│   ├── page.tsx           # http://localhost:3000 (homepage)
│   ├── layout.tsx         # Template de todas as páginas
│   └── auth/
│       ├── login/page.tsx   # http://localhost:3000/auth/login
│       └── register/page.tsx # http://localhost:3000/auth/register
├── components/            # PEÇAS REUTILIZÁVEIS (Button, Card, etc)
├── services/             # CONEXÃO COM API (chamar backend)
├── types/                # TIPOS TypeScript (o que é um User, Trip, etc)
├── styles/               # CSS global
└── public/               # Imagens, ícones, etc
```

### 📌 Regra de Ouro:
- **app/** = Rotas (URLs do site)
- **components/** = Peças que você reutiliza
- **services/** = Conversa com o backend

---

## 🌐 Como as Rotas Funcionam

### Exemplo 1: Homepage

**Arquivo:** `frontend/app/page.tsx`
```
app/page.tsx → http://localhost:3000/
```

**O que tem lá:** Navbar, conteúdo, footer, cards de viagens

### Exemplo 2: Página de Login

**Arquivo:** `frontend/app/auth/login/page.tsx`
```
app/auth/login/page.tsx → http://localhost:3000/auth/login/
```

Você já criou isso! 🎉

### Exemplo 3: Página de Dashboard (para agências)

**Arquivo:** `frontend/app/dashboard/agency/page.tsx` (ainda não criada)
```
app/dashboard/agency/page.tsx → http://localhost:3000/dashboard/agency
```

---

## 🎨 Componentes: A Base de Tudo

### O Que é um Componente?

Um componente é uma **peça reutilizável** de interface. É como blocos de LEGO!

**Exemplos:**
- `Button.tsx` = Botões reutilizáveis
- `TripCard.tsx` = Card de viagem
- `Avatar.tsx` = Fotos de usuários
- `Input.tsx` = Campos de formulário

### Anatomia de um Componente (Bem Simples)

```tsx
// components/Card.tsx
'use client'  // ← Significa que roda no navegador (interativo)

import React from 'react'

export function Card({ title, children }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div>{children}</div>
    </div>
  )
}
```

**Como usar:**
```tsx
<Card title="Minha Viagem">
  <p>Conteúdo aqui</p>
</Card>
```

---

## 🔄 'use client' vs sem 'use client'

### Sem 'use client' (Server Component)
```tsx
// app/page.tsx
export default function Home() {
  // ❌ NÃO pode usar: useState, onClick, outros hooks
  // ✅ PODE: fetch de dados no servidor, usar secrets
  
  return <h1>Hello World</h1>
}
```

### Com 'use client' (Client Component)
```tsx
// components/Counter.tsx
'use client'

import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)
  // ✅ PODE usar: useState, onClick, outros hooks
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicou {count} vezes
    </button>
  )
}
```

**Regra prática:**
- Se usar **estado** ou **interação** → `'use client'`
- Se for só **mostrar dados** → Sem `'use client'`

---

## 📡 Conectando com a API (Backend)

### Arquivo: `services/authService.ts`

Você já criou isso! É aqui que você **fala com o backend**.

**Exemplo de como funciona:**

1. **Usuário clica em "Login"** (no navegador)
2. **JavaScript envia email + senha** para o backend
3. **Backend valida e retorna um token**
4. **Frontend salva o token** (localStorage)
5. **Futuras requisições usam esse token**

```tsx
// Como usar no componente
import authService from '@/services/authService'

export default function LoginForm() {
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Chamar serviço
    const response = await authService.login('email@test.com', 'senha123')
    
    if (response.success) {
      // Redirecionar para dashboard
      router.push('/dashboard')
    }
  }
  
  return <form onSubmit={handleSubmit}>...</form>
}
```

---

## 🎨 Tailwind CSS: Estilo Sem CSS

Você **não escreve CSS tradicional**, usa **classes prontas**!

### Exemplos Práticos

```tsx
// Texto maior, negrito, cor vermelha
<h1 className="text-4xl font-bold text-red-500">Olá!</h1>

// Botão com espaçamento
<button className="px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600">
  Clique
</button>

// Grid de 3 colunas
<div className="grid grid-cols-3 gap-4">
  <Card></Card>
  <Card></Card>
  <Card></Card>
</div>

// Responsivo (mobile first)
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 coluna em mobile, 2 em tablet, 3 em desktop */}
</div>
```

**Classes mais usadas:**
- `p-4` = padding (espaço interno)
- `m-4` = margin (espaço externo)
- `bg-red-500` = background color
- `text-white` = cor do texto
- `rounded-lg` = bordas arredondadas
- `shadow-lg` = sombra
- `hover:bg-red-600` = efeito ao passar mouse

---

## 📋 Task 1: Criar Página de Viagens

Vamos criar uma página que **lista todas as viagens** com filtros!

**Arquivo a criar:** `frontend/app/trips/page.tsx`

```tsx
'use client'

import { useState, useEffect } from 'react'
import { Trip } from '@/types'
import TripCard from '@/components/TripCard'

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    // Buscar viagens do backend
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trips`)
      const data = await response.json()
      setTrips(data.data || [])
    } catch (error) {
      console.error('Erro ao buscar viagens:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTrips = trips.filter(trip => 
    trip.title.toLowerCase().includes(search.toLowerCase()) ||
    trip.destination.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Viagens Disponíveis</h1>
        <p className="text-gray-600 text-lg">Explore {trips.length} viagens incríveis</p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Buscar por destino ou viagem..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
        />
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-600">Carregando viagens...</p>
        </div>
      )}

      {/* Grid de Viagens */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.length > 0 ? (
            filteredTrips.map(trip => (
              <TripCard key={trip.id} trip={trip} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600">Nenhuma viagem encontrada</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
```

---

## 📌 Task 2: Criar Componente TripCard

**Arquivo a criar:** `frontend/components/TripCard.tsx`

```tsx
'use client'

import { Trip } from '@/types'
import Link from 'next/link'
import { Heart, MapPin, Star } from 'lucide-react'

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <Link href={`/trips/${trip.id}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer transform hover:-translate-y-2 duration-300">
        {/* Imagem */}
        <div className="relative h-48 overflow-hidden group">
          <img 
            src={trip.image_url || 'https://via.placeholder.com/500x400'}
            alt={trip.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
          <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-red-50">
            <Heart size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Info */}
        <div className="p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2">{trip.title}</h3>
          
          <div className="flex items-center gap-1 text-gray-600 text-sm mb-4">
            <MapPin size={16} />
            {trip.destination}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-gray-600">(34 avaliações)</span>
          </div>

          {/* Preço */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">A partir de</p>
              <p className="text-2xl font-bold text-red-500">
                R$ {trip.price.toFixed(2).replace('.', ',')}
              </p>
            </div>
            <button className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-lg">
              Ver
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default TripCard
```

---

## 🚀 Próximos Passos

1. **Instale Node.js** (se não tem)
2. **Rode `npm install`** no frontend
3. **Rode `npm run dev`** para ver ao vivo
4. **Abra** http://localhost:3000 no navegador
5. **Clique em "Viagens"** para ver a página (ainda não vai ter dados do BD)

---

## 💡 Dicas Importantes

### 1. Hot Reload (Mágica do Next.js!)
Você edita um arquivo → O navegador atualiza automaticamente. Não precisa recompilar!

### 2. Estrutura de Tipos (TypeScript)
```tsx
// types/index.ts
export interface Trip {
  id: number
  title: string
  price: number
  // ... mais campos
}

// Agora ao usar Trip, TypeScript ajuda você!
const trips: Trip[] = []  // ✅ Seguro
```

### 3. Debugging no Navegador
- Abra a aba "Console" (F12)
- Você verá erros e mensagens
- Use `console.log()` para debugar

### 4. Extensões Recomendadas do VS Code
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Thunder Client (testar API)

---

## 📚 Resumo: Fluxo de Uma Página

```
1. Usuário clica em "Viagens" (index.html)
   ↓
2. Navegador carrega /trips/page.tsx
   ↓
3. useEffect() é ativado (dentro do componente)
   ↓
4. fetch() chamado para API: GET /api/v1/trips
   ↓
5. Backend retorna lista de viagens
   ↓
6. setTrips(data) atualiza estado
   ↓
7. React renderiza os <TripCard> no HTML
   ↓
8. Navegador mostra cards bonitos na tela!
```

---

## 🎯 Exercícios Práticos

### Exercício 1:
Crie um botão "Favoritar" que mude de cor ao clicar

### Exercício 2:
Crie um dropdown para filtrar por preço (menor, maior, meio)

### Exercício 3:
Crie um contador de viagens encontradas que atualize ao buscar

---

Quer que eu vá criando as próximas páginas com você? 🚀
