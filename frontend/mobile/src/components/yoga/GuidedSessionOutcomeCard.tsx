import { CheckCircle2, Clock, PauseCircle, RotateCcw } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { GuidedPracticePhase, YogaRoutineDefinition } from '@/types/yoga';
import { formatElapsedDuration } from '@/utils/yogaHelpers';

interface GuidedSessionOutcomeCardProps {
  phase: Extract<GuidedPracticePhase, 'completed' | 'ended_early'>;
  routine: YogaRoutineDefinition;
  completedPoseCount: number;
  totalPoseCount: number;
  elapsedMs: number;
  onRestart: () => void;
  onResumeEarly: () => void;
  onBrowseLibrary: () => void;
  onReturnToYoga: () => void;
}

export function GuidedSessionOutcomeCard({
  phase,
  routine,
  completedPoseCount,
  totalPoseCount,
  elapsedMs,
  onRestart,
  onResumeEarly,
  onBrowseLibrary,
  onReturnToYoga,
}: GuidedSessionOutcomeCardProps) {
  const isCompleted = phase === 'completed';

  return (
    <View
      style={[styles.card, isCompleted ? styles.completedCard : styles.endedEarlyCard, Shadows.subtle]}
      accessibilityLabel={isCompleted ? 'Practice completed summary' : 'Session ended early summary'}>
      <View style={[styles.iconBox, isCompleted ? styles.completedIconBox : styles.earlyIconBox]}>
        {isCompleted ? (
          <CheckCircle2 size={28} color={Colors.forestGreen} strokeWidth={2} />
        ) : (
          <PauseCircle size={28} color={Colors.terracottaAccessible} strokeWidth={2} />
        )}
      </View>

      <Text style={styles.eyebrow}>
        {isCompleted ? 'SESSION COMPLETED' : 'ENDED EARLY'}
      </Text>

      <Text accessibilityRole="header" style={styles.heading}>
        {isCompleted ? 'Mindful Practice Complete' : 'Session Ended Early'}
      </Text>

      <Text style={styles.description}>
        {isCompleted
          ? `You finished all ${totalPoseCount} postures in ${routine.title}. Take a calm breath before returning to your day.`
          : `You stepped away from ${routine.title} early after completing ${completedPoseCount} of ${totalPoseCount} postures. You can resume where you paused or start fresh whenever you wish.`}
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Poses Practised</Text>
          <Text style={styles.statValue}>{`${completedPoseCount} / ${totalPoseCount}`}</Text>
        </View>

        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Session Duration</Text>
          <View style={styles.durationInline}>
            <Clock size={15} color={Colors.forestGreen} strokeWidth={2} />
            <Text style={styles.statValue}>{formatElapsedDuration(elapsedMs)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.honestyStrip}>
        <Text style={styles.honestyText}>
          Session summary reflects this sitting only. Practice history and personal progress
          tracking will be stored once backend wellness services are connected.
        </Text>
      </View>

      <View style={styles.actionsRow}>
        {!isCompleted ? (
          <Pressable
            onPress={onResumeEarly}
            accessibilityRole="button"
            accessibilityLabel="Resume session"
            style={({ pressed }) => [
              styles.primaryButton,
              Shadows.button,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.primaryButtonText}>Resume Session</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={onRestart}
            accessibilityRole="button"
            accessibilityLabel="Practise routine again"
            style={({ pressed }) => [
              styles.primaryButton,
              Shadows.button,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <RotateCcw size={15} color={Colors.white} strokeWidth={2.1} />
            <Text style={styles.primaryButtonText}>Practise Again</Text>
          </Pressable>
        )}

        <Pressable
          onPress={onReturnToYoga}
          accessibilityRole="button"
          accessibilityLabel="Return to Yoga Studio"
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed ? styles.pressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Text style={styles.secondaryButtonText}>Back to Yoga Studio</Text>
        </Pressable>

        <Pressable
          onPress={onBrowseLibrary}
          accessibilityRole="button"
          accessibilityLabel="Browse Yoga Library"
          style={({ pressed }) => [
            styles.ghostButton,
            pressed ? styles.pressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Text style={styles.ghostButtonText}>Yoga Library</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
    gap: Spacing.base,
  },
  completedCard: {
    backgroundColor: Colors.white,
  },
  endedEarlyCard: {
    backgroundColor: Colors.creamSurface,
  },
  iconBox: {
    width: 62,
    height: 62,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIconBox: {
    backgroundColor: Colors.sageSoft,
  },
  earlyIconBox: {
    backgroundColor: Colors.peachSoft,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  heading: {
    ...DashboardTypography.sectionHeadingDesktop,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  description: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 560,
  },
  statsRow: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },
  statTile: {
    flex: 1,
    minWidth: 0,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  durationInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statValue: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.forestGreen,
  },
  honestyStrip: {
    width: '100%',
    maxWidth: 560,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmSand,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm + 2,
  },
  honestyText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    marginTop: Spacing.sm,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    minHeight: 46,
  },
  primaryButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.white,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
  },
  secondaryButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  ghostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
  },
  ghostButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.86,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
