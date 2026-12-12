import { ArrowRight, Clock, Flower2 } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { EXPERIENCE_LEVEL_META } from '@/data/profileOptions';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaExperienceFormValues } from '@/types/onboarding';
import type { YogaSessionCompletionRecord } from '@/types/yoga';

interface ProgressYogaCardProps {
  lastSessionRecord: YogaSessionCompletionRecord | null;
  backendHistory: readonly YogaSessionCompletionRecord[];
  yogaExperience: YogaExperienceFormValues;
  onExploreYoga: () => void;
}

function formatElapsedDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds} sec`;
  return seconds > 0 ? `${minutes} min ${seconds} sec` : `${minutes} min`;
}

export function ProgressYogaCard({
  lastSessionRecord,
  backendHistory,
  yogaExperience,
  onExploreYoga,
}: ProgressYogaCardProps) {
  const experienceLabel = yogaExperience.experienceLevel
    ? EXPERIENCE_LEVEL_META[yogaExperience.experienceLevel].label
    : null;

  return (
    <View style={[styles.card, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.headerRow}>
        <View style={styles.titleCluster}>
          <View style={styles.iconBox}>
            <Flower2 size={18} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.titleCopy}>
            <Text style={styles.heading}>Practice & Session History</Text>
          </View>
        </View>

        {experienceLabel ? (
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>{experienceLabel} level</Text>
          </View>
        ) : null}
      </View>

      {/* Current sitting session retained in React memory (not persisted) */}
      {lastSessionRecord ? (
        <View style={styles.sessionCard}>
          <View style={styles.sessionTop}>
            <Text style={styles.sessionTitle}>{lastSessionRecord.routineTitle}</Text>
            <View style={styles.sittingTag}>
              <Text style={styles.sittingTagText}>Current sitting only · Not saved</Text>
            </View>
          </View>

          <Text style={styles.sessionMeta}>
            {lastSessionRecord.styleLabel} · {lastSessionRecord.completedPoseCount} of{' '}
            {lastSessionRecord.totalPoseCount} poses ·{' '}
            {formatElapsedDuration(lastSessionRecord.elapsedMs)}
          </Text>

          <Text style={styles.sessionStatus}>
            Outcome:{' '}
            {lastSessionRecord.status === 'completed' ? 'Completed session' : 'Ended early'}
          </Text>
        </View>
      ) : (
        <View style={styles.emptyBox}>
          <View style={styles.emptyIconRow}>
            <Clock size={16} color={Colors.forestGreen} strokeWidth={1.9} />
            <Text style={styles.emptyTitle}>No yoga sessions recorded yet</Text>
          </View>
        </View>
      )}

      {/* Backend persisted history slot */}
      <View style={styles.historySummary}>
        <Text style={styles.subHeading}>Saved Archive</Text>
        {backendHistory.length === 0 ? (
          <Text style={styles.archiveEmptyText}>0 synced sessions</Text>
        ) : null}
      </View>

      <Pressable
        onPress={onExploreYoga}
        accessibilityRole="button"
        accessibilityLabel="Go to Yoga module"
        style={({ pressed }) => [
          styles.actionButton,
          pressed ? styles.pressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Text style={styles.actionButtonLabel}>Open Yoga Practice</Text>
        <ArrowRight size={15} color={Colors.white} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  titleCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 4,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCopy: {
    gap: 2,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    color: Colors.sage,
  },
  heading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  levelBadge: {
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
  },
  levelBadgeText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  sessionCard: {
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: 6,
  },
  sessionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  sessionTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  sittingTag: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
  },
  sittingTagText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.deepCharcoal,
  },
  sessionMeta: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  sessionStatus: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  emptyBox: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: 6,
  },
  emptyIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  emptyBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  historySummary: {
    gap: 4,
    paddingTop: 2,
  },
  subHeading: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  archiveEmptyText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textMuted,
  },
  actionButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  actionButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.white,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
