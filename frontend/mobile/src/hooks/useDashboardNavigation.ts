import { type Href, usePathname, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import type { DashboardFeedbackNotice, DashboardNavItem, DashboardNavKey } from '@/types/dashboard';

export function useDashboardNavigation(currentRouteKey: DashboardNavKey) {
  const router = useRouter();
  const pathname = usePathname();
  const [notice, setNotice] = useState<DashboardFeedbackNotice | null>(null);

  const clearNotice = useCallback(() => {
    setNotice(null);
  }, []);

  const handleSelectNavItem = useCallback(
    (item: DashboardNavItem) => {
      if (item.implemented && item.route) {
        setNotice(null);
        if (item.key !== currentRouteKey || pathname !== item.route) {
          router.replace(item.route as Href);
        }
        return;
      }

      setNotice({
        key: item.key,
        variant: 'info',
        message: item.pendingMessage,
        showLoginAction: item.key === 'logout',
      });
    },
    [currentRouteKey, pathname, router]
  );

  const handleNotificationsPress = useCallback(() => {
    setNotice({
      key: 'notifications',
      variant: 'info',
      message:
        'Reminders and practice notifications will appear here once backend services are connected.',
    });
  }, []);

  const handleAvatarPress = useCallback(() => {
    setNotice(null);
    if (currentRouteKey !== 'profile' || pathname !== '/profile') {
      router.replace('/profile' as Href);
    }
  }, [currentRouteKey, pathname, router]);

  const navigateToRoute = useCallback(
    (
      route:
        | '/home'
        | '/yoga'
        | '/wellness'
        | '/wellness-hydration'
        | '/wellness-sleep'
        | '/wellness-activity'
        | '/wellness-nutrition'
        | '/wellness-mindfulness'
        | '/progress'
        | '/profile'
        | '/settings'
        | '/help-support'
        | '/yoga-library'
        | '/pose-correction'
        | '/guided-practice'
        | '/yoga-completion',
      mode: 'replace' | 'push' = 'replace'
    ) => {
      setNotice(null);
      if (mode === 'push') {
        router.push(route as Href);
      } else {
        router.replace(route as Href);
      }
    },
    [router]
  );

  const navigateToPoseDetails = useCallback(
    (poseId: string) => {
      setNotice(null);
      router.push(`/yoga-pose/${encodeURIComponent(poseId)}` as unknown as Href);
    },
    [router]
  );

  const navigateToPoseCorrection = useCallback(
    (poseId?: string | null) => {
      setNotice(null);
      if (poseId) {
        router.push(
          `/pose-correction?poseId=${encodeURIComponent(poseId)}` as unknown as Href
        );
      } else {
        router.push('/pose-correction' as unknown as Href);
      }
    },
    [router]
  );

  const navigateToGuidedPractice = useCallback(
    (options?: { routineId?: string | null; poseId?: string | null }) => {
      setNotice(null);
      const queryParts: string[] = [];
      if (options?.routineId) {
        queryParts.push(`routineId=${encodeURIComponent(options.routineId)}`);
      }
      if (options?.poseId) {
        queryParts.push(`poseId=${encodeURIComponent(options.poseId)}`);
      }
      const target =
        queryParts.length > 0
          ? `/guided-practice?${queryParts.join('&')}`
          : '/guided-practice';
      router.push(target as unknown as Href);
    },
    [router]
  );

  const navigateToLoginPreview = useCallback(() => {
    router.push('/' as Href);
  }, [router]);

  return {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseDetails,
    navigateToPoseCorrection,
    navigateToGuidedPractice,
    navigateToLoginPreview,
  };
}
