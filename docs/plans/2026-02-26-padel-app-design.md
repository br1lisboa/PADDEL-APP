# Padel App - Design Document

## Overview

App de tracking de partidos de padel con rankings y armado de parejas.

**Stack:** React Native (Expo) + NestJS + PostgreSQL + Prisma
**Repo:** Monorepo con Turborepo

## Decisiones Arquitectonicas

| Decision | Eleccion |
|---|---|
| Repositorio | Monorepo con Turborepo |
| Frontend | React Native (Expo) |
| Backend | NestJS |
| Base de datos | PostgreSQL |
| ORM | Prisma |
| Auth | Email+password + Google/Apple Sign-In (JWT) |
| Ranking | Win/Loss (% victorias), calculado on-the-fly |
| Armado parejas | Aleatorio puro |
| Registro partido | Un jugador lo carga, sin confirmacion |
| Arquitectura mobile | DDD por feature (vertical slices) |

## Features

1. **Auth** - Registro/login con email+password y OAuth (Google/Apple)
2. **Partidos** - Registrar partidos a 3 sets (games 1-6, sin puntos por game)
3. **Amigos** - Agregar y eliminar amigos
4. **Ranking individual** - % de victorias por jugador
5. **Ranking por pareja** - % de victorias por combinacion de 2 jugadores
6. **Armado de parejas** - Dados 4 jugadores, armar 2 parejas al azar

## Estructura del Monorepo

```
paddel-app/
├── apps/
│   ├── mobile/                         # React Native (Expo) con DDD
│   │   └── src/
│   │       ├── features/
│   │       │   ├── auth/
│   │       │   ├── match/
│   │       │   ├── friend/
│   │       │   ├── ranking/
│   │       │   └── team-generator/
│   │       ├── shared/                 # UI compartido, hooks globales, navigation
│   │       └── app/                    # Entry point, providers
│   │
│   └── api/                            # NestJS modular
│       ├── src/
│       │   ├── auth/
│       │   ├── users/
│       │   ├── matches/
│       │   ├── friends/
│       │   ├── rankings/
│       │   └── team-generator/
│       └── prisma/
│
├── packages/
│   └── shared/                         # Types + Zod schemas compartidos
├── turbo.json
└── package.json
```

## DDD por Feature (Mobile)

Cada feature tiene 4 capas con su Entity, Model, Mapper y Service:

```
features/match/
├── domain/
│   └── Match.entity.ts          # Entidad de dominio (pura, sin dependencias externas)
├── infrastructure/
│   ├── Match.model.ts           # Tipo exacto de la API response
│   ├── Match.mapper.ts          # Convierte Model -> Entity
│   └── Match.service.ts         # Servicio tipado, promete devolver Entity
├── application/
│   └── useMatches.ts            # Hook / use case
└── presentation/
    ├── MatchScreen.tsx
    └── MatchCard.tsx
```

### Flujo de datos

```
API Response -> Model (tipo crudo) -> Mapper.toDomain() -> Entity (tipo limpio)
                                                               |
                                                         Presentation usa esto
```

### Regla de dependencias

| Capa | Contiene | Conoce |
|---|---|---|
| domain/ | Entity, interfaces (contratos) | Solo a si mismo |
| infrastructure/ | Model, Mapper, Service | Domain + API externa |
| application/ | Hooks / use cases | Domain + Infrastructure |
| presentation/ | Screens, components | Application (hooks) |

El dominio es puro. El mapper va en infrastructure porque importa tanto Model (infra) como Entity (domain).

## Modelo de Datos (Prisma)

```prisma
model User {
  id            String   @id @default(uuid())
  email         String   @unique
  name          String
  avatarUrl     String?
  passwordHash  String?
  createdAt     DateTime @default(now())

  sentRequests     Friendship[] @relation("sender")
  receivedRequests Friendship[] @relation("receiver")
  matchPlayers     MatchPlayer[]
}

model Friendship {
  id         String   @id @default(uuid())
  senderId   String
  receiverId String
  createdAt  DateTime @default(now())

  sender   User @relation("sender", fields: [senderId], references: [id])
  receiver User @relation("receiver", fields: [receiverId], references: [id])

  @@unique([senderId, receiverId])
}

model Match {
  id          String   @id @default(uuid())
  createdAt   DateTime @default(now())
  createdById String

  set1TeamOne  Int
  set1TeamTwo  Int
  set2TeamOne  Int
  set2TeamTwo  Int
  set3TeamOne  Int?
  set3TeamTwo  Int?
  winnerTeam   Int

  players      MatchPlayer[]
}

model MatchPlayer {
  id       String @id @default(uuid())
  matchId  String
  userId   String
  team     Int

  match Match @relation(fields: [matchId], references: [id])
  user  User  @relation(fields: [userId], references: [id])

  @@unique([matchId, userId])
}
```

4 tablas: User, Friendship, Match, MatchPlayer (tabla intermedia para flexibilidad en queries).
