import { View } from 'react-native';
import { Redirect } from 'expo-router';

import { Button } from '@/components/nativewindui/Button';
import { Text } from '@/components/nativewindui/Text';
import { useAuth } from '@/features/auth/useAuth';

export default function ProfileScreen() {
  const { user, session, loading, logout } = useAuth();

  if (loading) {
    return null;
  }

  // if (!session) {
  //   return <Redirect href="/login" />;
  // }

  const initials = user?.username?.slice(0, 1).toUpperCase() ?? 'U';

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <View className="bg-primary/15 mb-4 h-20 w-20 items-center justify-center rounded-full">
        <Text variant="title1" className="font-semibold text-primary">
          {initials}
        </Text>
      </View>

      <Text variant="title2" className="text-center font-semibold">
        {user?.username ?? 'New user'}
      </Text>

      <Text color="tertiary" variant="subhead" className="mt-1 text-center">
        {user?.bio ?? 'No bio yet'}
      </Text>

      <Button size="lg" className="mt-8 w-full max-w-sm" onPress={logout}>
        <Text className="text-white">Sign out</Text>
      </Button>
    </View>
  );
}
