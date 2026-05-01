# Captionate — Project Context

Single source of truth for the entire project. The agent reads this every session.

---

## What this app is

Captionate lets users pin geo-tagged memories — photos, video, audio, and text — to a map.
Memories can be private, friends-only, or public. Friends follow each other and get notified
when new memories are pinned nearby or by people they follow.

---

## Tech stack

| Layer               | Choice                                      |
|---------------------|---------------------------------------------|
| Mobile framework    | React Native + Expo (managed workflow)      |
| Language            | TypeScript (strict mode)                    |
| Auth                | Supabase Auth                               |
| Database            | Supabase (Postgres + Row Level Security)    |
| Storage             | Supabase Storage (media uploads)            |
| Map                 | Mapbox via @rnmapbox/maps                   |
| Real-time           | Supabase Realtime                           |
| Push notifications  | Expo Notifications                          |
| Rich text editor    | Lexical                                     |
| State management    | Zustand                                     |
| Navigation          | Expo Router (file-based)                    |

---

## Folder structure

```
/app                        ← Expo Router screens (file-based routing)
  /(auth)
    login.tsx
    signup.tsx
  /(tabs)
    map.tsx
    memories.tsx
    profile.tsx
  /memory
    [id].tsx
  /journey
    [id].tsx

/features                   ← Feature modules (logic, hooks, stores)
  /auth
    authService.ts          ← Supabase auth calls
    authStore.ts            ← Zustand store
    useAuth.ts              ← Hook
  /friends
    friendService.ts
    friendStore.ts
    useFriends.ts
  /notifications
    notificationService.ts
    notificationStore.ts
    useNotifications.ts
  /memories
    memoryService.ts
    memoryStore.ts
    useMemories.ts
  /map
    mapService.ts
    useMap.ts
  /journeys
    journeyService.ts
    journeyStore.ts

/components                 ← Shared UI components
  /ui                       ← Primitives (Button, Input, Avatar, etc.)
  /memory                   ← Memory-specific components
  /map                      ← Map-specific components
  /notifications            ← Notification components

/types                      ← All TypeScript types and interfaces
  user.ts
  memory.ts
  notification.ts
  friendship.ts
  journey.ts

/lib                        ← Shared utilities and config
  supabase.ts               ← Supabase client singleton
  constants.ts
  utils.ts

/assets                     ← Images, fonts, icons
```

---

## Naming conventions

| Thing               | Convention         | Example                        |
|---------------------|--------------------|--------------------------------|
| Components          | PascalCase         | `MemoryCard.tsx`               |
| Functions / hooks   | camelCase          | `useMemories`, `fetchMemory`   |
| Zustand stores      | camelCase + Store  | `authStore`, `memoryStore`     |
| Types / interfaces  | PascalCase         | `Memory`, `MemoryBlock`        |
| DB table names      | snake_case         | `memories`, `memory_blocks`    |
| Files               | camelCase          | `memoryService.ts`             |
| Constants           | UPPER_SNAKE_CASE   | `MAX_MEDIA_SIZE_MB`            |

---

## Data models (Supabase schema)

### users
| Field              | Type        |
|--------------------|-------------|
| id                 | uuid (PK)   |
| username           | text        |
| email              | text        |
| avatar_url         | text?       |
| bio                | text?       |
| notification_prefs | jsonb       |
| created_at         | timestamptz |

### friendships
| Field         | Type        |
|---------------|-------------|
| id            | uuid (PK)   |
| requester_id  | uuid (FK)   |
| addressee_id  | uuid (FK)   |
| status        | enum: pending / accepted / declined / blocked |
| created_at    | timestamptz |
| updated_at    | timestamptz |

### memories
| Field         | Type        |
|---------------|-------------|
| id            | uuid (PK)   |
| user_id       | uuid (FK)   |
| title         | text?       |
| lat           | float8      |
| lng           | float8      |
| visibility    | enum: private / friends / public |
| location_name | text?       |
| captured_at   | timestamptz |
| created_at    | timestamptz |
| journey_id    | uuid? (FK)  |

### memory_blocks
| Field      | Type     |
|------------|----------|
| id         | uuid (PK)|
| memory_id  | uuid (FK)|
| type       | enum: text / image / video / audio |
| content    | text?    |
| media_url  | text?    |
| order      | int      |
| created_at | timestamptz |

### notifications
| Field        | Type     |
|--------------|----------|
| id           | uuid (PK)|
| recipient_id | uuid (FK)|
| sender_id    | uuid?    |
| type         | enum: friend_request / friend_accepted / memory_posted / memory_nearby |
| ref_id       | uuid?    |
| read         | boolean  |
| created_at   | timestamptz |

### journeys
| Field       | Type     |
|-------------|----------|
| id          | uuid (PK)|
| user_id     | uuid (FK)|
| title       | text     |
| description | text?    |
| visibility  | enum: private / friends / public |
| created_at  | timestamptz |

---

## Supabase conventions

- Always use the singleton client from `/lib/supabase.ts`
- All tables have Row Level Security enabled — never query with service role key on client
- Auth state is managed by Supabase session — sync to `authStore` on app load
- Use Supabase Realtime for live notification feed (subscribe to `notifications` table filtered by `recipient_id`)

---

## Environment variables

Stored in `.env.local`. Access via `expo-constants`:

```ts
import Constants from 'expo-constants';
const SUPABASE_URL = Constants.expoConfig?.extra?.supabaseUrl;
```

Required variables:
```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
EXPO_PUBLIC_MAPBOX_TOKEN=
```

---

## Key product decisions (do not change without developer approval)

- Friendship model is bidirectional — always query both requester_id and addressee_id
- Memory visibility can be changed after posting
- Notification batch inserts only — never one DB call per friend
- Lexical editor state stored as JSON in `memory_blocks.content`
- Map default style: muted/elegant via Mapbox Studio (token in env)
- Journey order determined by `captured_at` unless manually overridden