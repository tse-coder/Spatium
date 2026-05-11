import { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

import { supabase } from '@/lib/supabase';
import { User } from '@/types/user';

type ServiceResult<T> = {
  data: T | null;
  error: string | null;
};

const asError = (error: unknown) =>
  error instanceof Error ? error.message : 'An unexpected error occurred.';

WebBrowser.maybeCompleteAuthSession();

export const signUp = async (
  email: string,
  password: string,
  username: string
): Promise<ServiceResult<Session>> => {
  try {
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    if (signUpError) {
      console.log('[authService] signUp error:', signUpError.message);
      return { data: null, error: signUpError.message };
    }

    const userId = signUpData.user?.id;
    if (userId) {
      const { error: insertError } = await supabase.from('users').insert({
        id: userId,
        username,
        email,
      });

      if (insertError) {
        console.log('[authService] user insert error:', insertError.message);
        return { data: null, error: insertError.message };
      }
    }

    console.log('[authService] signUp success, session:', signUpData.session);
    return { data: signUpData.session ?? null, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const signIn = async (email: string, password: string): Promise<ServiceResult<Session>> => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      console.log('[authService] signIn error:', error.message);
      return { data: null, error: error.message };
    }

    console.log('[authService] signIn success, session:', data.session);
    return { data: data.session, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const signOut = async (): Promise<ServiceResult<true>> => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: true, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const getSession = async (): Promise<ServiceResult<Session>> => {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.log('[authService] getSession error:', error.message);
      return { data: null, error: error.message };
    }

    console.log('[authService] getSession result:', data.session);
    return { data: data.session, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const getCurrentUserProfile = async (): Promise<ServiceResult<User>> => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) {
      return { data: null, error: authError.message };
    }

    if (!user) {
      return { data: null, error: null };
    }

    const { data, error } = await supabase.from('users').select('*').eq('id', user.id).single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as User, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};

export const googleOAuth = async (): Promise<ServiceResult<Session>> => {
  try {
    const redirectTo =
      Platform.OS === 'web' && typeof window !== 'undefined'
        ? `${window.location.origin}/map`
        : Linking.createURL('/map');
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: true,
      },
    });

    if (error) {
      return { data: null, error: error.message };
    }

    if (!data?.url) {
      return { data: null, error: 'Google sign-in could not be started.' };
    }

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.location.assign(data.url);
      return { data: null, error: null };
    }

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

    if (result.type !== 'success') {
      return { data: null, error: 'Google sign-in was cancelled.' };
    }

    const sessionResult = await getSession();

    if (sessionResult.error) {
      return { data: null, error: sessionResult.error };
    }

    return { data: sessionResult.data, error: null };
  } catch (error) {
    return { data: null, error: asError(error) };
  }
};
