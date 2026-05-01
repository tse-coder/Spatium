# Phase 3 — Notification System

## Goal
Social notifications are created automatically when key events happen — friend requests,
acceptances, and memory posts. Users receive push notifications and see an in-app feed.

---

## Notification types

| Type             | Triggered by                          | Recipient      | ref_id points to  |
|------------------|---------------------------------------|----------------|-------------------|
| friend_request   | sendFriendRequest()                   | addressee      | friendship.id     |
| friend_accepted  | acceptFriendRequest()                 | requester      | friendship.id     |
| memory_posted    | createMemory() with friends/public    | all friends    | memory.id         |
| memory_nearby    | createMemory() public (opt-in)        | nearby users   | memory.id         |

---

## Tasks and acceptance criteria

### 1. Types — `/types/notification.ts`

```ts
export type NotificationType =
  | 'friend_request'
  | 'friend_accepted'
  | 'memory_posted'
  | 'memory_nearby';

export interface Notification {
  id: string;
  recipient_id: string;
  sender_id?: string;
  type: NotificationType;
  ref_id?: string;
  read: boolean;
  created_at: string;
}

// Enriched for display
export interface NotificationWithMeta extends Notification {
  sender?: User;
  memory?: Pick<Memory, 'id' | 'title' | 'location_name'>;
}
```

---

### 2. notificationService.ts — `/features/notifications/notificationService.ts`

- `createNotification(payload)` — single insert
- `createNotificationsForFriends(senderId, memoryId, friendIds)` — **batch insert only**, never loop
- `getNotifications(userId)` — returns all notifications for user, ordered by created_at desc, joined with sender user data
- `markAllRead(userId)` — updates all unread notifications for user
- `markOneRead(notificationId)` — updates single notification

**Batch insert pattern (never one-by-one):**
```ts
const rows = friendIds.map(friendId => ({
  recipient_id: friendId,
  sender_id: senderId,
  type: 'memory_posted',
  ref_id: memoryId,
  read: false,
}));
await supabase.from('notifications').insert(rows);
```

---

### 3. Wire notifications into friend system (update Phase 2 services)

In `friendService.ts`:
- After `sendFriendRequest()` succeeds → call `createNotification({ type: 'friend_request', ... })`
- After `acceptFriendRequest()` succeeds → call `createNotification({ type: 'friend_accepted', ... })`

In `memoryService.ts` (placeholder hook for Phase 4):
- After `createMemory()` with visibility friends/public → call `createNotificationsForFriends()`

---

### 4. notificationStore.ts — `/features/notifications/notificationStore.ts`

```ts
interface NotificationStore {
  notifications: NotificationWithMeta[];
  unreadCount: number;
  loading: boolean;
  setNotifications: (n: NotificationWithMeta[]) => void;
  markAllRead: () => void;
  addNotification: (n: NotificationWithMeta) => void; // used by Realtime
}
```

---

### 5. Supabase Realtime subscription

In `useNotifications.ts`:
- Subscribe to `notifications` table filtered by `recipient_id = currentUserId`
- On INSERT event → call `store.addNotification()` and increment unread count
- Unsubscribe on component unmount

```ts
supabase
  .channel('notifications')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'notifications',
    filter: `recipient_id=eq.${userId}`,
  }, (payload) => {
    store.addNotification(payload.new as NotificationWithMeta);
  })
  .subscribe();
```

---

### 6. Push notifications — Expo Notifications setup

- Request push permission on app load (after auth)
- Get Expo push token and store in `users.notification_prefs` (or a separate `push_tokens` table)
- Send push via Expo Push API from a Supabase Edge Function (do not send from client)
- Push payload should include: title, body, data.type, data.ref_id

Edge function trigger points:
- On `friend_request` notification insert → send push to recipient
- On `friend_accepted` notification insert → send push to recipient
- On `memory_posted` notification insert → send push to recipient

---

### 7. In-app notification center screen

- Route: accessible from tab bar badge or profile
- Groups notifications by day (Today, Yesterday, Earlier)
- Each row shows:
  - Sender avatar
  - Action text (e.g. "Alex wants to be your friend")
  - Memory thumbnail if type = memory_posted
  - Relative timestamp (e.g. "2 hours ago")
  - Unread rows have a subtle highlight
- On screen open → call `markAllRead()`
- Friend request rows have Accept / Decline inline buttons
- Tapping a memory notification navigates to that memory

---

### 8. Unread badge on tab bar

- Show numeric badge on notifications tab icon when `unreadCount > 0`
- Badge updates in real time via Realtime subscription

---

## Definition of done

- [ ] Sending a friend request creates a notification for the recipient
- [ ] Accepting a friend request creates a notification for the original requester
- [ ] Posting a friends/public memory creates notifications for all friends (batch)
- [ ] Realtime subscription delivers new notifications without refresh
- [ ] Push notification received on device for friend_request and friend_accepted
- [ ] In-app notification center groups by day and marks all read on open
- [ ] Unread badge reflects live unread count
- [ ] All TypeScript compiles with no errors