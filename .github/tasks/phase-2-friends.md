# Phase 2 — Friend System

## Goal
Users can search for other users, send friend requests, accept or decline them,
and view their friends list. The friendship model is bidirectional.

---

## Tasks and acceptance criteria

### 1. Types — `/types/friendship.ts`

```ts
export type FriendshipStatus = 'pending' | 'accepted' | 'declined' | 'blocked';

export interface Friendship {
  id: string;
  requester_id: string;
  addressee_id: string;
  status: FriendshipStatus;
  created_at: string;
  updated_at: string;
}

// Enriched type for display (joined with user data)
export interface FriendshipWithUser extends Friendship {
  friend: User; // the other person in the relationship
}
```

---

### 2. friendService.ts — `/features/friends/friendService.ts`

- `sendFriendRequest(addresseeId: string)` — creates Friendship row with status = pending
- `acceptFriendRequest(friendshipId: string)` — updates status to accepted
- `declineFriendRequest(friendshipId: string)` — updates status to declined
- `blockUser(friendshipId: string)` — updates status to blocked
- `getFriends(userId: string)` — returns all accepted friendships (both directions)
- `getPendingRequests(userId: string)` — returns pending where addressee_id = userId
- `getSentRequests(userId: string)` — returns pending where requester_id = userId
- `searchUsers(query: string)` — search by username, exclude current user and existing friends

**Bidirectional query pattern for getFriends:**
```ts
// Always query both directions
.or(`requester_id.eq.${userId},addressee_id.eq.${userId}`)
.eq('status', 'accepted')
```

---

### 3. friendStore.ts — `/features/friends/friendStore.ts`

```ts
interface FriendStore {
  friends: FriendshipWithUser[];
  pendingRequests: FriendshipWithUser[];
  loading: boolean;
  error: string | null;
  setFriends: (friends: FriendshipWithUser[]) => void;
  setPendingRequests: (requests: FriendshipWithUser[]) => void;
}
```

---

### 4. useFriends.ts — `/features/friends/useFriends.ts`
Hook exposing store + service methods with loading/error handling.

---

### 5. User search screen
- Search input — queries `searchUsers()` on each keystroke (debounced 300ms)
- Results list — shows avatar, username
- Each result shows correct CTA based on relationship state:
  - No relationship → "Add Friend" button
  - Pending sent → "Pending" (disabled)
  - Pending received → "Respond" (links to requests screen)
  - Already friends → "Friends" (disabled)

---

### 6. Pending requests screen
- Lists all incoming friend requests
- Each row: sender avatar, username, Accept + Decline buttons
- Accept calls `acceptFriendRequest()` and removes row
- Decline calls `declineFriendRequest()` and removes row

---

### 7. Friends list screen
- Lists all accepted friends
- Shows avatar + username
- Tapping a friend opens their profile (read-only for now)

---

### 8. RLS policies
- Users can only read friendships where they are requester or addressee
- Users can only update friendships where they are the addressee (for accept/decline)
- Users can only insert friendships where they are the requester
- Users cannot update status from declined back to pending (cooldown enforced client-side, 7 days)

---

## Definition of done

- [ ] User A can send a friend request to User B
- [ ] User B sees the request in their pending list
- [ ] User B can accept — both users now appear in each other's friends list
- [ ] User B can decline — no notification sent to User A
- [ ] `getFriends()` returns correct results regardless of who sent the request
- [ ] Blocked users do not appear in search results
- [ ] All TypeScript compiles with no errors