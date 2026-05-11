import { useEffect } from 'react';

import { useRouter, useSegments } from 'expo-router';

import { resolveRouteRedirect } from './routeRules';

type UseRouteControllerParams = {
  hasSession: boolean;
  loading: boolean;
};

export const useRouteController = ({ hasSession, loading }: UseRouteControllerParams) => {
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return;
    }

    const redirectTo = resolveRouteRedirect(segments, hasSession);
    console.log(
      '[useRouteController] segments:',
      segments,
      'hasSession:',
      hasSession,
      'redirectTo:',
      redirectTo
    );

    if (redirectTo) {
      console.log('[useRouteController] redirecting to:', redirectTo);
      router.replace(redirectTo as any);
    }
  }, [hasSession, loading, router, segments]);
};
