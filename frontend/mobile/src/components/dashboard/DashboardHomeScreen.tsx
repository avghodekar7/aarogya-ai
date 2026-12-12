import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  DashboardDailyWellness,
  type WellnessMetricSpec,
} from '@/components/dashboard/DashboardDailyWellness';
import {
  DashboardExploreSection,
  type ExploreFeatureItem,
} from '@/components/dashboard/DashboardExploreSection';
import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardProgressCard } from '@/components/dashboard/DashboardProgressCard';
import {
  DashboardQuickActions,
  type QuickActionItem,
} from '@/components/dashboard/DashboardQuickActions';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { DashboardWelcomeSection } from '@/components/dashboard/DashboardWelcomeSection';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Spacing } from '@/theme/tokens';

export function DashboardHomeScreen() {
  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseCorrection,
    navigateToGuidedPractice,
    navigateToLoginPreview,
  } = useDashboardNavigation('home');

  const handleExploreYogaPress = () => {
    navigateToRoute('/yoga');
  };

  const handleQuickAction = (item: QuickActionItem) => {
    if (item.key === 'start_yoga') {
      navigateToGuidedPractice();
      return;
    }

    if (item.key === 'pose_correction') {
      navigateToPoseCorrection();
      return;
    }

    setNotice({
      key: item.key,
      variant: 'info',
      message: item.pendingMessage,
    });
  };

  const handleSelectMetric = (metric: WellnessMetricSpec) => {
    setNotice({
      key: metric.key,
      variant: 'info',
      message: metric.pendingMessage,
    });
  };

  const handleSelectFeature = (feature: ExploreFeatureItem) => {
    if (feature.key === 'yoga_movement') {
      navigateToRoute('/yoga');
      return;
    }

    setNotice({
      key: feature.key,
      variant: 'info',
      message: feature.pendingMessage,
    });
  };

  return (
    <DashboardShell
      activeNavKey="home"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ greeting, currentDate, isDesktop, isTablet }) => (
        <View style={[styles.stageContainer, !isDesktop ? styles.stageContainerMobile : null]}>
          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {isDesktop ? (
            <>
              {/* Desktop Row 1: Featured Hero (~62%) + Progress Overview (~38%) */}
              <View style={styles.desktopSplitRow}>
                <View style={styles.desktopPrimaryColumn}>
                  <DashboardWelcomeSection
                    greeting={greeting}
                    currentDate={currentDate}
                    onExploreYogaPress={handleExploreYogaPress}
                  />
                </View>
                <View style={styles.desktopSecondaryColumn}>
                  <DashboardProgressCard progress={null} />
                </View>
              </View>

              {/* Desktop Row 2: Daily Wellness (4 cols, ~62%) + Quick Actions (2x2, ~38%) */}
              <View style={styles.desktopSplitRow}>
                <View style={styles.desktopPrimaryColumn}>
                  <DashboardDailyWellness record={null} onSelectMetric={handleSelectMetric} />
                </View>
                <View style={styles.desktopSecondaryColumn}>
                  <DashboardQuickActions onSelectAction={handleQuickAction} />
                </View>
              </View>

              {/* Desktop Row 3: Explore & Discover Asymmetric 56% / 44% Photography Band */}
              <DashboardExploreSection onSelectFeature={handleSelectFeature} />
            </>
          ) : isTablet ? (
            <>
              <DashboardWelcomeSection
                greeting={greeting}
                currentDate={currentDate}
                onExploreYogaPress={handleExploreYogaPress}
              />

              <View style={styles.tabletSplitRow}>
                <View style={styles.tabletProgressCol}>
                  <DashboardProgressCard progress={null} />
                </View>
                <View style={styles.tabletActionsCol}>
                  <DashboardQuickActions onSelectAction={handleQuickAction} />
                </View>
              </View>

              <DashboardDailyWellness record={null} onSelectMetric={handleSelectMetric} />
              <DashboardExploreSection onSelectFeature={handleSelectFeature} />
            </>
          ) : (
            <>
              <DashboardWelcomeSection
                greeting={greeting}
                currentDate={currentDate}
                onExploreYogaPress={handleExploreYogaPress}
              />
              <DashboardQuickActions onSelectAction={handleQuickAction} />
              <DashboardProgressCard progress={null} />
              <DashboardDailyWellness record={null} onSelectMetric={handleSelectMetric} />
              <DashboardExploreSection onSelectFeature={handleSelectFeature} />
            </>
          )}
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    width: '100%',
    gap: Spacing.xl,
  },
  stageContainerMobile: {
    gap: Spacing.lg,
  },
  desktopSplitRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.lg,
  },
  desktopPrimaryColumn: {
    width: '62%',
    minWidth: 0,
  },
  desktopSecondaryColumn: {
    flex: 1,
    minWidth: 0,
  },
  tabletSplitRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.lg,
  },
  tabletProgressCol: {
    flex: 1,
    minWidth: 0,
  },
  tabletActionsCol: {
    flex: 1.15,
    minWidth: 0,
  },
});
