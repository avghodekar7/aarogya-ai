import { Check, Wind } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { YogaPoseMedia } from '@/components/yoga/YogaPoseMedia';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';
import { extractBreathingCues } from '@/utils/yogaHelpers';

interface GuidedCurrentPoseStageProps {
  pose: YogaPoseCatalogItem;
  stepNumber: number;
  totalSteps: number;
  isPaused: boolean;
}

export function GuidedCurrentPoseStage({
  pose,
  stepNumber,
  totalSteps,
  isPaused,
}: GuidedCurrentPoseStageProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  const breathingCues = useMemo(() => extractBreathingCues(pose), [pose]);

  return (
    <View
      style={[styles.card, isDesktop ? styles.cardDesktop : null, Shadows.subtle]}
      accessibilityLabel={`Current pose: ${pose.englishName}`}>
      {/* Pose Photography */}
      <View
        style={[
          styles.mediaZone,
          isDesktop
            ? styles.mediaZoneDesktop
            : isTablet
              ? styles.mediaZoneTablet
              : styles.mediaZoneMobile,
        ]}>
        <YogaPoseMedia
          image={pose.image}
          imagePosition={pose.imagePosition}
          accessibilityLabel={pose.accessibilityLabel}
          imageStyle={styles.poseImage}
        />

        {isPaused ? (
          <View style={styles.pausedOverlay}>
            <View style={styles.pausedBadge}>
              <Text style={styles.pausedBadgeText}>PRACTICE PAUSED</Text>
            </View>
          </View>
        ) : null}
      </View>

      {/* Instructions & Guidance */}
      <View style={[styles.copyZone, isDesktop ? styles.copyZoneDesktop : null]}>
        <View style={styles.headerBlock}>
          <Text style={styles.eyebrow}>
            {`POSE ${stepNumber} OF ${totalSteps} · ${pose.categoryLabel.toUpperCase()} · ${pose.focusArea.toUpperCase()}`}
          </Text>
          <Text
            style={
              isDesktop
                ? DashboardTypography.mainGreetingTablet
                : DashboardTypography.mainGreetingMobile
            }>
            {pose.englishName}
          </Text>
          <Text style={styles.sanskritTitle}>{pose.sanskritName}</Text>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.subHeading}>Practice Steps</Text>
          <View style={styles.stepsList}>
            {pose.steps.map((step, index) => (
              <View key={step} style={styles.stepItem}>
                <View style={styles.stepIndex}>
                  <Text style={styles.stepIndexText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.subHeading}>Alignment Cues</Text>
          <View style={styles.cuesList}>
            {pose.alignmentCues.map((cue) => (
              <View key={cue} style={styles.cueItem}>
                <View style={styles.cueIconCircle}>
                  <Check size={12} color={Colors.forestGreen} strokeWidth={2.4} />
                </View>
                <Text style={styles.cueText}>{cue}</Text>
              </View>
            ))}
          </View>
        </View>

        {breathingCues.length > 0 ? (
          <View style={styles.breathBox} accessibilityLabel="Breathing guidance">
            <View style={styles.breathHeader}>
              <Wind size={15} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.breathTitle}>Breathing Guidance</Text>
            </View>
            <View style={styles.breathList}>
              {breathingCues.map((line) => (
                <Text key={line} style={styles.breathLine}>
                  • {line}
                </Text>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  cardDesktop: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  mediaZone: {
    backgroundColor: Colors.warmSand,
    position: 'relative',
    overflow: 'hidden',
  },
  mediaZoneDesktop: {
    width: '44%',
    minHeight: 480,
  },
  mediaZoneTablet: {
    width: '100%',
    height: 360,
  },
  mediaZoneMobile: {
    width: '100%',
    height: 300,
  },
  poseImage: {
    width: '100%',
    height: '100%',
  },
  pausedOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(25, 55, 45, 0.42)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pausedBadge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
    borderWidth: 1,
    borderColor: Colors.white,
  },
  pausedBadgeText: {
    ...DashboardTypography.eyebrow,
    color: Colors.deepGreen,
  },
  copyZone: {
    flex: 1,
    minWidth: 0,
    padding: Spacing.lg + 2,
    gap: Spacing.lg,
  },
  copyZoneDesktop: {
    paddingHorizontal: Spacing.xl + 2,
    paddingVertical: Spacing.xl,
  },
  headerBlock: {
    gap: 4,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  sanskritTitle: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
    color: Colors.forestGreen,
  },
  sectionBlock: {
    gap: Spacing.sm + 2,
  },
  subHeading: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 21,
    color: Colors.textPrimary,
  },
  stepsList: {
    gap: Spacing.sm + 3,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  stepIndex: {
    width: 24,
    height: 24,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepIndexText: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 12,
    lineHeight: 15,
    color: Colors.forestGreen,
  },
  stepText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  cuesList: {
    gap: Spacing.sm + 1,
  },
  cueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 3,
  },
  cueIconCircle: {
    width: 22,
    height: 22,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  cueText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
    flex: 1,
    minWidth: 0,
  },
  breathBox: {
    borderRadius: Radii.input,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.infoBorder,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    gap: 6,
  },
  breathHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  breathTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  breathList: {
    gap: 4,
  },
  breathLine: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
});
