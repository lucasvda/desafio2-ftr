# Financy - Gerenciamento Financeiro

Aplicação Full Stack de gerenciamento financeiro pessoal, desenvolvida como desafio de pós-graduação. Permite controlar receitas, despesas e categorias com autenticação JWT e interface moderna.

## Tecnologias

### Backend

- **Node.js** + **TypeScript**
- **GraphQL** (Apollo Server 4 + Express)
- **Prisma** ORM + **SQLite**
- **JWT** (jsonwebtoken) para autenticação
- **bcryptjs** para hash de senhas
- **CORS** habilitado

### Frontend

- **React 19** + **TypeScript**
- **Vite 6** (build tool)
- **Apollo Client 4** (comunicação GraphQL)
- **Tailwind CSS 4** (estilização)
- **React Hook Form** + **Zod** (formulários e validação)
- **React Router 7** (navegação SPA)
- **Lucide React** (ícones)

## Arquitetura

### Backend — Arquitetura Modular em Camadas

```
backend/src/
├── config/              # Variáveis de ambiente
├── database/            # Prisma client singleton
├── graphql/             # Schema raiz (merge de módulos)
├── middlewares/          # Autenticação JWT
├── modules/
│   ├── auth/            # Login e registro
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── repositories/
│   │   ├── resolvers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── validators/
│   ├── users/           # Perfil do usuário
│   ├── categories/      # CRUD de categorias
│   └── transactions/    # CRUD de transações
├── types/               # Tipos globais (Context)
└── utils/               # Hash e JWT helpers
```

### Frontend — Component-Based com Feature Folders

```
frontend/src/
├── components/          # Componentes reutilizáveis (Button, Input, Modal, etc.)
├── contexts/            # AuthContext (estado de autenticação)
├── graphql/             # Queries, Mutations e Fragments
├── hooks/               # Custom hooks
├── layouts/             # AppLayout e AuthLayout
├── pages/               # Páginas da aplicação
├── schemas/             # Schemas Zod para validação
├── services/            # Apollo Client config
├── styles/              # CSS global + Design System
├── types/               # Tipos TypeScript
└── utils/               # Formatadores e constantes
```

### Decisões técnicas

- **Módulos independentes** no backend: cada módulo (auth, categories, transactions) possui suas próprias entidades, repositórios, serviços, resolvers, schemas e validators
- **Repositórios** abstraem o acesso ao Prisma, facilitando testes e manutenção
- **Services** contêm as regras de negócio, isoladas dos resolvers GraphQL
- **Resolvers finos**: apenas delegam para os services
- **Contexto GraphQL** carrega o userId extraído do JWT em cada request
- **Apollo Client** com `authLink` injeta o Bearer token automaticamente
- **Tailwind CSS** com Design System customizado baseado nas telas do Figma

## Como executar

### Pré-requisitos

- Node.js 18+
- npm 9+

### Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env se necessário

# Gerar Prisma Client
npx prisma generate

# Executar migrations (cria o banco SQLite)
npx prisma migrate dev

# Iniciar servidor de desenvolvimento
npm run dev
```

O servidor GraphQL estará disponível em `http://localhost:4000/graphql`.

### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

## Configuração do .env

Crie um arquivo `.env` na pasta `backend/` com as seguintes variáveis:

```env
JWT_SECRET=sua-chave-secreta-aqui
DATABASE_URL="file:./dev.db"
PORT=4000
```

## Banco de dados

O projeto utiliza **SQLite** via **Prisma ORM**.

### Gerar o banco

```bash
cd backend
npx prisma migrate dev
```

### Visualizar dados

```bash
cd backend
npx prisma studio
```

### Modelos

- **User**: id, name, email, password (hash), createdAt
- **Category**: id, name, color, icon, userId, createdAt
- **Transaction**: id, title, description, amount, type (INCOME/EXPENSE), date, categoryId, userId, createdAt

## GraphQL

Toda a comunicação é feita via GraphQL. Exemplos de operações:

### Mutations

```graphql
# Registro
mutation {
  register(input: { name: "João", email: "joao@email.com", password: "12345678" }) {
    token
    user { id name email }
  }
}

# Login
mutation {
  login(input: { email: "joao@email.com", password: "12345678" }) {
    token
    user { id name email }
  }
}

# Criar categoria (autenticado)
mutation {
  createCategory(input: { name: "Alimentação", color: "#10b981", icon: "utensils" }) {
    id name color icon transactionCount
  }
}

# Criar transação (autenticado)
mutation {
  createTransaction(input: {
    title: "Almoço", amount: 35.50, type: "EXPENSE",
    date: "2025-12-01", categoryId: "uuid-da-categoria"
  }) {
    id title amount type category { name }
  }
}
```

### Queries

```graphql
# Dashboard - resumo financeiro
query {
  summary(month: 12, year: 2025) {
    balance income expense
  }
}

# Transações com filtros e paginação
query {
  transactions(filters: { type: "EXPENSE", month: 12, year: 2025 }, page: 1, limit: 10) {
    transactions { id title amount type date category { name color } }
    total page totalPages
  }
}

# Categorias do usuário
query {
  categories { id name color icon transactionCount }
}
```

## Estrutura do projeto

```
/
├── backend/                 # API GraphQL
│   ├── prisma/              # Schema e migrations
│   ├── src/                 # Código fonte
│   ├── .env.example         # Variáveis de ambiente exemplo
│   ├── package.json
│   └── tsconfig.json
├── frontend/                # Aplicação React
│   ├── src/                 # Código fonte
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── figma/                   # Telas exportadas do Figma
├── prompt.md                # Documento de requisitos
├── .gitignore
└── README.md
```

## Páginas da aplicação

| Página | Rota | Descrição |
|--------|------|-----------|
| Login | `/login` | Autenticação do usuário |
| Cadastro | `/register` | Criação de conta |
| Dashboard | `/` | Resumo financeiro, transações recentes e categorias |
| Transações | `/transactions` | Listagem com filtros, paginação e CRUD |
| Categorias | `/categories` | Grid de categorias com stats e CRUD |
| Perfil | `/profile` | Edição do nome e logout |
| 404 | `*` | Página não encontrada |

## Componentes reutilizáveis

- Button, Input, Select, Card, Modal, Badge, Avatar
- EmptyState, Loading, Toast, ConfirmDialog
- Logo, CategoryIcon, ProtectedRoute

## Melhorias futuras

- Testes unitários e de integração (Jest + Testing Library)
- Gráficos no dashboard (chart.js ou recharts)
- Exportação de relatórios (PDF/CSV)
- Recuperação de senha por e-mail
- Dark mode
- PWA (Progressive Web App)
- Deploy automatizado (Docker + CI/CD)
- Rate limiting e proteção contra brute force
- Cache mais granular com Apollo Client
- Internacionalização (i18n)
