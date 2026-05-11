export type FriendshipStatus = 'pending' | 'accepted' | 'declined' | 'blocked';

import type { User } from './user';

export interface Friendship {
  id: string;
  requester_id: string;
  addressee_id: string;
  status: FriendshipStatus;
  created_at: string;
  updated_at: string;
}

export interface FriendshipWithUser extends Friendship {
  friend: User;
}
