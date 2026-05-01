import { AuthCredentials } from '@/types/auth.type';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import * as authService from './auth.service';

WebBrowser.maybeCompleteAuthSession();

type SignupWithConfirmCredentials = AuthCredentials & {
  confirmPassword: string;
};

type AuthResult = {
  ok: boolean;
  message: string;
};

const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

export const login = async ({ email, password }: AuthCredentials): Promise<AuthResult> => {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return { ok: false, message: 'Email and password are required.' };
  }

  if (!isValidEmail(normalizedEmail)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }

  const { error } = await authService.login({ email: normalizedEmail, password });

  if (error) {
    return { ok: false, message: error.message || 'Unable to log in right now.' };
  }

  return { ok: true, message: 'Logged in successfully.' };
};

export const signup = async ({
  email,
  password,
  confirmPassword,
}: SignupWithConfirmCredentials): Promise<AuthResult> => {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password || !confirmPassword) {
    return { ok: false, message: 'Email, password, and confirm password are required.' };
  }

  if (!isValidEmail(normalizedEmail)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }

  if (password.length < 6) {
    return { ok: false, message: 'Password must be at least 6 characters.' };
  }

  if (password !== confirmPassword) {
    return { ok: false, message: 'Password and confirm password do not match.' };
  }

  const { error } = await authService.signup({
    email: normalizedEmail,
    password,
  });

  if (error) {
    return { ok: false, message: error.message || 'Unable to create your account right now.' };
  }

  return {
    ok: true,
    message: 'Account created successfully. Check your email to verify your account.',
  };
};

export const logout = async (): Promise<AuthResult> => {
  const { error } = await authService.logout();

  if (error) {
    return { ok: false, message: error.message || 'Unable to log out right now.' };
  }

  return { ok: true, message: 'Logged out successfully.' };
};

export const googleOAuth = async (): Promise<AuthResult> => {
  const redirectTo = Linking.createURL('/home');
  const { data, error } = await authService.googleOAuth({ redirectTo });

  if (error) {
    return { ok: false, message: error.message || 'Unable to start Google sign-in right now.' };
  }

  if (!data?.url) {
    return { ok: false, message: 'Google sign-in could not be started.' };
  }

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

  if (result.type !== 'success') {
    return { ok: false, message: 'Google sign-in was cancelled.' };
  }

  return { ok: true, message: 'Google sign-in completed successfully.' };
};
