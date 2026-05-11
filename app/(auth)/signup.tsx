import * as React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import SignupSection from '@/components/ui/signupsection';
import { Icon } from '@/components/nativewindui/Icon';
import { Text } from '@/components/nativewindui/Text';
import { useAuth } from '@/features/auth/useAuth';
import { useColorScheme } from '@/lib/useColorScheme';

export default function AuthSignupScreen() {
  const { colors } = useColorScheme();
  const router = useRouter();
  const { session, loading, register, loginWithGoogle } = useAuth();

  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [authMessage, setAuthMessage] = React.useState('');
  const [isAuthError, setIsAuthError] = React.useState(false);

  const handleSignup = async () => {
    setIsSubmitting(true);
    setAuthMessage('');
    setIsAuthError(false);

    const result = await register(username, email, password, confirmPassword);

    if (!result) {
      setIsAuthError(true);
      setAuthMessage('Unable to create your account right now.');
      setIsSubmitting(false);
      return;
    }

    // Don't redirect manually - let route controller handle it when session updates
    setIsSubmitting(false);
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    setAuthMessage('');
    setIsAuthError(false);

    const result = await loginWithGoogle();

    if (!result) {
      setIsAuthError(true);
      setAuthMessage('Unable to start Google sign-in right now.');
      setIsSubmitting(false);
      return;
    }

    // Don't redirect manually - let route controller handle it when session updates
    setIsSubmitting(false);
  };

  if (loading) return null;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between px-5 py-6">
          <View className="items-center pt-8">
            {/* <View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-lg shadow-black/5">
              <Icon name="map.fill" size={30} color={colors.primary} />
            </View> */}
          </View>

          {authMessage ? (
            <Text
              variant="subhead"
              className={`mt-4 text-center ${isAuthError ? 'text-red-500' : 'text-green-600'}`}>
              {authMessage}
            </Text>
          ) : null}

          <SignupSection
            colors={colors}
            username={username}
            setUsername={setUsername}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            confirmPassword={confirmPassword}
            setConfirmPassword={setConfirmPassword}
            rememberMe
            setRememberMe={() => undefined}
            isSubmitting={isSubmitting}
            onSubmit={handleSignup}
            onGoogleSubmit={handleGoogleLogin}
            onSwitchToLogin={() => router.push('/login')}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
