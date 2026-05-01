import { supabase } from '@/supabase/client';
import { AuthCredentials, GoogleOAuthParams, SignupCredentials } from '@/types/auth.type';

export const login = async ({ email, password }: AuthCredentials) => {
  return supabase.auth.signInWithPassword({ email, password });
};

export const signup = async ({
  email,
  password,
  firstName,
  lastName,
  redirectTo,
}: SignupCredentials) => {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: redirectTo,
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  });
};

export const logout = async () => {
  return supabase.auth.signOut();
};

export const googleOAuth = async ({ redirectTo }: GoogleOAuthParams) => {
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });
};
