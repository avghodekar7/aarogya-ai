import { StatusBar } from 'expo-status-bar';
import React, { type ReactNode, useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BOTTOM_NAV_BASE_HEIGHT,
  DashboardBottomNav,
} from '@/components/dashboard/DashboardBottomNav';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { LogoutConfirmModal } from '@/components/dashboard/LogoutConfirmModal';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, Spacing } from '@/theme/tokens';
import type { DashboardNavItem, DashboardNavKey } from '@/types/dashboard';
import {
  formatDashboardDate,
  getHeaderGreetingPrefix,
  getTimeGreeting,
} from '@/utils/dashboardTime';

export interface DashboardShellContext {
  greeting: string;
  currentDate: string;
  isDesktop: boolean;
  isTablet: boolean;
  isSidebarCollapsed: boolean;
}

interface DashboardShellProps {
  activeNavKey: DashboardNavKey;
  onSelectNavItem: (item: DashboardNavItem) => void;
  onNotificationsPress: () => void;
  onAvatarPress: () => void;
  immersive?: boolean;
  children: (context: DashboardShellContext) => ReactNode;
}

export function DashboardShell({
  activeNavKey,
  onSelectNavItem,
  onNotificationsPress,
  onAvatarPress,
  immersive = false,
  children,
}: DashboardShellProps) {
  const { height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const greeting = getTimeGreeting(now);
  const greetingPrefix = getHeaderGreetingPrefix(now);
  const currentDate = formatDashboardDate(now);

  const mobileBottomPadding =
    BOTTOM_NAV_BASE_HEIGHT + Math.max(insets.bottom, Spacing.sm) + Spacing.xxl;

  return (
    <View
      style={[
        styles.root,
        immersive ? styles.rootImmersive : isDesktop ? styles.rootDesktop : styles.rootMobile,
        immersive
          ? { height }
          : isDesktop && Platform.OS === 'web'
            ? { height }
            : { minHeight: height },
      ]}>
      <StatusBar style={immersive ? 'light' : 'dark'} />

      {isDesktop && !immersive ? (
        <DashboardSidebar
          activeKey={activeNavKey}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
          onSelectItem={(item) => {
            if (item.key === 'logout') {
              setShowLogoutModal(true);
              return;
            }
            onSelectNavItem(item);
          }}
        />
      ) : null}

      <View style={[styles.workspaceColumn, immersive ? styles.workspaceColumnImmersive : null]}>
        {!immersive ? (
          <View
            style={!isDesktop ? { paddingTop: Math.max(insets.top, Spacing.xs), backgroundColor: Colors.warmAlabaster } : null}>
            <DashboardHeader
              isDesktop={isDesktop}
              greetingPrefix={greetingPrefix}
              currentDate={currentDate}
              onNotificationsPress={onNotificationsPress}
              onAvatarPress={onAvatarPress}
            />
          </View>
        ) : null}

        <ScrollView
          scrollEnabled={!immersive}
          style={styles.scrollArea}
          contentContainerStyle={[
            styles.scrollContent,
            immersive
              ? styles.scrollContentImmersive
              : isDesktop
                ? styles.scrollContentDesktop
                : isTablet
                  ? [styles.scrollContentTablet, { paddingBottom: mobileBottomPadding }]
                  : [styles.scrollContentMobile, { paddingBottom: mobileBottomPadding }],
          ]}
          showsVerticalScrollIndicator={false}>
          <View style={[styles.contentContainer, !immersive ? styles.contentContainerBounded : styles.contentContainerImmersive]}>
            {children({
              greeting,
              currentDate,
              isDesktop,
              isTablet,
              isSidebarCollapsed,
            })}
          </View>
        </ScrollView>
      </View>

      {!isDesktop && !immersive ? (
        <DashboardBottomNav
          activeKey={activeNavKey}
          isTablet={isTablet}
          onSelectItem={onSelectNavItem}
        />
      ) : null}

      <LogoutConfirmModal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hydrationShell: {
    flex: 1,
    backgroundColor: Colors.warmAlabaster,
  },
  root: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.warmAlabaster,
  },
  rootDesktop: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  rootMobile: {
    flexDirection: 'column',
    maxWidth: '100%',
    minWidth: 0,
    overflow: 'hidden',
  },
  rootImmersive: {
    flexDirection: 'column',
    width: '100%',
    maxWidth: '100%',
    backgroundColor: Colors.deepGreen,
    overflow: 'hidden',
  },
  workspaceColumn: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    backgroundColor: Colors.warmAlabaster,
  },
  workspaceColumnImmersive: {
    backgroundColor: Colors.deepGreen,
  },
  scrollArea: {
    flex: 1,
    minWidth: 0,
  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
  },
  scrollContentImmersive: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
  },
  scrollContentDesktop: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  scrollContentTablet: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
  },
  scrollContentMobile: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  contentContainer: {
    width: '100%',
    alignSelf: 'center',
    gap: Spacing.xl,
  },
  contentContainerBounded: {
    maxWidth: 1180,
  },
  contentContainerImmersive: {
    width: '100%',
    maxWidth: '100%',
    flex: 1,
    height: '100%',
    gap: 0,
  },
});
