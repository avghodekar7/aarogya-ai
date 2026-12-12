import { TrendingUp } from 'lucide-react-native';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

interface ProgressOverviewHeroProps {
  isDesktop: boolean;
  hasSittingYogaSession: boolean;
  selectedGoalsCount: number;
}

export function ProgressOverviewHero({
  isDesktop,
  hasSittingYogaSession,
  selectedGoalsCount,
}: ProgressOverviewHeroProps) {
  return (
    <View style={[styles.heroCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.topRow}>
        <View style={styles.copyCol}>
          <Text style={isDesktop ? styles.titleDesktop : styles.titleMobile}>
            Your Progress
          </Text>
          <Text style={styles.subtitle}>
            Yoga, wellness, and goals synced in one place.
          </Text>
        </View>

        <View style={styles.iconFrame}>
          <TrendingUp size={22} color={Colors.forestGreen} strokeWidth={2} />
        </View>
      </View>

      <View style={styles.metricsStrip}>
        <View style={styles.metricTile}>
          <Text style={styles.metricLabel}>Yoga Sessions</Text>
          <Text style={styles.metricValue}>
            {hasSittingYogaSession ? '1 (this sitting)' : 'None yet'}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricTile}>
          <Text style={styles.metricLabel}>Selected Goals</Text>
          <Text style={styles.metricValue}>
            {selectedGoalsCount > 0 ? `${selectedGoalsCount} selected` : 'None yet'}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricTile}>
          <Text style={styles.metricLabel}>Sync Status</Text>
          <Text style={styles.metricValue}>Pending</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: Colors.deepGreen,
    padding: Spacing.xl + 2,
    gap: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.lg,
  },
  copyCol: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    letterSpacing: 1.2,
    color: Colors.sageSoft,
  },
  titleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.white,
  },
  titleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.white,
  },
  subtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: 'rgba(255, 255, 255, 0.84)',
    maxWidth: 560,
  },
  iconFrame: {
    width: 48,
    height: 48,
    borderRadius: Radii.card,
    backgroundColor: Colors.goldSoft,
    borderWidth: 1,
    borderColor: Colors.mutedGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricsStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  metricTile: {
    flex: 1,
    minWidth: 130,
    gap: 3,
  },
  divider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
  },
  metricLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.sageSoft,
  },
  metricValue: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.white,
  },
});
