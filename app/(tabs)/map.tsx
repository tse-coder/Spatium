import * as React from 'react';
import { Alert, View } from 'react-native';

import { Button } from '@/components/nativewindui/Button';
import { Icon } from '@/components/nativewindui/Icon';
import { Text } from '@/components/nativewindui/Text';
import { useAuth } from '@/features/auth/useAuth';
import { useColorScheme } from '@/lib/useColorScheme';

export default function MapScreen() {
  const { colors } = useColorScheme();
  const { loading, logout } = useAuth();
  const [isSigningOut, setIsSigningOut] = React.useState(false);

  const handleLogout = async () => {
    setIsSigningOut(true);
    const result = await logout();

    if (!result) {
      Alert.alert('Sign out failed', 'Unable to log out right now.');
    }

    setIsSigningOut(false);
  };

  if (loading) {
    return null;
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
        Welcome back.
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
