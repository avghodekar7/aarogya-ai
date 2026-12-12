import { TrendingUp } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { DashboardProgressSummary } from '@/types/dashboard';

interface DashboardProgressCardProps {
  progress?: DashboardProgressSummary | null;
}

export function DashboardProgressCard({ progress = null }: DashboardProgressCardProps) {
  const hasRealProgress = Boolean(
    progress &&
      (progress.completedSessionsCount > 0 ||
        progress.practiceMinutesThisWeek > 0 ||
        progress.streakDays > 0)
  );

  return (
    <View
      style={[styles.card, Shadows.subtle]}
      accessibilityLabel="Progress overview"
      accessibilityRole="summary">
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.heading}>Your Practice Rhythm</Text>
        </View>
      </View>

      {hasRealProgress && progress ? (
        <View style={styles.metricsStack}>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Completed sessions</Text>
            <Text style={styles.metricValue}>{progress.completedSessionsCount}</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Weekly practice</Text>
            <Text style={styles.metricValue}>{progress.practiceMinutesThisWeek} min</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Active streak</Text>
            <Text style={styles.metricValue}>{progress.streakDays} days</Text>
          </View>
        </View>
      ) : (
        <View style={styles.emptyStateBody}>
          <View style={styles.iconFrame}>
            <TrendingUp size={22} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.goldAccent} />
          <Text style={styles.emptyHeading}>No sessions recorded yet</Text>
          <Text style={styles.emptyDescription}>
            Completed sessions and weekly trends will appear here once synced.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    justifyContent: 'space-between',
    gap: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  titleBlock: {
    gap: 3,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  heading: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  emptyStateBody: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  iconFrame: {
    width: 48,
    height: 48,
    borderRadius: Radii.input + 2,
    backgroundColor: Colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  goldAccent: {
    width: 28,
    height: 1.5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.mutedGold,
  },
  emptyHeading: {
    ...DashboardTypography.cardSubheading,
    color: Colors.forestGreen,
  },
  emptyDescription: {
    ...DashboardTypography.bodyCompact,
    color: Colors.textSecondary,
  },
  metricsStack: {
    gap: Spacing.md,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  metricLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  metricValue: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.forestGreen,
  },
});
