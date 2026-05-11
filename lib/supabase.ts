import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Set a Supabase URL and anon key.');
}

const isReactNative =
  Platform.OS !== 'web' &&
  typeof navigator !== 'undefined' &&
  (navigator as any).product === 'ReactNative';
const isWeb = Platform.OS === 'web';

type StorageLike = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    async getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    async setItem(key: string, value: string) {
      map.set(key, value);
    },
    async removeItem(key: string) {
      map.delete(key);
    },
  };
}

let storage: StorageLike | undefined;

if (isReactNative) {
  try {
    // Use require to avoid importing native module in Node environments
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    storage = AsyncStorage as StorageLike;
  } catch (e) {
    storage = createMemoryStorage();
  }
} else if (isWeb && typeof window !== 'undefined' && window.localStorage) {
  storage = {
    async getItem(key) {
      return window.localStorage.getItem(key);
    },
    async setItem(key, value) {
      window.localStorage.setItem(key, value);
    },
    async removeItem(key) {
      window.localStorage.removeItem(key);
    },
  };
} else {
  storage = createMemoryStorage();
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // auth.storage can be undefined or a storage-like object. Cast to any
    // because @supabase/supabase-js types expect Browser-like Storage.
    storage: (storage as any) || undefined,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
