import { type Href, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Lock,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  User,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { useOnboardingSession } from '@/context/OnboardingSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

type HeightUnitPref = 'cm' | 'ft_in';
type WeightUnitPref = 'kg' | 'lbs';
type HydrationUnitPref = 'ml' | 'glasses';

interface SegmentedMiniProps<T extends string> {
  options: readonly { value: T; label: string; disabled?: boolean }[];
  selectedValue: T;
  onSelect: (val: T) => void;
}

function SegmentedMini<T extends string>({
  options,
  selectedValue,
  onSelect,
}: SegmentedMiniProps<T>) {
  return (
    <View style={styles.segmentWrap}>
      {options.map((opt) => {
        const active = opt.value === selectedValue;
        return (
          <Pressable
            key={opt.value}
            disabled={opt.disabled}
            onPress={() => onSelect(opt.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active, disabled: Boolean(opt.disabled) }}
            style={({ pressed }) => [
              styles.segmentBtn,
              active ? styles.segmentBtnActive : null,
              opt.disabled ? styles.segmentBtnDisabled : null,
              pressed && !opt.disabled ? styles.pressed : null,
              Platform.OS === 'web' && !opt.disabled ? (styles.webPointer as object) : null,
            ]}>
            <Text
              style={[
                styles.segmentText,
                active ? styles.segmentTextActive : null,
                opt.disabled ? styles.segmentTextDisabled : null,
              ]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SettingsScreen() {
  const router = useRouter();
  const { personalDetails } = useOnboardingSession();
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToLoginPreview,
  } = useDashboardNavigation('settings');

  // Session-only UI preferences (not persisted to a backend)
  const [heightUnit, setHeightUnit] = useState<HeightUnitPref>('cm');
  const [weightUnit, setWeightUnit] = useState<WeightUnitPref>('kg');
  const [hydrationUnit, setHydrationUnit] = useState<HydrationUnitPref>('ml');
  const [practiceAudioCues, setPracticeAudioCues] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [reminders, setReminders] = useState({
    wellness: false,
    hydration: false,
    yoga: false,
    activity: false,
    sleep: false,
  });

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home' as Href);
    }
  };

  const toggleReminder = (key: keyof typeof reminders) => {
    setReminders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sessionName = personalDetails.fullName.trim();

  return (
    <DashboardShell
      activeNavKey="settings"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <View style={styles.headerBar}>
            <Pressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [
                styles.backPill,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <ArrowLeft size={16} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.backPillText}>Back</Text>
            </Pressable>

            <View style={styles.titleBlock}>
              <Text style={isDesktop ? styles.pageTitleDesktop : styles.pageTitleMobile}>
                Settings
              </Text>
              <Text style={styles.pageSubtitle}>
                Session preferences only · Permanent saving awaits backend integration.
              </Text>
            </View>
          </View>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopGrid : styles.mobileStack}>
            {/* A. App Preferences */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.sageSoft }]}>
                  <Palette size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <View style={styles.sectionTitleWrap}>
                  <Text style={styles.sectionTitle}>App Preferences</Text>
                  <Text style={styles.sectionHint}>Display, language, and units</Text>
                </View>
              </View>

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Appearance</Text>
                  <Text style={styles.rowSub}>Dark mode is not yet supported</Text>
                </View>
                <SegmentedMini
                  options={[
                    { value: 'light', label: 'Light' },
                    { value: 'dark', label: 'Dark (Soon)', disabled: true },
                  ]}
                  selectedValue="light"
                  onSelect={() => {}}
                />
              </View>

              <View style={styles.rowDivider} />

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Language</Text>
                  <Text style={styles.rowSub}>Devanagari pose names always shown</Text>
                </View>
                <SegmentedMini
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'hi', label: 'हिन्दी (Soon)', disabled: true },
                  ]}
                  selectedValue="en"
                  onSelect={() => {}}
                />
              </View>

              <View style={styles.rowDivider} />

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Height & Weight Units</Text>
                  <Text style={styles.rowSub}>Session-only preference</Text>
                </View>
                <View style={styles.multiSegmentCol}>
                  <SegmentedMini
                    options={[
                      { value: 'cm', label: 'cm' },
                      { value: 'ft_in', label: 'ft·in' },
                    ]}
                    selectedValue={heightUnit}
                    onSelect={setHeightUnit}
                  />
                  <SegmentedMini
                    options={[
                      { value: 'kg', label: 'kg' },
                      { value: 'lbs', label: 'lbs' },
                    ]}
                    selectedValue={weightUnit}
                    onSelect={setWeightUnit}
                  />
                </View>
              </View>

              <View style={styles.rowDivider} />

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Hydration Unit</Text>
                  <Text style={styles.rowSub}>Default logger display</Text>
                </View>
                <SegmentedMini
                  options={[
                    { value: 'ml', label: 'ml' },
                    { value: 'glasses', label: 'glasses' },
                  ]}
                  selectedValue={hydrationUnit}
                  onSelect={setHydrationUnit}
                />
              </View>

              <View style={styles.rowDivider} />

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Guided Practice Cues</Text>
                  <Text style={styles.rowSub}>Visual & timer transition cues</Text>
                </View>
                <Switch
                  value={practiceAudioCues}
                  onValueChange={setPracticeAudioCues}
                  trackColor={{ false: Colors.borderSubtle, true: Colors.forestGreen }}
                  thumbColor={Colors.white}
                />
              </View>
            </View>

            {/* B. Notifications */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.peachSoft }]}>
                  <Bell size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                </View>
                <View style={styles.sectionTitleWrap}>
                  <Text style={styles.sectionTitle}>Notifications</Text>
                  <Text style={styles.sectionHint}>
                    Preview toggles only · Delivery awaits backend sync
                  </Text>
                </View>
              </View>

              {(
                [
                  { key: 'wellness', label: 'Wellness reminders', sub: 'Daily check-in prompts' },
                  { key: 'hydration', label: 'Hydration reminders', sub: 'Water intake nudges' },
                  { key: 'yoga', label: 'Yoga practice reminders', sub: 'Scheduled mat sessions' },
                  { key: 'activity', label: 'Activity reminders', sub: 'Movement & walk breaks' },
                  { key: 'sleep', label: 'Sleep reminders', sub: 'Evening wind-down cue' },
                ] as const
              ).map((item, idx) => (
                <React.Fragment key={item.key}>
                  {idx > 0 ? <View style={styles.rowDivider} /> : null}
                  <View style={styles.rowBlock}>
                    <View style={styles.rowCopy}>
                      <Text style={styles.rowLabel}>{item.label}</Text>
                      <Text style={styles.rowSub}>{item.sub}</Text>
                    </View>
                    <Switch
                      value={reminders[item.key]}
                      onValueChange={() => toggleReminder(item.key)}
                      trackColor={{ false: Colors.borderSubtle, true: Colors.forestGreen }}
                      thumbColor={Colors.white}
                    />
                  </View>
                </React.Fragment>
              ))}
            </View>

            {/* C. Account Settings */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.goldSoft }]}>
                  <User size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <View style={styles.sectionTitleWrap}>
                  <Text style={styles.sectionTitle}>Account Settings</Text>
                  <Text style={styles.sectionHint}>Profile and authentication</Text>
                </View>
              </View>

              <Pressable
                onPress={() => navigateToRoute('/profile')}
                accessibilityRole="button"
                accessibilityLabel="View and edit profile"
                style={({ pressed }) => [
                  styles.actionRow,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>View & Edit Profile</Text>
                  <Text style={styles.rowSub}>Manage yoga experience, goals, and safety notes</Text>
                </View>
                <ChevronRight size={18} color={Colors.forestGreen} strokeWidth={2} />
              </Pressable>

              <View style={styles.rowDivider} />

              <Pressable
                onPress={() => navigateToRoute('/profile')}
                accessibilityRole="button"
                accessibilityLabel="Personal information"
                style={({ pressed }) => [
                  styles.actionRow,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Personal Information</Text>
                  <Text style={styles.rowSub}>
                    {sessionName ? `Session profile: ${sessionName}` : 'Not entered in this session'}
                  </Text>
                </View>
                <ChevronRight size={18} color={Colors.forestGreen} strokeWidth={2} />
              </Pressable>

              <View style={styles.rowDivider} />

              <View style={styles.unavailableRow}>
                <View style={styles.unavailableIcon}>
                  <Lock size={15} color={Colors.textMuted} strokeWidth={2} />
                </View>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Password & Authentication</Text>
                  <Text style={styles.rowSub}>
                    Unavailable until backend authentication is connected
                  </Text>
                </View>
              </View>
            </View>

            {/* D. Privacy & Accessibility */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.lavenderSoft }]}>
                  <ShieldCheck size={18} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                </View>
                <View style={styles.sectionTitleWrap}>
                  <Text style={styles.sectionTitle}>Privacy & Accessibility</Text>
                  <Text style={styles.sectionHint}>Data handling and comfort</Text>
                </View>
              </View>

              <View style={styles.privacyNoticeBox}>
                <SlidersHorizontal size={15} color={Colors.forestGreen} strokeWidth={1.9} />
                <Text style={styles.privacyNoticeText}>
                  Frontend-only build: no user data is saved to a remote server. Camera frames and
                  food photos remain local to your current session.
                </Text>
              </View>

              <View style={styles.rowDivider} />

              <View style={styles.rowBlock}>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowLabel}>Reduced Motion</Text>
                  <Text style={styles.rowSub}>Minimize subtle UI transitions (session only)</Text>
                </View>
                <Switch
                  value={reducedMotion}
                  onValueChange={setReducedMotion}
                  trackColor={{ false: Colors.borderSubtle, true: Colors.forestGreen }}
                  thumbColor={Colors.white}
                />
              </View>
            </View>
          </View>
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    gap: Spacing.lg,
  },
  headerBar: {
    gap: Spacing.sm,
  },
  backPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  backPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    color: Colors.forestGreen,
  },
  titleBlock: {
    gap: 4,
  },
  pageTitleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.deepGreen,
  },
  pageTitleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.deepGreen,
  },
  pageSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  desktopGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
    alignItems: 'flex-start',
  },
  mobileStack: {
    gap: Spacing.lg,
  },
  gridColHalf: {
    width: '48.5%',
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: 4,
  },
  sectionIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitleWrap: {
    flex: 1,
    gap: 2,
  },
  sectionTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.deepCharcoal,
  },
  sectionHint: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  rowBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingVertical: 2,
  },
  unavailableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    padding: Spacing.md,
  },
  unavailableIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.warmSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  rowSub: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
  },
  multiSegmentCol: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  segmentWrap: {
    flexDirection: 'row',
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: 2,
    gap: 2,
  },
  segmentBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  segmentBtnActive: {
    backgroundColor: Colors.forestGreen,
  },
  segmentBtnDisabled: {
    opacity: 0.55,
  },
  segmentText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  segmentTextActive: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  segmentTextDisabled: {
    color: Colors.textMuted,
  },
  privacyNoticeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.input,
    padding: Spacing.md,
  },
  privacyNoticeText: {
    flex: 1,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.deepGreen,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
