# MyTrip - Sistema de Venda de Viagens Online

Plataforma web para agências de viagens e donos de trips venderem e gerenciarem suas excursões, com suporte a pagamentos online.

## 🎯 Visão Geral

**MyTrip** conecta duas comunidades:
- **Agências/Donos de Trips**: Divulgam suas viagens e recebem pagamentos dos clientes
- **Usuários Comuns**: Descobrem e compram passagens para viagens

## 🏗️ Arquitetura

### Backend (PHP MVC)
```
backend/
├── app/
│   ├── controllers/      # Controllers MVC
│   ├── models/          # Modelos (BD)
│   ├── views/           # Views (templates)
│   ├── middleware/      # Middlewares (auth, etc)
│   └── config/          # Configurações
├── public/              # Arquivos públicos
├── routes/              # Definição de rotas
└── utils/               # Funções auxiliares
```

### Frontend (Next.js + React)
```
frontend/
├── app/                 # Páginas Next.js
├── components/          # Componentes React
├── services/            # APIs e requisições
├── styles/              # Estilização
└── public/              # Ativos estáticos
```

## 🗄️ Banco de Dados

**MySQL** com as seguintes tabelas principais:
- `users` - Usuários (clientes e agências)
- `trips` - Viagens/Excursões
- `bookings` - Reservas de viagens
- `payments` - Pagamentos
- `reviews` - Avaliações

## 🚀 Stack Tecnológico

| Layer | Tecnologia |
|-------|-----------|
| Backend | PHP 7.4+ (MVC) |
| Frontend | Next.js 14 + React 19 |
| Database | MySQL 8.0 |
| Autenticação | JWT |
| Pagamentos | Mercado Pago / Stripe |

## 📋 Funcionalidades Principais

### Para Agências/Donos
- [x] Cadastro e perfil
- [x] Criar/editar viagens
- [x] Receber pagamentos
- [x] Gerenciar reservas
- [x] Dashboard com estatísticas

### Para Usuários Comuns
- [x] Buscar viagens
- [x] Filtrar por destino, data, preço
- [x] Comprar passagens
- [x] Histórico de compras
- [x] Avaliar viagens

## 🛠️ Configuração Inicial

### Backend
```bash
cd backend
# Configurar .env
# Instalar dependências PHP (Composer)
composer install
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📝 Roadmap MVP

**Fase 1 - Essencial:**
- Sistema de autenticação (login/registro)
- Criar viagem (agências)
- Listar viagens (público)
- Carrinho + checkout básico

**Fase 2 - Consolidação:**
- Integração pagamentos
- Dashboard agências
- Sistema de avaliações
- Email confirmações

**Fase 3 - Expansão:**
- Chat/Suporte
- Relatórios financeiros
- App mobile
- Integração redes sociais

## 👥 Contribuindo

1. Sempre trabalhe na branch `dev`
2. Faça commits descritivos
3. Pull request para `main` quando pronto

## 📄 Licença

MIT
