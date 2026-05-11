import { useCallback } from 'react';

import {
  acceptFriendRequest,
  blockUser,
  declineFriendRequest,
  getFriends,
  getPendingRequests,
  getSentRequests,
  searchUsers,
  sendFriendRequest,
} from './friendService';
import { useFriendStore } from './friendStore';

export const useFriends = () => {
  const friends = useFriendStore((state) => state.friends);
  const pendingRequests = useFriendStore((state) => state.pendingRequests);
  const loading = useFriendStore((state) => state.loading);
  const error = useFriendStore((state) => state.error);
  const setFriends = useFriendStore((state) => state.setFriends);
  const setPendingRequests = useFriendStore((state) => state.setPendingRequests);
  const setLoading = useFriendStore((state) => state.setLoading);
  const setError = useFriendStore((state) => state.setError);

  const loadFriends = useCallback(
    async (userId: string) => {
      setLoading(true);
      setError(null);

      const result = await getFriends(userId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setFriends(result.data ?? []);
      setLoading(false);
      return true;
    },
    [setError, setFriends, setLoading]
  );

  const loadPendingRequests = useCallback(
    async (userId: string) => {
      setLoading(true);
      setError(null);

      const result = await getPendingRequests(userId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setPendingRequests(result.data ?? []);
      setLoading(false);
      return true;
    },
    [setError, setLoading, setPendingRequests]
  );

  const addFriend = useCallback(
    async (addresseeId: string) => {
      setLoading(true);
      setError(null);

      const result = await sendFriendRequest(addresseeId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setLoading(false);
      return true;
    },
    [setError, setLoading]
  );

  const acceptRequest = useCallback(
    async (friendshipId: string) => {
      setLoading(true);
      setError(null);

      const result = await acceptFriendRequest(friendshipId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setLoading(false);
      return true;
    },
    [setError, setLoading]
  );

  const declineRequest = useCallback(
    async (friendshipId: string) => {
      setLoading(true);
      setError(null);

      const result = await declineFriendRequest(friendshipId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setLoading(false);
      return true;
    },
    [setError, setLoading]
  );

  const blockFriendship = useCallback(
    async (friendshipId: string) => {
      setLoading(true);
      setError(null);

      const result = await blockUser(friendshipId);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      setLoading(false);
      return true;
    },
    [setError, setLoading]
  );

  return {
    friends,
    pendingRequests,
    loading,
    error,
    loadFriends,
    loadPendingRequests,
    loadPendingRequestsCount: getSentRequests,
    searchUsers,
    addFriend,
    acceptRequest,
    declineRequest,
    blockFriendship,
  };
};
