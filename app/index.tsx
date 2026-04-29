import { Redirect } from 'expo-router';

import { useAuthStore } from '@/store/auth.store';

export default function Screen() {
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return null;
  }

  return <Redirect href={session ? '/home' : '/login'} />;
}
