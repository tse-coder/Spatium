import { Session } from '@supabase/supabase-js';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar_url?: string;
  bio?: string;
  notification_prefs: Record<string, boolean>;
  created_at: string;
}

export type AuthSession = Session | null;
