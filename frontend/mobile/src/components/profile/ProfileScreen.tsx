import { type Href, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { ProfileAccountSettingsCard } from '@/components/profile/ProfileAccountSettingsCard';
import { ProfileOverviewCard } from '@/components/profile/ProfileOverviewCard';
import { ProfileSectionEditorModal } from '@/components/profile/ProfileSectionEditorModal';
import { ProfileWellnessSummaryCard } from '@/components/profile/ProfileWellnessSummaryCard';
import { useOnboardingSession } from '@/context/OnboardingSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import {
  requestAccountLogout,
  UNAVAILABLE_ACCOUNT_IDENTITY,
} from '@/services/profileService';
import { Colors, FontFamilies, Spacing } from '@/theme/tokens';
import type { ProfileSectionKey } from '@/types/profile';

export function ProfileScreen() {
  const router = useRouter();
  const {
    personalDetails,
    setPersonalDetails,
    yogaExperience,
    setYogaExperience,
    wellnessGoals,
    setWellnessGoals,
    lifestylePreferences,
    setLifestylePreferences,
    healthSafety,
    setHealthSafety,
  } = useOnboardingSession();

  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToLoginPreview,
  } = useDashboardNavigation('profile');

  const [editingSection, setEditingSection] = useState<ProfileSectionKey | null>(null);

  const hasLocalSessionData = useMemo(() => {
    return (
      Boolean(personalDetails.fullName.trim()) ||
      Boolean(personalDetails.dateOfBirth) ||
      Boolean(personalDetails.heightCm.trim()) ||
      Boolean(personalDetails.heightFeet.trim()) ||
      Boolean(personalDetails.weightValue.trim()) ||
      Boolean(yogaExperience.experienceLevel) ||
      Boolean(yogaExperience.practiceFrequency) ||
      Boolean(yogaExperience.practiceDuration) ||
      wellnessGoals.selectedGoals.length > 0 ||
      Boolean(lifestylePreferences.sessionDuration) ||
      Boolean(lifestylePreferences.preferredTime) ||
      Boolean(lifestylePreferences.practiceIntensity) ||
      lifestylePreferences.availableEquipment.length > 0 ||
      Boolean(healthSafety.injuryStatus) ||
      healthSafety.affectedAreas.length > 0 ||
      healthSafety.movementRestrictions.length > 0 ||
      Boolean(healthSafety.additionalNotes.trim())
    );
  }, [
    personalDetails,
    yogaExperience,
    wellnessGoals,
    lifestylePreferences,
    healthSafety,
  ]);

  const handleOpenOnboarding = () => {
    clearNotice();
    router.push('/onboarding/personal-details' as Href);
  };

  const handleLogoutPress = async () => {
    const result = await requestAccountLogout();
    setNotice({
      key: 'logout',
      variant: result.status === 'error' ? 'error' : 'info',
      message: result.message,
      showLoginAction: true,
    });
  };

  const handleCloseEditor = (feedbackMessage?: string) => {
    setEditingSection(null);
    if (feedbackMessage) {
      setNotice({
        key: 'profile_session_update',
        variant: 'info',
        message: feedbackMessage,
      });
    }
  };

  return (
    <DashboardShell
      activeNavKey="profile"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <View style={styles.pageHeader}>
            <Text style={isDesktop ? styles.pageTitleDesktop : styles.pageTitleMobile}>
              Your Profile
            </Text>
            <Text style={styles.pageSubtitle}>
              Manage your practice foundation and account settings.
            </Text>
          </View>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {isDesktop ? (
            <View style={styles.desktopColumns}>
              <View style={styles.leftColumn}>
                <ProfileOverviewCard
                  account={UNAVAILABLE_ACCOUNT_IDENTITY}
                  personalDetails={personalDetails}
                  yogaExperience={yogaExperience}
                  wellnessGoals={wellnessGoals}
                  hasLocalSessionData={hasLocalSessionData}
                  isDesktop={isDesktop}
                  onEditProfile={() => setEditingSection('personal_details')}
                  onStartOnboarding={handleOpenOnboarding}
                />

                <ProfileAccountSettingsCard
                  onOpenPersonalInfo={() => setEditingSection('personal_details')}
                  onOpenOnboarding={handleOpenOnboarding}
                  onLogoutPress={handleLogoutPress}
                />
              </View>

              <View style={styles.rightColumn}>
                <ProfileWellnessSummaryCard
                  personalDetails={personalDetails}
                  yogaExperience={yogaExperience}
                  wellnessGoals={wellnessGoals}
                  lifestylePreferences={lifestylePreferences}
                  healthSafety={healthSafety}
                  onEditSection={setEditingSection}
                />
              </View>
            </View>
          ) : (
            <View style={styles.mobileStack}>
              <ProfileOverviewCard
                account={UNAVAILABLE_ACCOUNT_IDENTITY}
                personalDetails={personalDetails}
                yogaExperience={yogaExperience}
                wellnessGoals={wellnessGoals}
                hasLocalSessionData={hasLocalSessionData}
                isDesktop={isDesktop}
                onEditProfile={() => setEditingSection('personal_details')}
                onStartOnboarding={handleOpenOnboarding}
              />

              <ProfileWellnessSummaryCard
                personalDetails={personalDetails}
                yogaExperience={yogaExperience}
                wellnessGoals={wellnessGoals}
                lifestylePreferences={lifestylePreferences}
                healthSafety={healthSafety}
                onEditSection={setEditingSection}
              />

              <ProfileAccountSettingsCard
                onOpenPersonalInfo={() => setEditingSection('personal_details')}
                onOpenOnboarding={handleOpenOnboarding}
                onLogoutPress={handleLogoutPress}
              />
            </View>
          )}

          <ProfileSectionEditorModal
            visibleSection={editingSection}
            personalDetails={personalDetails}
            yogaExperience={yogaExperience}
            wellnessGoals={wellnessGoals}
            lifestylePreferences={lifestylePreferences}
            healthSafety={healthSafety}
            onSavePersonalDetails={setPersonalDetails}
            onSaveYogaExperience={setYogaExperience}
            onSaveWellnessGoals={setWellnessGoals}
            onSaveLifestylePreferences={setLifestylePreferences}
            onSaveHealthSafety={setHealthSafety}
            onClose={handleCloseEditor}
          />
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    width: '100%',
    gap: Spacing.lg + 4,
  },
  pageHeader: {
    gap: 6,
  },
  pageEyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    letterSpacing: 1.2,
    color: Colors.sage,
  },
  pageTitleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.forestGreen,
  },
  pageTitleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 24,
    lineHeight: 30,
    color: Colors.forestGreen,
  },
  pageSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textSecondary,
    maxWidth: 680,
  },
  desktopColumns: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.xl,
  },
  leftColumn: {
    flex: 42,
    minWidth: 0,
    gap: Spacing.xl,
  },
  rightColumn: {
    flex: 58,
    minWidth: 0,
  },
  mobileStack: {
    gap: Spacing.lg,
  },
});
