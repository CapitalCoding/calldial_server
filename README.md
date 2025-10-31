# CallDial Backend

Backend REST API desenvolvido com NestJS para o aplicativo CallDial, fornecendo serviços de autenticação, sincronização de contatos, registros de chamadas, gravações, SMS e configurações.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Configuração](#configuração)
- [Executando o Projeto](#executando-o-projeto)
- [API Endpoints](#api-endpoints)
- [Autenticação](#autenticação)
- [Modelos de Dados](#modelos-de-dados)
- [Segurança](#segurança)

## 🎯 Sobre o Projeto

CallDial Backend é uma API REST desenvolvida para suportar um aplicativo móvel que gerencia contatos, histórico de chamadas, gravações de áudio e SMS. O backend implementa:

- ✅ Autenticação JWT com refresh tokens
- ✅ Sincronização bidirecional de dados (offline-first)
- ✅ Upload de gravações de áudio
- ✅ Multi-tenancy (dados isolados por usuário)
- ✅ Validação de dados com DTOs

## 🏗 Arquitetura

O projeto segue a arquitetura modular do NestJS com separação clara de responsabilidades:

```
┌─────────────────────────────────────────┐
│          Controllers (REST)             │
│  - AuthController                       │
│  - ContactsController                   │
│  - CallLogsController                  │
│  - RecordingsController                 │
│  - SmsController                        │
│  - SettingsController                   │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│          Services (Lógica)              │
│  - AuthService                          │
│  - ContactsService                      │
│  - CallLogsService                      │
│  - RecordingsService                    │
│  - SmsService                           │
│  - SettingsService                      │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│    Repositories (TypeORM)               │
│  - MySQL Database                        │
│  - Entities (User, Contact, etc.)       │
└─────────────────────────────────────────┘
```

### Camadas

1. **Controllers**: Recebem requisições HTTP, validam DTOs, e retornam respostas
2. **Services**: Contêm a lógica de negócio e orquestram operações
3. **Entities**: Modelos de dados do banco (TypeORM)
4. **DTOs**: Objetos de transferência de dados com validação

### Princípios

- **Modularidade**: Cada feature é um módulo independente
- **Separação de Responsabilidades**: Controller → Service → Repository
- **Validação**: DTOs específicos com `class-validator`
- **Segurança**: JWT authentication, CORS habilitado
- **Multi-tenancy**: Todos os dados são isolados por `userId`

## 🛠 Tecnologias

### Core
- **NestJS** 11.x - Framework Node.js
- **TypeScript** 5.7 - Linguagem principal
- **TypeORM** 0.3.x - ORM para MySQL

### Banco de Dados
- **MySQL** - Banco de dados relacional
- **mysql2** - Driver MySQL para Node.js

### Autenticação
- **Passport** + **passport-jwt** - Estratégia JWT
- **@nestjs/jwt** - Integração JWT com NestJS
- **bcrypt** - Hash de senhas

### Validação & Transformação
- **class-validator** - Validação de DTOs
- **class-transformer** - Transformação de objetos

### Upload de Arquivos
- **multer** - Upload de arquivos multipart
- **@nestjs/platform-express** - Express para servir arquivos estáticos

### Configuração
- **@nestjs/config** - Gerenciamento de variáveis de ambiente

## 📁 Estrutura do Projeto

```
src/
├── auth/              # Módulo de autenticação
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── jwt.strategy.ts
│   └── dto.ts
│
├── users/             # Módulo de usuários
│   ├── users.service.ts
│   ├── users.module.ts
│   └── user.entity.ts
│
├── contacts/          # Módulo de contatos
│   ├── contacts.controller.ts
│   ├── contacts.service.ts
│   └── contacts.module.ts
│
├── call-logs/         # Módulo de histórico de chamadas
│   ├── call-logs.controller.ts
│   ├── call-logs.service.ts
│   └── call-logs.module.ts
│
├── recordings/        # Módulo de gravações
│   ├── recordings.controller.ts
│   ├── recordings.service.ts
│   └── recordings.module.ts
│
├── sms/               # Módulo de SMS
│   ├── sms.controller.ts
│   ├── sms.service.ts
│   └── sms.module.ts
│
├── settings/          # Módulo de configurações
│   ├── settings.controller.ts
│   ├── settings.service.ts
│   └── settings.module.ts
│
├── entities/          # Entidades TypeORM
│   ├── contact.entity.ts
│   ├── call-log.entity.ts
│   ├── recording.entity.ts
│   ├── sms.entity.ts
│   └── settings.entity.ts
│
├── common/            # Código compartilhado
│   └── dto/           # DTOs reutilizáveis
│       ├── contact.dto.ts
│       ├── call-log.dto.ts
│       ├── recording.dto.ts
│       ├── sms.dto.ts
│       ├── settings.dto.ts
│       └── items.dto.ts
│
├── app.module.ts      # Módulo raiz
├── main.ts            # Entry point
└── app.controller.ts  # Controller raiz
```

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Database
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=sua_senha
MYSQL_DB=calldial

# JWT
JWT_SECRET=seu_secret_jwt_super_seguro
JWT_REFRESH_SECRET=seu_refresh_secret_opcional
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=30d

# Server
PORT=3000
```

### Configuração do Banco de Dados

1. Crie o banco de dados MySQL:
```sql
CREATE DATABASE calldial CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. O TypeORM irá criar automaticamente as tabelas com `synchronize: true` (apenas para desenvolvimento)

**⚠️ Atenção**: Em produção, desabilite `synchronize` e use migrations!

## 🚀 Executando o Projeto

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- MySQL 8+

### Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env  # Edite o arquivo .env
```

### Desenvolvimento

```bash
# Modo desenvolvimento (watch mode)
npm run start:dev

# Modo debug
npm run start:debug
```

### Produção

```bash
# Build
npm run build

# Executar
npm run start:prod
```

### Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Coverage
npm run test:cov
```

## 📡 API Endpoints

### Autenticação (`/auth`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/auth/register` | Registrar novo usuário | ❌ |
| POST | `/auth/login` | Fazer login | ❌ |
| GET | `/auth/me` | Obter usuário atual | ✅ |
| POST | `/auth/refresh` | Renovar access token | ❌ |
| POST | `/auth/logout` | Fazer logout | ✅ |

### Contatos (`/contacts`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/contacts?updated_since={timestamp}` | Listar contatos | ✅ |
| POST | `/contacts/sync` | Sincronizar contatos | ✅ |

### Histórico de Chamadas (`/call-logs`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/call-logs?limit={n}&offset={n}&updated_since={timestamp}` | Listar chamadas | ✅ |
| POST | `/call-logs/sync` | Sincronizar chamadas | ✅ |

### Gravações (`/recordings`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/recordings?phoneNumber={tel}&updated_since={timestamp}` | Listar gravações | ✅ |
| POST | `/recordings/upload` | Upload de gravação (multipart) | ✅ |
| DELETE | `/recordings/:id` | Deletar gravação | ✅ |

### SMS (`/sms`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/sms?updated_since={timestamp}` | Listar SMS | ✅ |
| POST | `/sms/sync` | Sincronizar SMS | ✅ |

### Configurações (`/settings`)

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/settings` | Obter configurações | ✅ |
| PUT | `/settings` | Atualizar configurações | ✅ |

## 🔐 Autenticação

O sistema utiliza JWT (JSON Web Tokens) para autenticação.

### Fluxo de Autenticação

1. **Registro/Login**: Cliente envia credenciais → Server retorna `access_token` e `refresh_token`
2. **Requisições Autenticadas**: Cliente envia header `Authorization: Bearer <access_token>`
3. **Renovação**: Quando `access_token` expira, usar `refresh_token` em `/auth/refresh`
4. **Logout**: Invalida `refresh_token` no servidor

### Exemplo de Uso

```typescript
// Login
POST /auth/login
{
  "username": "user123",
  "password": "senha123"
}

// Response
{
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "expires_in": 900,
  "user": { "id": 1, "username": "user123", ... }
}

// Requisição autenticada
GET /contacts
Headers: {
  "Authorization": "Bearer eyJhbGc..."
}
```

## 📊 Modelos de Dados

### User
```typescript
{
  id: number;
  username: string;
  email: string;
  fullName: string;
  companyName: string;
  passwordHash: string;
  refreshTokenHash?: string;
}
```

### Contact
```typescript
{
  id?: number;
  name: string;
  phoneNumber: string;
  email?: string;
  lastSyncTime?: number;
  isDeleted?: boolean;
}
```

### CallLog
```typescript
{
  id?: number;
  phoneNumber: string;
  contactName?: string;
  callType: "INCOMING" | "OUTGOING" | "MISSED" | "REJECTED";
  duration: number;
  timestamp: number;
  lastSyncTime?: number;
  interacted?: boolean;
}
```

### Recording
```typescript
{
  id?: number;
  fileName: string;
  fileUrl: string;
  phoneNumber: string;
  contactName?: string;
  timestamp: number;
  duration: number;
  uploadTime?: number;
}
```

### SMS
```typescript
{
  id?: number;
  address: string;
  body: string;
  timestamp: number;
  type: "SENT" | "RECEIVED";
  lastSyncTime?: number;
}
```

### Settings
```typescript
{
  uploadOverWifiOnly?: boolean;
  autoRecordEnabled?: boolean;
}
```

## 🔒 Segurança

### Implementações de Segurança

- ✅ **JWT Authentication**: Tokens assinados e validados
- ✅ **Password Hashing**: BCrypt com salt rounds
- ✅ **Refresh Tokens**: Armazenados com hash no banco
- ✅ **Multi-tenancy**: Dados isolados por `userId` via relacionamento
- ✅ **CORS**: Habilitado para comunicação com frontend
- ✅ **Validation**: DTOs validam todos os inputs
- ✅ **Whitelist**: Apenas propriedades esperadas são aceitas

### Boas Práticas

1. **Variáveis de Ambiente**: Secrets não devem estar no código
2. **HTTPS**: Use TLS em produção
3. **Rate Limiting**: Implemente limites de requisição (futuro)
4. **Logging**: Monitore tentativas de acesso não autorizado
5. **Migrations**: Use migrations em produção (não `synchronize`)

## 📝 Notas

- O projeto usa `synchronize: true` para desenvolvimento. **Desabilite em produção!**
- Uploads são salvos em `./uploads/` e servidos em `/uploads/*`
- Todos os endpoints (exceto `/auth/*`) requerem autenticação JWT
- Dados são isolados por usuário via relacionamento `user_id` em todas as tabelas

## 🔗 Referências

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitetura do frontend (Android/Kotlin)

## 📄 Licença

Este projeto é privado e de uso interno.
