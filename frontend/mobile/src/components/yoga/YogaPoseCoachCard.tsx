import { ArrowUpRight, ScanLine } from 'lucide-react-native';
import React from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

const POSE_COACH_IMAGE = require('@/assets/images/yoga-pose-coach.jpg');

interface YogaPoseCoachCardProps {
  onPreviewPress: () => void;
}

const CAPABILITY_PILLARS = [
  'Pose classification',
  'Alignment landmarks',
  'Gentle corrective cues',
] as const;

export function YogaPoseCoachCard({ onPreviewPress }: YogaPoseCoachCardProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  return (
    <View
      style={[styles.card, isDesktop ? styles.cardDesktop : null, Shadows.subtle]}
      accessibilityLabel="AI Pose Correction feature preview">
      <View
        style={[
          styles.mediaZone,
          isDesktop ? styles.mediaZoneDesktop : isTablet ? styles.mediaZoneTablet : styles.mediaZoneMobile,
        ]}>
        <ImageBackground
          source={POSE_COACH_IMAGE}
          resizeMode="cover"
          style={styles.mediaBg}
          imageStyle={styles.mediaImg}
          accessibilityLabel="Indian yoga practitioner balancing on one leg with Anjali mudra on the Narmada riverfront"
        />
      </View>

      <View style={[styles.copyZone, isDesktop ? styles.copyZoneDesktop : null]}>
        <View style={styles.badgeRow}>
          <View style={styles.featureBadge}>
            <ScanLine size={14} color={Colors.mutedGold} strokeWidth={2} />
            <Text style={styles.badgeLabel}>AI POSE CORRECTION · PENDING ML</Text>
          </View>
        </View>

        <View style={styles.textGroup}>
          <Text style={styles.heading}>Guided Alignment Feedback</Text>
          <Text style={styles.description}>
            Posture detection and real-time corrective guidance are pending ML integration.
          </Text>
        </View>

        <View style={styles.pillarsRow}>
          {CAPABILITY_PILLARS.map((pillar) => (
            <View key={pillar} style={styles.pillarTag}>
              <Text style={styles.pillarText}>{pillar}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footerRow}>
          <Pressable
            onPress={onPreviewPress}
            accessibilityRole="button"
            accessibilityLabel="Open AI Pose Correction screen"
            style={({ pressed }) => [
              styles.ctaButton,
              pressed ? styles.ctaButtonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.ctaLabel}>Open Pose Correction</Text>
            <ArrowUpRight size={16} color={Colors.deepGreen} strokeWidth={2.2} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.deepGreen,
    borderWidth: 1,
    borderColor: Colors.forestGreen,
    overflow: 'hidden',
  },
  cardDesktop: {
    flexDirection: 'row',
    minHeight: 276,
  },
  mediaZone: {
    backgroundColor: Colors.forestGreen,
  },
  mediaZoneDesktop: {
    width: '36%',
    minHeight: 300,
  },
  mediaZoneTablet: {
    width: '100%',
    height: 280,
  },
  mediaZoneMobile: {
    width: '100%',
    height: 240,
  },
  mediaBg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  mediaImg: {
    width: '100%',
    height: '100%',
  },
  copyZone: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg + 2,
    gap: Spacing.base,
    justifyContent: 'space-between',
  },
  copyZoneDesktop: {
    paddingHorizontal: Spacing.xl + 4,
    paddingVertical: Spacing.xl,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(213, 183, 122, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(213, 183, 122, 0.34)',
  },
  badgeLabel: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.mutedGold,
  },
  textGroup: {
    gap: Spacing.xs + 2,
  },
  heading: {
    ...DashboardTypography.sectionHeadingMobile,
    fontSize: 23,
    lineHeight: 30,
    color: Colors.white,
  },
  description: {
    ...DashboardTypography.bodyCompact,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(247, 242, 234, 0.88)',
    maxWidth: 620,
  },
  pillarsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  pillarTag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(233, 240, 234, 0.18)',
  },
  pillarText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.sageSoft,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.goldSoft,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    minHeight: 44,
  },
  ctaButtonPressed: {
    backgroundColor: Colors.warmSand,
  },
  ctaLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.deepGreen,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
