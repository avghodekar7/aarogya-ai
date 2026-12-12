import { ArrowRight, Award, CheckCircle2, Target } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { WELLNESS_GOAL_META } from '@/data/profileOptions';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { WellnessGoalId } from '@/types/onboarding';
import type { ProgressAchievementRecord } from '@/types/progress';

interface ProgressGoalsAchievementsCardProps {
  selectedGoals: readonly WellnessGoalId[];
  achievedGoalIds: readonly string[];
  achievements: readonly ProgressAchievementRecord[];
  onManageGoalsInProfile: () => void;
}

export function ProgressGoalsAchievementsCard({
  selectedGoals,
  achievedGoalIds,
  achievements,
  onManageGoalsInProfile,
}: ProgressGoalsAchievementsCardProps) {
  return (
    <View style={[styles.card, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.headerRow}>
        <View style={styles.titleCluster}>
          <View style={styles.iconBox}>
            <Award size={18} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.titleCopy}>
            <Text style={styles.heading}>Personal Goals & Achievements</Text>
          </View>
        </View>
      </View>

      {/* Selected Goals vs Achieved Goals */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Target size={15} color={Colors.forestGreen} strokeWidth={2} />
          <Text style={styles.sectionTitle}>Selected Wellness Goals</Text>
        </View>

        {selectedGoals.length > 0 ? (
          <View style={styles.chipsRow}>
            {selectedGoals.map((goalId) => {
              const isAchieved = achievedGoalIds.includes(goalId);
              return (
                <View
                  key={goalId}
                  style={[styles.goalChip, isAchieved ? styles.goalChipAchieved : null]}>
                  {isAchieved ? (
                    <CheckCircle2 size={13} color={Colors.white} strokeWidth={2} />
                  ) : null}
                  <Text
                    style={[
                      styles.goalChipText,
                      isAchieved ? styles.goalChipTextAchieved : null,
                    ]}>
                    {WELLNESS_GOAL_META[goalId].label}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No wellness goals selected</Text>
          </View>
        )}
      </View>

      {/* Achieved Goals */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <CheckCircle2 size={15} color={Colors.sage} strokeWidth={2} />
          <Text style={styles.sectionTitle}>Achieved Goals</Text>
        </View>
        <Text style={styles.distinctionText}>
          {achievedGoalIds.length === 0
            ? '0 achieved · Pending backend verification'
            : `${achievedGoalIds.length} goals achieved`}
        </Text>
      </View>

      {/* Achievements & Milestones */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Award size={15} color={Colors.mutedGold} strokeWidth={2} />
          <Text style={styles.sectionTitle}>Achievements & Milestones</Text>
        </View>

        {achievements.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No milestones unlocked yet</Text>
          </View>
        ) : null}
      </View>

      <Pressable
        onPress={onManageGoalsInProfile}
        accessibilityRole="button"
        accessibilityLabel="Manage wellness goals in Profile"
        style={({ pressed }) => [
          styles.secondaryButton,
          pressed ? styles.pressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Text style={styles.secondaryButtonLabel}>Manage Goals in Profile</Text>
        <ArrowRight size={15} color={Colors.forestGreen} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.goldSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    backgroundColor: Colors.goldSoft,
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
    color: Colors.forestGreen,
  },
  heading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  sectionBlock: {
    gap: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  goalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
  goalChipAchieved: {
    backgroundColor: Colors.forestGreen,
  },
  goalChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  goalChipTextAchieved: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  distinctionText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  emptyBox: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: 4,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  emptyBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  secondaryButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.button,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 3,
  },
  secondaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
