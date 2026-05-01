# Phase 1 — Authentication

## Goal

Users can sign up, log in, log out, and have their session restored on app relaunch.
A user profile row is auto-created in the `users` table on sign up.

---

## Tasks and acceptance criteria

### 1. Supabase client singleton — `/lib/supabase.ts`

- Exports a single `supabase` client instance
- Uses `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` from env
- Uses `AsyncStorage` for session persistence

```ts
// Expected export shape
export const supabase = createClient(url, key, { auth: { storage: AsyncStorage } });
```

---

### 2. Types — `/types/user.ts`

- `User` interface matches the `users` table exactly
- `AuthSession` type wrapping Supabase session

```ts
export interface User {
  id: string;
  username: string;
  email: string;
  avatar_url?: string;
  bio?: string;
  notification_prefs: Record<string, boolean>;
  created_at: string;
}
```

---

### 3. authService.ts — `/features/auth/authService.ts`

Four functions, all return typed results with error handling:

- `signUp(email, password, username)` — creates auth user + inserts `users` row
- `signIn(email, password)` — returns session
- `signOut()` — clears session
- `getSession()` — returns current session or null
- `googleOAuth(redirectTo)` — starts Google sign-in with a mobile-safe redirect

All functions catch Supabase errors and return `{ data, error }` shape.

---

### 4. authStore.ts — `/features/auth/authStore.ts`

Zustand store with:

```ts
interface AuthStore {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}
```

---

### 5. useAuth.ts — `/features/auth/useAuth.ts`

Hook that:

- Exposes store state
- Provides `login`, `register`, `logout` methods
- Handles loading and error state automatically

---

### 6. Sign up screen — `/app/(auth)/signup.tsx`

- Fields: username, email, password, confirm password
- Validation: all fields required, passwords must match, username min 3 chars
- On success: redirect to `/(tabs)/map`
- On error: show inline error message
- Link to login screen

---

### 7. Login screen — `/app/(auth)/login.tsx`

- Fields: email, password
- Google OAuth button: starts sign-in via Supabase and returns to the app
- On success: redirect to `/(tabs)/map`
- On error: show inline error message
- Link to sign up screen

---

### 8. Auth routing

- Unauthenticated users are redirected to `/login` from any protected route
- Authenticated users landing on `/login` or `/signup` are redirected to `/(tabs)/map`
- Use Expo Router's `useSegments` + `useRouter` for redirect logic
- Session restored from AsyncStorage on app load before any redirect decision

---

### 9. User profile row auto-creation

Two acceptable approaches (discuss with developer before implementing):

**Option A — Supabase Database Function (preferred)**
Create a Postgres function triggered on `auth.users` insert that inserts into `public.users`.

**Option B — Client-side**
Call `authService` to insert into `users` table immediately after successful signUp.

---

### 10. Basic profile screen — `/app/(tabs)/profile.tsx`

- Shows current user's avatar (placeholder if none), username, bio
- Sign out button that calls `useAuth().logout()`
- No editing yet — that comes in a later phase

---

## Definition of done

- [ ] User can sign up with email + password + username
- [ ] User can sign in with Google OAuth
- [ ] User can log in and is redirected to map
- [ ] Session persists across app restarts
- [ ] Unauthenticated users cannot access map or any tab
- [ ] User row exists in `users` table after sign up
- [ ] Sign out clears session and redirects to login
- [ ] All TypeScript compiles with no errors
- [ ] No hardcoded credentials anywhere
