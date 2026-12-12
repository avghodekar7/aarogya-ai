import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AarogyaWordmark } from '@/components/brand/AarogyaWordmark';
import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';

interface OnboardingProgressHeaderProps {
  currentStep: number;
  totalSteps: number;
  stepTitle?: string;
  showWordmark?: boolean;
}

export function OnboardingProgressHeader({
  currentStep,
  totalSteps,
  stepTitle,
  showWordmark = true,
}: OnboardingProgressHeaderProps) {
  const clampedStep = Math.min(Math.max(currentStep, 1), totalSteps);
  const progressPercent = (clampedStep / totalSteps) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {showWordmark ? (
          <AarogyaWordmark variant="dark" size="sm" />
        ) : stepTitle ? (
          <Text style={styles.stepTitleText}>{stepTitle}</Text>
        ) : (
          <View />
        )}

        <Text
          style={styles.stepCounter}
          accessibilityLabel={`Step ${clampedStep} of ${totalSteps}`}>
          Step {clampedStep} of {totalSteps}
        </Text>
      </View>

      <View
        style={styles.track}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: totalSteps, now: clampedStep }}>
        <View style={[styles.fill, { width: `${progressPercent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  stepTitleText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Colors.terracottaAccessible,
  },
  stepCounter: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  track: {
    height: 5,
    width: '100%',
    borderRadius: Radii.pill,
    backgroundColor: Colors.paleSage,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
  },
});
