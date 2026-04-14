# 🚀 Guia de Setup - MyTrip

## ⚙️ Pré-requisitos

- **PHP 7.4+** com extensão PDO MySQL
- **Node.js 18+** e npm/yarn
- **MySQL 8.0+**
- **Composer** (para dependências PHP)
- **Git**

## 🏗️ Instalação

### 1️⃣ Backend (PHP)

```bash
cd backend

# Copiar arquivo de configuração
cp .env.example .env

# Editar .env com suas credenciais
# DB_HOST, DB_USER, DB_PASS, DB_NAME, JWT_SECRET, etc
nano .env

# Instalar dependências PHP (quando houver Composer)
composer install

# Criar banco de dados
mysql -u root -p -e "CREATE DATABASE mytrip CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Importar schema
mysql -u root -p mytrip < ../DATABASE.sql
```

**Iniciar servidor PHP:**
```bash
php -S localhost:8000 -t public
```
Backend rodará em: `http://localhost:8000`

---

### 2️⃣ Frontend (Next.js)

```bash
cd frontend

# Instalar dependências
npm install

# Criar arquivo de ambiente
cp .env.example .env.local

# Editar variáveis de ambiente
nano .env.local

# Iniciar servidor dev
npm run dev
```

Frontend rodará em: `http://localhost:3000`

---

## 📋 Variáveis de Ambiente

### Backend (.env)

```env
ENVIRONMENT=development
DB_HOST=localhost
DB_USER=root
DB_PASS=sua_senha
DB_NAME=mytrip
BASE_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=sua-chave-secreta-aqui
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

---

## 📁 Estrutura de Pastas

```
backend/
├── app/
│   ├── config/       # Configurações
│   ├── controllers/  # Controladores
│   ├── middleware/   # Middlewares
│   ├── models/       # Modelos
│   └── views/        # Templates (se usar)
├── public/           # Arquivos públicos
├── routes/           # Rotas da API
├── utils/            # Funções auxiliares
└── .env              # Variáveis de ambiente

frontend/
├── app/              # Páginas Next.js
├── components/       # Componentes React
├── services/         # Serviços API
├── styles/           # Estilos Tailwind
├── types/            # Tipos TypeScript
└── public/           # Ativos estáticos
```

---

## 🔗 Endpoints da API

### Autenticação
- `POST /auth/register` - Registrar novo usuário
- `POST /auth/login` - Login
- `POST /auth/logout` - Logout

### Viagens
- `GET /trips` - Listar todas as viagens (público)
- `GET /trips/:id` - Detalhes de uma viagem
- `POST /trips` - Criar viagem (requer agência)
- `PUT /trips/:id` - Atualizar viagem (owner)
- `DELETE /trips/:id` - Deletar viagem (owner)

### Reservas
- `GET /bookings` - Listar minhas reservas
- `POST /bookings` - Criar reserva
- `GET /bookings/:id` - Detalhes da reserva
- `DELETE /bookings/:id` - Cancelar reserva

### Pagamentos
- `POST /payments` - Criar pagamento
- `GET /payments/:id` - Status pagamento

---

## 🧪 Testes

```bash
# Backend - teste de API
curl -X GET http://localhost:8000/api/v1/

# Frontend - verificar build
npm run build
```

---

## 🔐 Segurança

⚠️ **Lembre-se:**
- Nunca commit `.env` no repositório
- Use variáveis de ambiente para secrets
- Valide sempre no backend
- Use HTTPS em produção
- Hash senhas com bcrypt

---

## 📝 Próximos Passos

1. ✅ Estrutura criada
2. ⬜ Configurar banco de dados MySQL
3. ⬜ Implementar migrations
4. ⬜ Criar página de login
5. ⬜ Criar dashboard de agências
6. ⬜ Integrar pagamentos
7. ⬜ Deploy em produção

---

## 📚 Documentação

- [Estrutura do Banco de Dados](./DATABASE.md)
- [README Principal](./README.md)

---

## 💬 Próximas Ações

Na branch `dev`, vocês devem:
1. Criar o banco dados MySQL
2. Implementar os controladores completos
3. Criar as páginas de autenticação
4. Testar a integração API ↔️ Frontend

Quer começar com qual parte? 🚀
