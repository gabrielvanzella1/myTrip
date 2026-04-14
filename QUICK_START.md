# 🚀 Setup Rápido - Instalação Local

## 1️⃣ Baixar e Instalar Node.js

Você precisa do Node.js para rodar o frontend Next.js.

**Opção 1: Via Installer (Recomendado)**
- Acesse: https://nodejs.org/
- Baixe a versão **LTS** (Long Term Support)
- Faça a instalação normalmente
- Reinicie o VS Code

**Opção 2: Via Chocolatey (se tiver)**
```powershell
choco install nodejs
```

**Verificar instalação:**
```powershell
node --version
npm --version
```

---

## 2️⃣ Instalar MySQL

Você precisa do MySQL para o banco de dados do backend.

**Opção 1: XAMPP (MAIS FÁCIL PARA INICIANTES)**
- Baixe: https://www.apachefriends.org/
- Selecione a versão com PHP 8.2+ e MySQL
- Instale normalmente
- Com XAMPP você ganha: Apache + PHP + MySQL + PhpMyAdmin!

**Opção 2: MySQL Puro**
- Baixe: https://dev.mysql.com/downloads/mysql/
- Faça a instalação
- Configure na instalação

**Opção 3: MariaDB (Alternativa mais leve)**
- Baixe: https://mariadb.org/download/
- Mais rápido que MySQL puro

---

## 3️⃣ Setup do Projeto (Após instalações)

### A) Frontend

```bash
# Navegar para pasta frontend
cd C:\Users\7700924385\web\trabalho\myTrip\frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

**Acesse em:** http://localhost:3000

### B) Backend

```bash
# Navegar para pasta backend
cd C:\Users\7700924385\web\trabalho\myTrip\backend

# Iniciar servidor PHP
php -S localhost:8000 -t public
```

**Acesse em:** http://localhost:8000

### C) Banco de Dados

**Se usar XAMPP:**
1. Abra XAMPP
2. Clique em "Start" no Apache e MySQL
3. Clique em "Admin" do MySQL (abre phpMyAdmin)
4. Na aba SQL, copie e cole o conteúdo de `backend/database.sql`
5. Execute!

**Se usar MySQL puro:**
```powershell
# Abrir MySQL
mysql -u root -p

# Na tela MySQL, copie tudo de backend/database.sql e execute
```

---

## 4️⃣ Configurar Variáveis de Ambiente

### Backend (.env)
```bash
cd C:\Users\7700924385\web\trabalho\myTrip\backend

# Copiar arquivo de exemplo
copy .env.example .env

# Editar com suas credenciais
# Abra o arquivo .env com o editor e configure:
# DB_HOST=localhost
# DB_USER=root
# DB_PASS= (deixe em branco se usar XAMPP)
# DB_NAME=mytrip
```

### Frontend (.env.local)
```bash
cd C:\Users\7700924385\web\trabalho\myTrip\frontend

# Criar arquivo
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1" > .env.local
```

---

## 5️⃣ Checklist Final

- [ ] Node.js instalado (`node -v` - deve retornar versão)
- [ ] npm instalado (`npm -v` - deve retornar versão)
- [ ] MySQL/XAMPP instalado e rodando
- [ ] Banco de dados `mytrip` criado
- [ ] Arquivo `.env` no backend configurado
- [ ] Arquivo `.env.local` no frontend criado
- [ ] `npm install` executado no frontend

---

## 🚀 Iniciar Desenvolvimento

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```
→ Acesse: http://localhost:3000

**Terminal 2 - Backend:**
```bash
cd backend
php -S localhost:8000 -t public
```
→ Acesse: http://localhost:8000/api/v1

**Terminal 3 - MySQL (se não usar XAMPP):**
```bash
mysql -u root -p < backend/database.sql
```

---

## 📱 Testando a Aplicação

1. **Abra** http://localhost:3000 no navegador
2. **Clique em** "Cadastro"
3. **Registre** uma conta (client ou agency)
4. **Faça login** e explore!

---

## ⚠️ Problemas Comuns

**"npm não reconhecido"**
- Reinicie o VS Code após instalar Node.js
- Ou abra novo PowerShell

**"Erro ao conectar ao banco"**
- Verifique se MySQL está rodando
- Se usar XAMPP, clique em "Start" no MySQL
- Verifique .env tem credenciais corretas

**"Porta 3000 já em uso"**
```powershell
# Encontrar processo na porta 3000
Get-Process | Where-Object {$_.Listening -and $_.ProcessInfo.Port -eq 3000}

# Ou mude a porta
npm run dev -- -p 3001
```

---

## 💡 Algumas Dicas

1. **Use VS Code Extensions:**
   - ES7+ React/Redux/React-Native snippets
   - Thunder Client (testar API)
   - MySQL (gerenciar BD)

2. **Sempre trabalhe na branch `dev`:**
   ```bash
   git checkout dev
   git pull origin dev
   ```

3. **Faça commits frequentes:**
   ```bash
   git add .
   git commit -m "descrição da mudança"
   git push origin dev
   ```

---

Agora sim, boa prática! 🎯
