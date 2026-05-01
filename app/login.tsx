import * as React from 'react';
import { Alert } from 'react-native';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { Redirect } from 'expo-router';

import LoginSection from '@/components/ui/loginsection';
import SignupSection from '@/components/ui/signupsection';
import { Icon } from '@/components/nativewindui/Icon';
import { Text } from '@/components/nativewindui/Text';
import {
  googleOAuth as googleOAuthController,
  login as loginController,
  signup as signupController,
} from '@/functions/auth/auth.controller';
import { useColorScheme } from '@/lib/useColorScheme';
import { useAuthStore } from '@/store/auth.store';

export default function LoginScreen() {
  const { colors } = useColorScheme();
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [isSignup, setIsSignup] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [rememberMe, setRememberMe] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [authMessage, setAuthMessage] = React.useState('');
  const [isAuthError, setIsAuthError] = React.useState(false);

  const handleLogin = async () => {
    try {
      setIsSubmitting(true);
      setAuthMessage('');
      setIsAuthError(false);

      const result = await loginController({ email, password });

      if (!result.ok) {
        setIsAuthError(true);
        setAuthMessage(result.message);
        return;
      }

      setAuthMessage(result.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignup = async () => {
    try {
      setIsSubmitting(true);
      setAuthMessage('');
      setIsAuthError(false);

      const result = await signupController({ email, password, confirmPassword });

      if (!result.ok) {
        setIsAuthError(true);
        setAuthMessage(result.message);
        return;
      }

      setAuthMessage(result.message);
      Alert.alert('Signup successful', result.message);
      setIsSignup(false);
      setConfirmPassword('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsSubmitting(true);
      setAuthMessage('');
      setIsAuthError(false);

      const result = await googleOAuthController();

      if (!result.ok) {
        setIsAuthError(true);
        setAuthMessage(result.message);
        return;
      }

      setAuthMessage(result.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return null;

  if (session) return <Redirect href="/home" />;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-[#fff7ed]" // soft orange base
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between px-5 py-6">
          {/* 🌅 Background decorative blobs */}
          <View className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-orange-300 opacity-20" />
          <View className="absolute -right-16 top-32 h-64 w-64 rounded-full bg-orange-400 opacity-15" />
          <View className="absolute bottom-0 left-0 right-0 h-40 rounded-t-[60px] bg-orange-200 opacity-20" />

          {/* HEADER */}
          <View className="items-center pt-8">
            <View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-lg shadow-orange-200">
              <Icon name="map.fill" size={30} color={colors.primary} />
            </View>

            <Text
              variant="largeTitle"
              className="text-center font-semibold tracking-tight text-gray-900">
              Welcome back
            </Text>

            <Text
              color="tertiary"
              variant="subhead"
              className="mt-3 text-center leading-6 text-gray-600">
              Sign in to continue managing your personal map.
            </Text>
          </View>

          {/* AUTH MESSAGE */}
          {authMessage ? (
            <Text
              variant="subhead"
              className={`mt-4 text-center ${isAuthError ? 'text-red-500' : 'text-green-600'}`}>
              {authMessage}
            </Text>
          ) : null}

          {/* FORMS */}
          {isSignup ? (
            <SignupSection
              colors={colors}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              confirmPassword={confirmPassword}
              setConfirmPassword={setConfirmPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
              isSubmitting={isSubmitting}
              onSubmit={handleSignup}
              onSwitchToLogin={() => setIsSignup(false)}
            />
          ) : (
            <LoginSection
              colors={colors}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              rememberMe={rememberMe}
              setRememberMe={setRememberMe}
              isSubmitting={isSubmitting}
              onSubmit={handleLogin}
              onGoogleSubmit={handleGoogleLogin}
              onSwitchToSignup={() => setIsSignup(true)}
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
