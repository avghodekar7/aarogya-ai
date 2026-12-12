import { Check } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';

interface GuidedSessionProgressProps {
  poses: readonly YogaPoseCatalogItem[];
  currentIndex: number;
  completedPoseIndices: readonly number[];
}

export function GuidedSessionProgress({
  poses,
  currentIndex,
  completedPoseIndices,
}: GuidedSessionProgressProps) {
  const { isDesktop } = useResponsiveLayout();
  const total = poses.length;
  const completedCount = completedPoseIndices.length;
  const progressRatio = total > 0 ? Math.min(1, completedCount / total) : 0;

  return (
    <View style={[styles.card, Shadows.subtle]} accessibilityLabel="Session sequence progress">
      <View style={styles.topRow}>
        <Text style={styles.positionLabel}>
          {`Pose ${Math.min(currentIndex + 1, total)} of ${total}`}
        </Text>
        <Text style={styles.completedLabel}>
          {`${completedCount} completed · ${Math.max(0, total - completedCount - 1)} remaining after current`}
        </Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.trackFill, { width: `${Math.round(progressRatio * 100)}%` }]} />
      </View>

      <ScrollView
        horizontal={!isDesktop}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.stepsRow,
          isDesktop ? styles.stepsRowDesktop : null,
        ]}>
        {poses.map((pose, index) => {
          const isCompleted = completedPoseIndices.includes(index);
          const isCurrent = index === currentIndex;
          const stepState = isCurrent ? 'Current' : isCompleted ? 'Completed' : 'Upcoming';

          return (
            <View
              key={pose.id}
              accessibilityLabel={`${pose.englishName}: ${stepState}`}
              style={[
                styles.stepChip,
                isCurrent ? styles.stepChipCurrent : null,
                isCompleted && !isCurrent ? styles.stepChipCompleted : null,
              ]}>
              <View
                style={[
                  styles.indexCircle,
                  isCurrent ? styles.indexCircleCurrent : null,
                  isCompleted && !isCurrent ? styles.indexCircleCompleted : null,
                ]}>
                {isCompleted ? (
                  <Check
                    size={12}
                    color={isCurrent ? Colors.forestGreen : Colors.white}
                    strokeWidth={2.5}
                  />
                ) : (
                  <Text
                    style={[
                      styles.indexText,
                      isCurrent ? styles.indexTextCurrent : null,
                    ]}>
                    {index + 1}
                  </Text>
                )}
              </View>

              <View style={styles.stepCopy}>
                <Text
                  style={[
                    styles.stepTitle,
                    isCurrent ? styles.stepTitleCurrent : null,
                  ]}
                  numberOfLines={1}>
                  {pose.englishName}
                </Text>
                <Text
                  style={[
                    styles.stepTag,
                    isCurrent ? styles.stepTagCurrent : null,
                  ]}>
                  {stepState}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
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
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base,
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  positionLabel: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  completedLabel: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  track: {
    width: '100%',
    height: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.sm + 2,
  },
  stepsRowDesktop: {
    flexWrap: 'wrap',
  },
  stepChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 1,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    minWidth: 162,
  },
  stepChipCurrent: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  stepChipCompleted: {
    backgroundColor: Colors.sageSoft,
    borderColor: 'rgba(36, 75, 60, 0.22)',
  },
  indexCircle: {
    width: 24,
    height: 24,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexCircleCurrent: {
    backgroundColor: Colors.goldSoft,
    borderColor: Colors.goldSoft,
  },
  indexCircleCompleted: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  indexText: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 12,
    lineHeight: 15,
    color: Colors.textSecondary,
  },
  indexTextCurrent: {
    color: Colors.forestGreen,
  },
  stepCopy: {
    flexShrink: 1,
    gap: 1,
  },
  stepTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  stepTitleCurrent: {
    color: Colors.white,
  },
  stepTag: {
    ...DashboardTypography.eyebrowCompact,
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  stepTagCurrent: {
    color: Colors.goldSoft,
  },
});
