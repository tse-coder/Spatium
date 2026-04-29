import * as React from 'react';
import { Alert, View } from 'react-native';
import { Redirect } from 'expo-router';

import { Button } from '@/components/nativewindui/Button';
import { Icon } from '@/components/nativewindui/Icon';
import { Text } from '@/components/nativewindui/Text';
import { logout as logoutController } from '@/functions/auth/auth.controller';
import { useColorScheme } from '@/lib/useColorScheme';
import { useAuthStore } from '@/store/auth.store';

export default function HomeScreen() {
  const { colors } = useColorScheme();
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);
  const [isSigningOut, setIsSigningOut] = React.useState(false);

  const handleLogout = async () => {
    try {
      setIsSigningOut(true);
      const result = await logoutController();

      if (!result.ok) {
        Alert.alert('Sign out failed', result.message);
      }
    } finally {
      setIsSigningOut(false);
    }
  };

  if (isLoading) {
    return null;
  }

  if (!session) {
    return <Redirect href="/login" />;
  }

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="mb-5 h-20 w-20 items-center justify-center rounded-3xl bg-card shadow-sm shadow-black/10 dark:shadow-none">
        <Icon name="map.fill" size={30} color={colors.primary} />
      </View>
      <Text variant="largeTitle" className="text-center font-semibold tracking-tight">
        You are signed in
      </Text>
      <Text color="tertiary" variant="subhead" className="mt-3 text-center leading-6">
        Welcome back{session.user?.email ? `, ${session.user.email}` : ''}.
      </Text>
      <Button
        size="lg"
        className="shadow-primary/30 mt-8 w-full max-w-sm rounded-2xl bg-primary shadow-md"
        disabled={isSigningOut}
        onPress={handleLogout}>
        <Text className="text-white">Sign out</Text>
      </Button>
    </View>
  );
}
