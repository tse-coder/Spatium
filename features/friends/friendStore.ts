import create from 'zustand/index.js';

import { FriendshipWithUser } from '@/types/friendship';

interface FriendStore {
  friends: FriendshipWithUser[];
  pendingRequests: FriendshipWithUser[];
  loading: boolean;
  error: string | null;
  setFriends: (friends: FriendshipWithUser[]) => void;
  setPendingRequests: (requests: FriendshipWithUser[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  friends: [],
  pendingRequests: [],
  loading: false,
  error: null,
};

export const useFriendStore = create<FriendStore>((set) => ({
  ...initialState,
  setFriends: (friends) => set({ friends }),
  setPendingRequests: (pendingRequests) => set({ pendingRequests }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
