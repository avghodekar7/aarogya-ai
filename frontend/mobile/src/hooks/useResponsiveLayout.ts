import { useEffect, useState } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { Breakpoints } from '@/theme/tokens';

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();
  const [isClientMounted, setIsClientMounted] = useState(Platform.OS !== 'web');

  useEffect(() => {
    setIsClientMounted(true);
  }, []);

  // Prevent SSR (width === 0) from hydrating with the mobile tree on desktop viewports.
  const isReady = Platform.OS !== 'web' || (isClientMounted && width > 0);
  const isDesktop = isReady && width >= Breakpoints.desktop;
  const isTablet = isReady && width >= Breakpoints.tablet && width < Breakpoints.desktop;

  return { width, height, isReady, isDesktop, isTablet };
}
