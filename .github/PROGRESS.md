# Spatium — Progress Tracker

The agent updates this file after every completed task.
Check boxes as tasks are completed. Never delete rows — mark them done.

---

## Current focus: Phase 2 — Friend System

---

## Phase 1 — Authentication

> Branch: `phase/1-auth`

- [x] Supabase project created and credentials added to `.env.local`
- [x] Supabase client singleton created at `/lib/supabase.ts`
- [x] TypeScript types created for `User` in `/types/user.ts`
- [x] `authService.ts` — signUp with email + password
- [x] `authService.ts` — signIn with email + password
- [x] `authService.ts` — signOut
- [x] `authService.ts` — getSession (restore on app load)
- [x] `authStore.ts` — Zustand store with user, session, loading, error
- [x] `useAuth.ts` — hook wrapping store + service
- [x] Sign up screen `/app/(auth)/signup.tsx`
- [x] Login screen `/app/(auth)/login.tsx`
- [x] Google OAuth sign-in button and flow
- [x] Auth redirect logic — unauthenticated users land on login
- [x] Auth redirect logic — authenticated users land on map tab
- [x] User profile row auto-created in `users` table on sign up (via Supabase function or trigger)
- [x] Basic profile screen `/app/(tabs)/profile.tsx` — shows username + avatar

## Phase 2 — Friend System

> Branch: `phase/2-friends`

- [x] TypeScript types for `Friendship` in `/types/friendship.ts`
- [x] `friendService.ts` — sendFriendRequest(addresseeId)
- [x] `friendService.ts` — acceptFriendRequest(friendshipId)
- [x] `friendService.ts` — declineFriendRequest(friendshipId)
- [x] `friendService.ts` — getFriends() — bidirectional query
- [x] `friendService.ts` — getPendingRequests() — incoming only
- [x] `friendStore.ts` — Zustand store with friends list + pending requests
- [x] `useFriends.ts` — hook
- [ ] Search screen — find users by username
- [ ] Friend request UI — send button on user profile
- [ ] Pending requests screen — accept / decline UI
- [ ] Friends list screen
- [ ] RLS policies — users can only see their own friendships

---

## Phase 2 — Friend System

> Branch: `phase/2-friends`

- [ ] TypeScript types for `Friendship` in `/types/friendship.ts`
- [ ] `friendService.ts` — sendFriendRequest(addresseeId)
- [ ] `friendService.ts` — acceptFriendRequest(friendshipId)
- [ ] `friendService.ts` — declineFriendRequest(friendshipId)
- [ ] `friendService.ts` — getFriends() — bidirectional query
- [ ] `friendService.ts` — getPendingRequests() — incoming only
- [ ] `friendStore.ts` — Zustand store with friends list + pending requests
- [ ] `useFriends.ts` — hook
- [ ] Search screen — find users by username
- [ ] Friend request UI — send button on user profile
- [ ] Pending requests screen — accept / decline UI
- [ ] Friends list screen
- [ ] RLS policies — users can only see their own friendships

---

## Phase 3 — Notification System

> Branch: `phase/3-notifications`

- [ ] TypeScript types for `Notification` in `/types/notification.ts`
- [ ] `notificationService.ts` — createNotification(type, recipientId, senderId, refId)
- [ ] `notificationService.ts` — markAllRead(userId)
- [ ] `notificationService.ts` — getNotifications(userId)
- [ ] Notification triggers wired to friend system:
  - [ ] friend_request — created when sendFriendRequest() is called
  - [ ] friend_accepted — created when acceptFriendRequest() is called
- [ ] Notification triggers wired to memory system (placeholder — connects in Phase 4):
  - [ ] memory_posted — batch insert for all friends when memory is created
- [ ] `notificationStore.ts` — Zustand store with notifications list + unread count
- [ ] Supabase Realtime subscription — live updates on `notifications` table
- [ ] Push notification setup via Expo Notifications
- [ ] In-app notification center screen — grouped by day, avatar + action text
- [ ] Mark all as read on open
- [ ] Unread badge on tab bar icon

---

## Phase 4 — Memory + MemoryBlock CRUD

> Branch: `phase/4-memories`

- [ ] TypeScript types for `Memory` and `MemoryBlock` in `/types/memory.ts`
- [ ] `memoryService.ts` — createMemory(data)
- [ ] `memoryService.ts` — getMemory(id)
- [ ] `memoryService.ts` — updateMemory(id, data)
- [ ] `memoryService.ts` — deleteMemory(id)
- [ ] `memoryService.ts` — getMemoriesForUser(userId)
- [ ] `memoryService.ts` — createMemoryBlock(memoryId, block)
- [ ] `memoryService.ts` — updateMemoryBlock(id, data)
- [ ] `memoryService.ts` — deleteMemoryBlock(id)
- [ ] `memoryStore.ts` — Zustand store
- [ ] Memory detail screen `/app/memory/[id].tsx`
- [ ] New memory screen — title, location, visibility selector
- [ ] MemoryBlock list — ordered rendering within a memory
- [ ] RLS policies — private memories visible to owner only, friends-only to accepted friends, public to all

---

## Phase 5 — Map Integration

> Branch: `phase/5-map`

- [ ] Mapbox token added to `.env.local`
- [ ] `@rnmapbox/maps` installed and configured
- [ ] Map screen `/app/(tabs)/map.tsx` — full screen Mapbox map
- [ ] Memory pins rendered as SymbolLayer via ShapeSource
- [ ] Pin clustering for dense areas
- [ ] Long-press on map to drop new memory pin (opens new memory screen pre-filled with coordinates)
- [ ] Tap a pin — opens memory preview bottom sheet
- [ ] Tap cluster — zooms in
- [ ] Custom map style applied via Mapbox Studio token
- [ ] Only show pins the user has permission to see (respects visibility model)

---

## Phase 6 — Privacy & Visibility

> Branch: `phase/6-privacy`

- [ ] Visibility selector component (private / friends / public)
- [ ] Visibility can be changed after posting — update screen
- [ ] RLS policies audited and tested for all three visibility levels
- [ ] Map only queries memories the user is allowed to see
- [ ] Friends-only memories hidden from non-friends in all queries

---

## Phase 7 — Rich Text Editor

> Branch: `phase/7-editor`

- [ ] Lexical installed and configured for React Native
- [ ] Editor renders inside memory detail view
- [ ] Supported formatting: bold, italic, H2, H3, paragraph breaks
- [ ] Image embed — renders associated MemoryBlock image inline
- [ ] Audio embed — renders inline audio player
- [ ] Editor state saved as JSON to `memory_blocks.content`
- [ ] Read-only render mode for viewing memories

---

## Phase 8 — Media Upload

> Branch: `phase/8-media`

- [ ] Supabase Storage bucket created for media
- [ ] Image picker integrated (Expo ImagePicker)
- [ ] Image upload to Supabase Storage — returns URL stored in `memory_blocks.media_url`
- [ ] Video upload support
- [ ] Voice note recording (Expo Audio)
- [ ] Voice note upload to Supabase Storage
- [ ] Upload progress indicator in UI
- [ ] Media size validation before upload (`MAX_MEDIA_SIZE_MB` constant)

---

## Phase 9 — Journeys

> Branch: `phase/9-journeys`

- [ ] TypeScript types for `Journey` in `/types/journey.ts`
- [ ] `journeyService.ts` — createJourney, getJourney, updateJourney, deleteJourney
- [ ] `journeyService.ts` — addMemoryToJourney(memoryId, journeyId)
- [ ] `journeyService.ts` — getMemoriesForJourney(journeyId) — ordered by captured_at
- [ ] `journeyStore.ts` — Zustand store
- [ ] Journey detail screen `/app/journey/[id].tsx`
- [ ] Journey replay — animate pin trail on map in captured_at order
- [ ] Journey visibility selector (private / friends / public)
- [ ] "Seal as Journey" prompt after a trip (smart suggestion based on clustered pins)

---

## Phase 10 — Retention Features

> Branch: `phase/10-retention`

- [ ] On This Day — query memories with matching month/day, trigger notification
- [ ] On This Day notification — rich push with media thumbnail
- [ ] Memory anniversary notifications — 1 year, 2 year etc.
- [ ] Milestone detection — 10 memories, 50 memories, first journey etc.
- [ ] Collaborative maps — shared journey with multiple contributors
- [ ] Year in Review — auto-generate annual recap (pins, km, countries)
- [ ] Year in Review shareable image/video export
- [ ] Re-engagement nudge — gentle push after 3 weeks of inactivity

---

## Blocked tasks

_None currently. Agent adds notes here when a task is blocked._
