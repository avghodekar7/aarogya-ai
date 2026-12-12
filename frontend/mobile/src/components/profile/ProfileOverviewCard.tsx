import { ArrowRight, Edit3, Mail, Sparkles, User } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { EXPERIENCE_LEVEL_META } from '@/data/profileOptions';
import {
  BRAND_TAGLINE,
  Colors,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type {
  PersonalDetailsFormValues,
  WellnessGoalsFormValues,
  YogaExperienceFormValues,
} from '@/types/onboarding';
import type { ProfileAccountIdentity } from '@/types/profile';

interface ProfileOverviewCardProps {
  account: ProfileAccountIdentity;
  personalDetails: PersonalDetailsFormValues;
  yogaExperience: YogaExperienceFormValues;
  wellnessGoals: WellnessGoalsFormValues;
  hasLocalSessionData: boolean;
  isDesktop: boolean;
  onEditProfile: () => void;
  onStartOnboarding: () => void;
}

function deriveInitials(fullName: string): string | null {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return null;
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileOverviewCard({
  account,
  personalDetails,
  yogaExperience,
  wellnessGoals,
  hasLocalSessionData,
  isDesktop,
  onEditProfile,
  onStartOnboarding,
}: ProfileOverviewCardProps) {
  const trimmedName = personalDetails.fullName.trim();
  const initials = deriveInitials(trimmedName);
  const experienceLabel = yogaExperience.experienceLevel
    ? EXPERIENCE_LEVEL_META[yogaExperience.experienceLevel].label
    : null;
  const goalsCount = wellnessGoals.selectedGoals.length;

  return (
    <View style={[styles.card, !isDesktop ? styles.cardMobile : null, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.topRow}>
        <View style={styles.identityCluster}>
          <View style={styles.avatarCircle}>
            {initials ? (
              <Text style={styles.avatarInitials}>{initials}</Text>
            ) : (
              <User size={26} color={Colors.forestGreen} strokeWidth={1.9} />
            )}
          </View>

          <View style={styles.identityCopy}>
            <View style={styles.eyebrowRow}>
              <View
                style={[
                  styles.statusBadge,
                  hasLocalSessionData ? styles.statusBadgeSession : styles.statusBadgeUnconnected,
                ]}>
                <Text
                  style={[
                    styles.statusBadgeText,
                    hasLocalSessionData
                      ? styles.statusBadgeTextSession
                      : styles.statusBadgeTextUnconnected,
                  ]}>
                  {hasLocalSessionData ? 'Session draft only' : 'Account not connected'}
                </Text>
              </View>
            </View>

            <Text style={[styles.nameHeading, !trimmedName ? styles.nameEmpty : null]}>
              {trimmedName || 'No profile name added yet'}
            </Text>

            <View style={styles.emailRow}>
              <Mail size={14} color={Colors.textMuted} strokeWidth={1.8} />
              <Text style={styles.emailText}>
                {account.email ?? 'Account email unavailable · Backend sign-in not connected'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <Text style={styles.editorialQuote}>{BRAND_TAGLINE}</Text>

      <View style={styles.summaryStrip}>
        <View style={styles.summaryTile}>
          <Text style={styles.summaryLabel}>Yoga Experience</Text>
          <Text style={[styles.summaryValue, !experienceLabel ? styles.summaryEmpty : null]}>
            {experienceLabel ?? 'Not configured'}
          </Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.summaryTile}>
          <Text style={styles.summaryLabel}>Wellness Goals</Text>
          <Text style={[styles.summaryValue, goalsCount === 0 ? styles.summaryEmpty : null]}>
            {goalsCount === 0
              ? 'None selected'
              : goalsCount === 1
                ? '1 goal selected'
                : `${goalsCount} goals selected`}
          </Text>
        </View>
      </View>

      <View style={[styles.actionsRow, !isDesktop ? styles.actionsRowMobile : null]}>
        <Pressable
          onPress={onEditProfile}
          accessibilityRole="button"
          accessibilityLabel="Edit Profile"
          style={({ pressed }) => [
            styles.primaryButton,
            pressed ? styles.buttonPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Edit3 size={16} color={Colors.white} strokeWidth={2} />
          <Text style={styles.primaryButtonLabel}>Edit Profile</Text>
        </Pressable>

        <Pressable
          onPress={onStartOnboarding}
          accessibilityRole="button"
          accessibilityLabel="Complete onboarding flow"
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed ? styles.buttonPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Sparkles size={15} color={Colors.forestGreen} strokeWidth={1.9} />
          <Text style={styles.secondaryButtonLabel}>
            {hasLocalSessionData ? 'Revisit Onboarding' : 'Complete Onboarding'}
          </Text>
          <ArrowRight size={14} color={Colors.forestGreen} strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  cardMobile: {
    padding: Spacing.lg,
    gap: Spacing.md + 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  identityCluster: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md + 2,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1.5,
    borderColor: 'rgba(36, 75, 60, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 26,
    color: Colors.forestGreen,
  },
  identityCopy: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    color: Colors.sage,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  statusBadgeSession: {
    backgroundColor: Colors.goldSoft,
    borderColor: 'rgba(213, 183, 122, 0.55)',
  },
  statusBadgeUnconnected: {
    backgroundColor: Colors.warmSand,
    borderColor: Colors.borderSubtle,
  },
  statusBadgeText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
  },
  statusBadgeTextSession: {
    color: Colors.deepCharcoal,
  },
  statusBadgeTextUnconnected: {
    color: Colors.textSecondary,
  },
  nameHeading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 28,
    color: Colors.deepCharcoal,
  },
  nameEmpty: {
    color: Colors.textSecondary,
    fontFamily: FontFamilies.headingSemiBold,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  emailText: {
    flex: 1,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  editorialQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.forestGreen,
  },
  summaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  summaryTile: {
    flex: 1,
    gap: 4,
  },
  summaryDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: Colors.borderSubtle,
  },
  summaryLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textMuted,
  },
  summaryValue: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  summaryEmpty: {
    color: Colors.textSecondary,
    fontFamily: FontFamilies.bodyMedium,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  actionsRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.input,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  primaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.white,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 4,
  },
  secondaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
