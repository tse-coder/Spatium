import { Session } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';

type AuthState = {
  session: Session | null;
  isLoading: boolean;
};

type AuthListener = () => void;

const authState: AuthState = {
  session: null,
  isLoading: true,
};

const listeners = new Set<AuthListener>();

const emitChange = () => {
  for (const listener of listeners) {
    listener();
  }
};

const setAuthState = (nextState: Partial<AuthState>) => {
  authState.session = nextState.session ?? authState.session;
  authState.isLoading = nextState.isLoading ?? authState.isLoading;
  emitChange();
};

export const authStore = {
  getState: () => authState,
  setSession: (session: Session | null) => setAuthState({ session }),
  setIsLoading: (isLoading: boolean) => setAuthState({ isLoading }),
  subscribe: (listener: AuthListener) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },
};

export function useAuthStore<T>(selector: (state: AuthState) => T) {
  return useSyncExternalStore(authStore.subscribe, () => selector(authStore.getState()));
}
