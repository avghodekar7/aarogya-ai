import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { ProgressBarChart } from '@/components/progress/charts/ProgressBarChart';
import { ProgressCircularGoalChart } from '@/components/progress/charts/ProgressCircularGoalChart';
import { ProgressLineChart } from '@/components/progress/charts/ProgressLineChart';
import { ProgressGoalsAchievementsCard } from '@/components/progress/ProgressGoalsAchievementsCard';
import { ProgressOverviewHero } from '@/components/progress/ProgressOverviewHero';
import { ProgressWellnessHistoryCard } from '@/components/progress/ProgressWellnessHistoryCard';
import { ProgressYogaCard } from '@/components/progress/ProgressYogaCard';
import { useOnboardingSession } from '@/context/OnboardingSessionContext';
import { useYogaSession } from '@/context/YogaSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { UNAVAILABLE_BACKEND_PROGRESS } from '@/services/progressService';
import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';
import type { ProgressFilterTab } from '@/types/progress';

const FILTER_TABS: readonly { key: ProgressFilterTab; label: string }[] = [
  { key: 'overview', label: 'All Overview' },
  { key: 'yoga', label: 'Yoga Practice' },
  { key: 'wellness', label: 'Wellness History' },
  { key: 'goals', label: 'Goals & Milestones' },
];

export function ProgressScreen() {
  const { yogaExperience, wellnessGoals } = useOnboardingSession();
  const { lastSessionRecord } = useYogaSession();
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToLoginPreview,
  } = useDashboardNavigation('progress');

  const [activeTab, setActiveTab] = useState<ProgressFilterTab>('overview');

  const backendData = UNAVAILABLE_BACKEND_PROGRESS;

  const yogaBarChart = (
    <ProgressBarChart
      eyebrow="YOGA FREQUENCY & DURATION"
      title="Yoga Practice Comparison"
      unitLabel="min / sessions"
      bars={backendData.yogaPracticeBars}
      primaryColor={Colors.forestGreen}
      secondaryColor={Colors.mutedGold}
      surfaceColor={Colors.sageSoft}
      legendItems={[
        { label: 'Duration (min)', color: Colors.forestGreen },
        { label: 'Sessions', color: Colors.mutedGold },
      ]}
      emptyTitle="No yoga sessions yet"
      emptyDescription="Duration trends will appear once synced."
    />
  );

  const overallWellnessChart = (
    <ProgressLineChart
      eyebrow=""
      title="Overall Wellness Activity"
      unitLabel="active min / logs"
      series={backendData.overallWellnessSeries}
      surfaceColor={Colors.warmSand}
      accentColor={Colors.forestGreen}
      emptyTitle="No wellness activity yet"
      emptyDescription="Combined activity trends will appear once synced."
    />
  );

  const hydrationLineChart = (
    <ProgressLineChart
      eyebrow=""
      title="Hydration Trends"
      unitLabel="ml"
      series={[
        {
          id: 'hydration',
          label: 'Daily intake',
          color: Colors.aquaAccessible,
          points: backendData.hydrationTrendPoints,
        },
      ]}
      surfaceColor={Colors.aquaSoft}
      accentColor={Colors.aquaAccessible}
      emptyTitle="No hydration logs yet"
      emptyDescription=""
    />
  );

  const sleepLineChart = (
    <ProgressLineChart
      eyebrow=""
      title="Sleep Duration"
      unitLabel="hours"
      series={[
        {
          id: 'sleep',
          label: 'Sleep duration',
          color: Colors.lavenderAccessible,
          points: backendData.sleepTrendPoints,
        },
      ]}
      surfaceColor={Colors.lavenderSoft}
      accentColor={Colors.lavenderAccessible}
      emptyTitle="No sleep logs yet"
      emptyDescription=""
    />
  );

  const activityBarChart = (
    <ProgressBarChart
      eyebrow=""
      title="Physical Activity"
      unitLabel="min"
      bars={backendData.activityTrendBars}
      primaryColor={Colors.terracottaAccessible}
      surfaceColor="#FCF6F1"
      legendItems={[{ label: 'Active duration (min)', color: Colors.terracottaAccessible }]}
      emptyTitle="No activity recorded yet"
      emptyDescription=""
    />
  );

  const personalGoalRing = (
    <ProgressCircularGoalChart
      eyebrow=""
      title="Goal Target Progress"
      targetValue={backendData.personalGoalProgress.targetValue}
      recordedValue={backendData.personalGoalProgress.recordedValue}
      unit={backendData.personalGoalProgress.unit}
      accentColor={Colors.forestGreen}
      trackColor={Colors.white}
      surfaceColor={Colors.goldSoft}
      emptyTitle="No goal target set"
      emptyDescription="Appears when a target and logs exist."
    />
  );

  return (
    <DashboardShell
      activeNavKey="progress"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <ProgressOverviewHero
            isDesktop={isDesktop}
            hasSittingYogaSession={Boolean(lastSessionRecord)}
            selectedGoalsCount={wellnessGoals.selectedGoals.length}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}>
            {FILTER_TABS.map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  style={({ pressed }) => [
                    styles.tabChip,
                    selected ? styles.tabChipSelected : null,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={[styles.tabLabel, selected ? styles.tabLabelSelected : null]}>
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {activeTab === 'yoga' ? (
            <View style={styles.focusedStack}>
              <ProgressYogaCard
                lastSessionRecord={lastSessionRecord}
                backendHistory={backendData.yogaSessionsHistory}
                yogaExperience={yogaExperience}
                onExploreYoga={() => navigateToRoute('/yoga')}
              />
              {yogaBarChart}
            </View>
          ) : activeTab === 'wellness' ? (
            <View style={styles.focusedStack}>
              {overallWellnessChart}
              <View style={isDesktop ? styles.desktopRow : styles.mobileStack}>
                <View style={isDesktop ? styles.colHalf : null}>{hydrationLineChart}</View>
                <View style={isDesktop ? styles.colHalf : null}>{sleepLineChart}</View>
              </View>
              {activityBarChart}
              <ProgressWellnessHistoryCard
                wellnessSummary={backendData.wellnessSummary}
                onOpenWellness={() => navigateToRoute('/wellness')}
              />
            </View>
          ) : activeTab === 'goals' ? (
            <View style={styles.focusedStack}>
              {personalGoalRing}
              <ProgressGoalsAchievementsCard
                selectedGoals={wellnessGoals.selectedGoals}
                achievedGoalIds={backendData.achievedGoalIds}
                achievements={backendData.achievements}
                onManageGoalsInProfile={() => navigateToRoute('/profile')}
              />
            </View>
          ) : isDesktop ? (
            <View style={styles.overviewGrid}>
              {/* Row 1: Overall Wellness Line Chart (full width) */}
              {overallWellnessChart}

              {/* Row 2: Yoga Bar Chart (56%) + Personal Goal Circular Progress (44%) */}
              <View style={styles.desktopRow}>
                <View style={styles.colPrimary}>{yogaBarChart}</View>
                <View style={styles.colSecondary}>{personalGoalRing}</View>
              </View>

              {/* Row 3: Hydration Line Chart + Sleep Line Chart */}
              <View style={styles.desktopRow}>
                <View style={styles.colHalf}>{hydrationLineChart}</View>
                <View style={styles.colHalf}>{sleepLineChart}</View>
              </View>

              {/* Row 4: Physical Activity Bar Chart + Yoga Session History */}
              <View style={styles.desktopRow}>
                <View style={styles.colHalf}>{activityBarChart}</View>
                <View style={styles.colHalf}>
                  <ProgressYogaCard
                    lastSessionRecord={lastSessionRecord}
                    backendHistory={backendData.yogaSessionsHistory}
                    yogaExperience={yogaExperience}
                    onExploreYoga={() => navigateToRoute('/yoga')}
                  />
                </View>
              </View>

              {/* Row 5: Goals & Achievements + Wellness History */}
              <View style={styles.desktopRow}>
                <View style={styles.colHalf}>
                  <ProgressGoalsAchievementsCard
                    selectedGoals={wellnessGoals.selectedGoals}
                    achievedGoalIds={backendData.achievedGoalIds}
                    achievements={backendData.achievements}
                    onManageGoalsInProfile={() => navigateToRoute('/profile')}
                  />
                </View>
                <View style={styles.colHalf}>
                  <ProgressWellnessHistoryCard
                    wellnessSummary={backendData.wellnessSummary}
                    onOpenWellness={() => navigateToRoute('/wellness')}
                  />
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.mobileStack}>
              {overallWellnessChart}
              {yogaBarChart}
              {personalGoalRing}
              {hydrationLineChart}
              {sleepLineChart}
              {activityBarChart}
              <ProgressYogaCard
                lastSessionRecord={lastSessionRecord}
                backendHistory={backendData.yogaSessionsHistory}
                yogaExperience={yogaExperience}
                onExploreYoga={() => navigateToRoute('/yoga')}
              />
              <ProgressGoalsAchievementsCard
                selectedGoals={wellnessGoals.selectedGoals}
                achievedGoalIds={backendData.achievedGoalIds}
                achievements={backendData.achievements}
                onManageGoalsInProfile={() => navigateToRoute('/profile')}
              />
              <ProgressWellnessHistoryCard
                wellnessSummary={backendData.wellnessSummary}
                onOpenWellness={() => navigateToRoute('/wellness')}
              />
            </View>
          )}
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    width: '100%',
    gap: Spacing.lg + 2,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  tabChip: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 1,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  tabChipSelected: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  tabLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  tabLabelSelected: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  focusedStack: {
    gap: Spacing.xl,
  },
  overviewGrid: {
    gap: Spacing.xl,
  },
  desktopRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.xl,
  },
  colPrimary: {
    flex: 56,
    minWidth: 0,
  },
  colSecondary: {
    flex: 44,
    minWidth: 0,
  },
  colHalf: {
    flex: 1,
    minWidth: 0,
  },
  mobileStack: {
    gap: Spacing.lg,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
