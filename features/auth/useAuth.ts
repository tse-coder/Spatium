import { useCallback } from 'react';

import { supabase } from '@/lib/supabase';

import {
  googleOAuth,
  getCurrentUserProfile,
  getSession,
  signIn,
  signOut,
  signUp,
} from './authService';
import { useFeatureAuthStore } from './authStore';

const isEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

export const useAuth = () => {
  const user = useFeatureAuthStore((state) => state.user);
  const session = useFeatureAuthStore((state) => state.session);
  const loading = useFeatureAuthStore((state) => state.loading);
  const error = useFeatureAuthStore((state) => state.error);
  const setUser = useFeatureAuthStore((state) => state.setUser);
  const setSession = useFeatureAuthStore((state) => state.setSession);
  const setLoading = useFeatureAuthStore((state) => state.setLoading);
  const setError = useFeatureAuthStore((state) => state.setError);

  const syncProfile = useCallback(async () => {
    const profileResult = await getCurrentUserProfile();

    if (profileResult.error) {
      setError(profileResult.error);
      return;
    }

    setUser(profileResult.data);
  }, [setError, setUser]);

  const initializeAuth = useCallback(async () => {
    setLoading(true);

    const sessionResult = await getSession();

    if (sessionResult.error) {
      setError(sessionResult.error);
      setLoading(false);
      return;
    }

    setSession(sessionResult.data);

    if (sessionResult.data) {
      await syncProfile();
    } else {
      setUser(null);
      setError(null);
    }

    setLoading(false);

    const { data } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);

      if (nextSession) {
        await syncProfile();
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [setError, setLoading, setSession, setUser, syncProfile]);

  const login = useCallback(
    async (email: string, password: string) => {
      const normalizedEmail = email.trim().toLowerCase();

      if (!normalizedEmail || !password) {
        setError('Email and password are required.');
        return false;
      }

      if (!isEmail(normalizedEmail)) {
        setError('Please enter a valid email address.');
        return false;
      }

      setLoading(true);
      setError(null);

      const result = await signIn(normalizedEmail, password);

      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      const session = result.data ?? (await getSession()).data;

      if (!session) {
        setError('Login completed but no session was returned.');
        setLoading(false);
        return false;
      }

      console.log('[useAuth] login: setting session', session);
      setSession(session);
      await syncProfile();
      setLoading(false);
      return true;
    },
    [setError, setLoading, setSession, syncProfile]
  );

  const register = useCallback(
    async (username: string, email: string, password: string, confirmPassword: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedUsername = username.trim();

      if (!normalizedUsername || !normalizedEmail || !password || !confirmPassword) {
        setError('Username, email, password, and confirm password are required.');
        return false;
      }

      if (normalizedUsername.length < 3) {
        setError('Username must be at least 3 characters.');
        return false;
      }

      if (!isEmail(normalizedEmail)) {
        setError('Please enter a valid email address.');
        return false;
      }

      if (password !== confirmPassword) {
        setError('Password and confirm password do not match.');
        return false;
      }

      setLoading(true);
      setError(null);

      const result = await signUp(normalizedEmail, password, normalizedUsername);

      if (result.error) {
        setError(result.error);
        setLoading(false);
        return false;
      }

      if (!result.data) {
        setError('Account created. Check your email to verify your account before signing in.');
        setLoading(false);
        return true;
      }

      console.log('[useAuth] register: setting session', result.data);
      setSession(result.data);
      await syncProfile();
      setLoading(false);
      return true;
    },
    [setError, setLoading, setSession, syncProfile]
  );

  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await signOut();

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return false;
    }

    setSession(null);
    setUser(null);
    setLoading(false);
    return true;
  }, [setError, setLoading, setSession, setUser]);

  const loginWithGoogle = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await googleOAuth();

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return false;
    }

    if (result.data) {
      console.log('[useAuth] loginWithGoogle: setting session', result.data);
      setSession(result.data);
      await syncProfile();
    }
    setLoading(false);
    return true;
  }, [setError, setLoading, setSession, syncProfile]);

  return {
    user,
    session,
    loading,
    error,
    initializeAuth,
    login,
    loginWithGoogle,
    register,
    logout,
    setError,
  };
};
