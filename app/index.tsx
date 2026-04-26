import * as React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import LoginSection from '@/components/ui/loginsection';
import SignupSection from '@/components/ui/signupsection';
import { Icon } from '@/components/nativewindui/Icon';
import { Text } from '@/components/nativewindui/Text';
import { useColorScheme } from '@/lib/useColorScheme';

export default function Screen() {
  const { colors } = useColorScheme();
  const [isSignup, setIsSignup] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [rememberMe, setRememberMe] = React.useState(true);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-background">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between px-5 py-6">
          <View className="bg-primary/10 absolute left-[-40px] top-[-20px] h-40 w-40 rounded-full" />
          <View className="bg-secondary/10 absolute right-[-50px] top-24 h-56 w-56 rounded-full" />

          <View className="items-center pt-8">
            <View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-card shadow-sm shadow-black/10 dark:shadow-none">
              <Icon name="map.fill" size={30} color={colors.primary} />
            </View>
            <Text variant="largeTitle" className="text-center font-semibold tracking-tight">
              Welcome back
            </Text>
            <Text color="tertiary" variant="subhead" className="mt-3 text-center leading-6">
              Sign in to continue managing your personal map.
            </Text>
          </View>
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
              onSwitchToSignup={() => setIsSignup(true)}
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
