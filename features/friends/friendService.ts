import { supabase } from '@/lib/supabase';
import { Friendship, FriendshipWithUser } from '@/types/friendship';
import { User } from '@/types/user';

type ServiceResult<T> = {
  data: T | null;
  error: string | null;
};

type SearchResult = {
  user: User;
  relationship: 'none' | 'pending_sent' | 'pending_received' | 'friends' | 'blocked';
};

const getCurrentUserId = async () => {
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return data.user?.id ?? null;
};

const asError = (error: unknown) =>
  error instanceof Error ? error.message : 'An unexpected error occurred.';

const fetchFriendshipUser = async (friendship: Friendship): Promise<User | null> => {
  const currentUserId = await getCurrentUserId();
  if (!currentUserId) {
    return null;
  }

  const friendId =
    friendship.requester_id === currentUserId ? friendship.addressee_id : friendship.requester_id;
  const { data, error } = await supabase.from('users').select('*').eq('id', friendId).single();

  if (error) {
    return null;
  }

  return data as User;
};

export const sendFriendRequest = async (
  addresseeId: string
): Promise<ServiceResult<Friendship>> => {
  try {
    const currentUserId = await getCurrentUserId();

    if (!currentUserId) {
      return { data: null, error: 'You must be signed in to send a friend request.' };
    }

    const { data, error } = await supabase
      .from('friendships')
      .insert({
        requester_id: currentUserId,
        addressee_id: addresseeId,
        status: 'pending',
      })
      .select('*')
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as Friendship, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const acceptFriendRequest = async (
  friendshipId: string
): Promise<ServiceResult<Friendship>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .update({ status: 'accepted', updated_at: new Date().toISOString() })
      .eq('id', friendshipId)
      .select('*')
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as Friendship, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const declineFriendRequest = async (
  friendshipId: string
): Promise<ServiceResult<Friendship>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .update({ status: 'declined', updated_at: new Date().toISOString() })
      .eq('id', friendshipId)
      .select('*')
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as Friendship, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const blockUser = async (friendshipId: string): Promise<ServiceResult<Friendship>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .update({ status: 'blocked', updated_at: new Date().toISOString() })
      .eq('id', friendshipId)
      .select('*')
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as Friendship, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const getFriends = async (userId: string): Promise<ServiceResult<FriendshipWithUser[]>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .select('*')
      .or(`requester_id.eq.${userId},addressee_id.eq.${userId}`)
      .eq('status', 'accepted');

    if (error) {
      return { data: null, error: error.message };
    }

    const enriched = await Promise.all(
      (data ?? []).map(async (friendship) => {
        const friend = await fetchFriendshipUser(friendship as Friendship);
        return friend ? { ...(friendship as Friendship), friend } : null;
      })
    );

    return { data: enriched.filter(Boolean) as FriendshipWithUser[], error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const getPendingRequests = async (
  userId: string
): Promise<ServiceResult<FriendshipWithUser[]>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .select('*')
      .eq('addressee_id', userId)
      .eq('status', 'pending');

    if (error) {
      return { data: null, error: error.message };
    }

    const enriched = await Promise.all(
      (data ?? []).map(async (friendship) => {
        const friend = await fetchFriendshipUser(friendship as Friendship);
        return friend ? { ...(friendship as Friendship), friend } : null;
      })
    );

    return { data: enriched.filter(Boolean) as FriendshipWithUser[], error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const getSentRequests = async (userId: string): Promise<ServiceResult<Friendship[]>> => {
  try {
    const { data, error } = await supabase
      .from('friendships')
      .select('*')
      .eq('requester_id', userId)
      .eq('status', 'pending');

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: (data ?? []) as Friendship[], error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const searchUsers = async (query: string): Promise<ServiceResult<SearchResult[]>> => {
  try {
    const currentUserId = await getCurrentUserId();

    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .ilike('username', `%${query.trim()}%`)
      .limit(20);

    if (error) {
      return { data: null, error: error.message };
    }

    const { data: friendships } = currentUserId
      ? await supabase
          .from('friendships')
          .select('*')
          .or(`requester_id.eq.${currentUserId},addressee_id.eq.${currentUserId}`)
      : { data: [] as Friendship[] };

    const relationshipByUserId = new Map<string, SearchResult['relationship']>();

    for (const friendship of friendships ?? []) {
      const otherUserId =
        friendship.requester_id === currentUserId
          ? friendship.addressee_id
          : friendship.requester_id;
      if (friendship.status === 'accepted') {
        relationshipByUserId.set(otherUserId, 'friends');
      } else if (friendship.status === 'pending') {
        relationshipByUserId.set(
          friendship.requester_id === currentUserId
            ? friendship.addressee_id
            : friendship.requester_id,
          friendship.requester_id === currentUserId ? 'pending_sent' : 'pending_received'
        );
      } else if (friendship.status === 'blocked') {
        relationshipByUserId.set(otherUserId, 'blocked');
      }
    }

    const results = (users ?? [])
      .filter((user) => user.id !== currentUserId)
      .map((user) => ({
        user: user as User,
        relationship: relationshipByUserId.get(user.id) ?? 'none',
      }));

    return { data: results, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};
