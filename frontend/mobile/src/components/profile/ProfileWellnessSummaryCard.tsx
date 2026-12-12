import {
  Activity,
  Calendar,
  Compass,
  Edit3,
  HeartHandshake,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AFFECTED_AREA_META,
  EQUIPMENT_OPTION_META,
  EXPERIENCE_LEVEL_META,
  INJURY_STATUS_META,
  MOVEMENT_RESTRICTION_META,
  PRACTICE_DURATION_META,
  PRACTICE_FREQUENCY_META,
  PRACTICE_INTENSITY_META,
  PREFERRED_TIME_META,
  WELLNESS_GOAL_META,
} from '@/data/profileOptions';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type {
  HealthSafetyFormValues,
  LifestylePreferencesFormValues,
  PersonalDetailsFormValues,
  WellnessGoalsFormValues,
  YogaExperienceFormValues,
} from '@/types/onboarding';
import type { ProfileSectionKey } from '@/types/profile';
import { calculateAgeFromDob, formatDobDisplay } from '@/utils/onboardingValidation';

interface ProfileWellnessSummaryCardProps {
  personalDetails: PersonalDetailsFormValues;
  yogaExperience: YogaExperienceFormValues;
  wellnessGoals: WellnessGoalsFormValues;
  lifestylePreferences: LifestylePreferencesFormValues;
  healthSafety: HealthSafetyFormValues;
  onEditSection: (section: ProfileSectionKey) => void;
}

function formatHeightDisplay(details: PersonalDetailsFormValues): string | null {
  if (details.heightUnit === 'cm') {
    const val = details.heightCm.trim();
    return val ? `${val} cm` : null;
  }
  const feet = details.heightFeet.trim();
  const inches = details.heightInches.trim();
  if (!feet && !inches) return null;
  return `${feet || '0'} ft ${inches || '0'} in`;
}

function formatWeightDisplay(details: PersonalDetailsFormValues): string | null {
  const val = details.weightValue.trim();
  if (!val) return null;
  return `${val} ${details.weightUnit}`;
}

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  actionLabel: string;
  onPressAction: () => void;
}

function SectionHeader({ icon, title, actionLabel, onPressAction }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleCluster}>
        <View style={styles.sectionIconBadge}>{icon}</View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>

      <Pressable
        onPress={onPressAction}
        accessibilityRole="button"
        accessibilityLabel={`${actionLabel} ${title}`}
        style={({ pressed }) => [
          styles.editChip,
          pressed ? styles.editChipPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Edit3 size={13} color={Colors.forestGreen} strokeWidth={2} />
        <Text style={styles.editChipLabel}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

function EmptySectionNotice({ message }: { message: string }) {
  return (
    <View style={styles.emptyNoticeBox}>
      <Text style={styles.emptyNoticeText}>{message}</Text>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export function ProfileWellnessSummaryCard({
  personalDetails,
  yogaExperience,
  wellnessGoals,
  lifestylePreferences,
  healthSafety,
  onEditSection,
}: ProfileWellnessSummaryCardProps) {
  const hasPersonalDetails =
    Boolean(personalDetails.fullName.trim()) ||
    Boolean(personalDetails.dateOfBirth) ||
    Boolean(formatHeightDisplay(personalDetails)) ||
    Boolean(formatWeightDisplay(personalDetails));

  const hasYogaExperience =
    Boolean(yogaExperience.experienceLevel) ||
    Boolean(yogaExperience.practiceFrequency) ||
    Boolean(yogaExperience.practiceDuration);

  const hasWellnessGoals = wellnessGoals.selectedGoals.length > 0;

  const hasLifestylePreferences =
    Boolean(lifestylePreferences.sessionDuration) ||
    Boolean(lifestylePreferences.preferredTime) ||
    Boolean(lifestylePreferences.practiceIntensity) ||
    lifestylePreferences.availableEquipment.length > 0;

  const hasHealthSafety =
    Boolean(healthSafety.injuryStatus) ||
    healthSafety.affectedAreas.length > 0 ||
    healthSafety.movementRestrictions.length > 0 ||
    Boolean(healthSafety.additionalNotes.trim());

  const heightDisplay = formatHeightDisplay(personalDetails);
  const weightDisplay = formatWeightDisplay(personalDetails);

  return (
    <View style={[styles.containerCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderCopy}>
          <Text style={styles.cardHeading}>Your Practice Foundation</Text>
          <Text style={styles.cardSubtitle}>
            Session edits apply locally until backend persistence is connected.
          </Text>
        </View>
      </View>

      {/* 1. Personal Details */}
      <View style={styles.subSection}>
        <SectionHeader
          icon={<UserCheck size={16} color={Colors.forestGreen} strokeWidth={1.9} />}
          title="Personal Details"
          actionLabel={hasPersonalDetails ? 'Edit' : 'Add'}
          onPressAction={() => onEditSection('personal_details')}
        />
        {hasPersonalDetails ? (
          <View style={styles.infoGrid}>
            <InfoRow
              label="Full name"
              value={personalDetails.fullName.trim() || 'Not provided'}
            />
            <InfoRow
              label="Date of birth"
              value={
                personalDetails.dateOfBirth
                  ? `${formatDobDisplay(personalDetails.dateOfBirth)} (Age ${calculateAgeFromDob(
                      personalDetails.dateOfBirth
                    )})`
                  : 'Not provided'
              }
            />
            <InfoRow label="Height" value={heightDisplay ?? 'Optional · Not provided'} />
            <InfoRow label="Weight" value={weightDisplay ?? 'Optional · Not provided'} />
          </View>
        ) : (
          <EmptySectionNotice message="No personal details added yet." />
        )}
      </View>

      {/* 2. Yoga Experience */}
      <View style={styles.subSection}>
        <SectionHeader
          icon={<Compass size={16} color={Colors.forestGreen} strokeWidth={1.9} />}
          title="Yoga Experience"
          actionLabel={hasYogaExperience ? 'Edit' : 'Add'}
          onPressAction={() => onEditSection('yoga_experience')}
        />
        {hasYogaExperience ? (
          <View style={styles.infoGrid}>
            <InfoRow
              label="Experience level"
              value={
                yogaExperience.experienceLevel
                  ? EXPERIENCE_LEVEL_META[yogaExperience.experienceLevel].label
                  : 'Not selected'
              }
            />
            <InfoRow
              label="Practice frequency"
              value={
                yogaExperience.practiceFrequency
                  ? PRACTICE_FREQUENCY_META[yogaExperience.practiceFrequency].label
                  : 'Not selected'
              }
            />
            <InfoRow
              label="Practice history"
              value={
                yogaExperience.practiceDuration
                  ? PRACTICE_DURATION_META[yogaExperience.practiceDuration].label
                  : 'Not selected'
              }
            />
          </View>
        ) : (
          <EmptySectionNotice message="No yoga experience set yet." />
        )}
      </View>

      {/* 3. Wellness Goals */}
      <View style={styles.subSection}>
        <SectionHeader
          icon={<HeartHandshake size={16} color={Colors.forestGreen} strokeWidth={1.9} />}
          title="Wellness Goals"
          actionLabel={hasWellnessGoals ? 'Edit' : 'Select'}
          onPressAction={() => onEditSection('wellness_goals')}
        />
        {hasWellnessGoals ? (
          <View style={styles.chipsRow}>
            {wellnessGoals.selectedGoals.map((goalId) => (
              <View key={goalId} style={styles.sageChip}>
                <Sparkles size={12} color={Colors.forestGreen} strokeWidth={2} />
                <Text style={styles.sageChipText}>{WELLNESS_GOAL_META[goalId].label}</Text>
              </View>
            ))}
          </View>
        ) : (
          <EmptySectionNotice message="No wellness goals selected yet." />
        )}
      </View>

      {/* 4. Lifestyle & Practice Preferences */}
      <View style={styles.subSection}>
        <SectionHeader
          icon={<Calendar size={16} color={Colors.forestGreen} strokeWidth={1.9} />}
          title="Lifestyle & Practice Preferences"
          actionLabel={hasLifestylePreferences ? 'Edit' : 'Add'}
          onPressAction={() => onEditSection('lifestyle_preferences')}
        />
        {hasLifestylePreferences ? (
          <View style={styles.sectionBodyStack}>
            <View style={styles.infoGrid}>
              <InfoRow
                label="Session length"
                value={
                  lifestylePreferences.sessionDuration
                    ? `${lifestylePreferences.sessionDuration} minutes`
                    : 'Not selected'
                }
              />
              <InfoRow
                label="Preferred time"
                value={
                  lifestylePreferences.preferredTime
                    ? PREFERRED_TIME_META[lifestylePreferences.preferredTime].label
                    : 'Not selected'
                }
              />
              <InfoRow
                label="Practice intensity"
                value={
                  lifestylePreferences.practiceIntensity
                    ? PRACTICE_INTENSITY_META[lifestylePreferences.practiceIntensity].label
                    : 'Not selected'
                }
              />
            </View>
            {lifestylePreferences.availableEquipment.length > 0 ? (
              <View style={styles.chipsRow}>
                {lifestylePreferences.availableEquipment.map((eqId) => (
                  <View key={eqId} style={styles.sandChip}>
                    <Activity size={12} color={Colors.deepCharcoal} strokeWidth={1.8} />
                    <Text style={styles.sandChipText}>{EQUIPMENT_OPTION_META[eqId].label}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        ) : (
          <EmptySectionNotice message="No session preferences set yet." />
        )}
      </View>

      {/* 5. Health & Safety Considerations */}
      <View style={[styles.subSection, styles.subSectionLast]}>
        <SectionHeader
          icon={<ShieldAlert size={16} color={Colors.forestGreen} strokeWidth={1.9} />}
          title="Health & Safety Considerations"
          actionLabel={hasHealthSafety ? 'Edit' : 'Add'}
          onPressAction={() => onEditSection('health_safety')}
        />
        {hasHealthSafety ? (
          <View style={styles.sectionBodyStack}>
            <View style={styles.infoGrid}>
              <InfoRow
                label="Injury or pain"
                value={
                  healthSafety.injuryStatus
                    ? INJURY_STATUS_META[healthSafety.injuryStatus].label
                    : 'Not specified'
                }
              />
              {healthSafety.affectedAreas.length > 0 ? (
                <InfoRow
                  label="Affected areas"
                  value={healthSafety.affectedAreas
                    .map((area) => AFFECTED_AREA_META[area].label)
                    .join(', ')}
                />
              ) : null}
              {healthSafety.movementRestrictions.length > 0 ? (
                <InfoRow
                  label="Movement guidance"
                  value={healthSafety.movementRestrictions
                    .map((item) => MOVEMENT_RESTRICTION_META[item].label)
                    .join(', ')}
                />
              ) : null}
              {healthSafety.additionalNotes.trim() ? (
                <InfoRow label="Notes" value={healthSafety.additionalNotes.trim()} />
              ) : null}
            </View>
          </View>
        ) : (
          <EmptySectionNotice message="No health or movement considerations recorded yet." />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  cardHeader: {
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  cardHeaderCopy: {
    gap: 6,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    color: Colors.sage,
  },
  cardHeading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 20,
    lineHeight: 26,
    color: Colors.deepCharcoal,
  },
  cardSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  subSection: {
    gap: Spacing.sm + 4,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  subSectionLast: {
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  sectionTitleCluster: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  sectionIconBadge: {
    width: 30,
    height: 30,
    borderRadius: Radii.sm,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    flex: 1,
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 21,
    color: Colors.deepCharcoal,
  },
  editChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  editChipPressed: {
    opacity: 0.78,
  },
  editChipLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  emptyNoticeBox: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  emptyNoticeText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  sectionBodyStack: {
    gap: Spacing.sm + 2,
  },
  infoGrid: {
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.dividerHairline,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    gap: Spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  infoLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textMuted,
    minWidth: 112,
  },
  infoValue: {
    flex: 1,
    textAlign: 'right',
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  sageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 6,
  },
  sageChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  sandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.warmSand,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 6,
  },
  sandChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.deepCharcoal,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
