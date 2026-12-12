import {
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Flower2,
  Library,
  PauseCircle,
  Play,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { useYogaSession } from '@/context/YogaSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { YogaReflectionOptionKey } from '@/types/yoga';
import { formatElapsedDuration, formatYogaDifficultyLabel } from '@/utils/yogaHelpers';

const REFLECTION_OPTIONS: readonly { key: YogaReflectionOptionKey; label: string }[] = [
  { key: 'calm', label: 'Calm' },
  { key: 'energised', label: 'Energised' },
  { key: 'relaxed', label: 'Relaxed' },
  { key: 'tired', label: 'Tired' },
  { key: 'other', label: 'Other' },
];

function formatRecordedDate(isoString: string): string | null {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return null;
  }
}

export function YogaSessionCompletionScreen() {
  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToGuidedPractice,
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const { isDesktop, isTablet } = useResponsiveLayout();
  const { lastSessionRecord, updateSessionReflection, clearSessionOutcome } = useYogaSession();

  const [selectedMood, setSelectedMood] = useState<YogaReflectionOptionKey | null>(
    lastSessionRecord?.reflection?.mood ?? null
  );
  const [otherNote, setOtherNote] = useState(lastSessionRecord?.reflection?.customNote ?? '');
  const [reflectionSkipped, setReflectionSkipped] = useState(
    lastSessionRecord?.reflection?.skipped ?? false
  );

  const formattedFinishedDate = useMemo(
    () => (lastSessionRecord ? formatRecordedDate(lastSessionRecord.finishedAtIso) : null),
    [lastSessionRecord]
  );

  const handleSelectReflection = (key: YogaReflectionOptionKey) => {
    setSelectedMood(key);
    setReflectionSkipped(false);
    updateSessionReflection({
      mood: key,
      customNote: key === 'other' ? otherNote.trim() || undefined : undefined,
      skipped: false,
    });
  };

  const handleChangeOtherNote = (value: string) => {
    setOtherNote(value);
    if (selectedMood === 'other') {
      updateSessionReflection({
        mood: 'other',
        customNote: value.trim() || undefined,
        skipped: false,
      });
    }
  };

  const handleSkipReflection = () => {
    setSelectedMood(null);
    setOtherNote('');
    setReflectionSkipped(true);
    updateSessionReflection({
      mood: null,
      skipped: true,
    });
  };

  const handleStartAnotherPractice = () => {
    clearSessionOutcome();
    navigateToGuidedPractice();
  };

  const handleViewProgressPress = () => {
    setNotice({
      key: 'progress_pending',
      variant: 'info',
      message:
        'Progress analytics are not yet available. Recorded session history will populate Progress once backend wellness storage is connected.',
    });
  };

  const isCompleted = lastSessionRecord?.status === 'completed';

  return (
    <DashboardShell
      activeNavKey="yoga"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {() => (
        <View style={[styles.container, !isDesktop ? styles.containerMobile : null]}>
          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {!lastSessionRecord ? (
            <View
              style={[styles.centeredShell, isDesktop ? styles.centeredShellDesktop : null]}
              accessibilityLabel="No recorded yoga session">
              <View style={[styles.card, Shadows.subtle]}>
                <View style={styles.emptyIconCircle}>
                  <Flower2 size={26} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <Text style={styles.eyebrow}>YOGA SESSION SUMMARY</Text>
                <Text
                  accessibilityRole="header"
                  style={
                    isDesktop
                      ? DashboardTypography.sectionHeadingDesktop
                      : DashboardTypography.sectionHeadingMobile
                  }>
                  No recent session in this sitting
                </Text>
                <Text style={styles.subtitle}>
                  Complete or conclude a Guided Yoga Practice session to review your posture count,
                  elapsed duration, and optional reflection here.
                </Text>

                <View style={styles.actionsRow}>
                  <Pressable
                    onPress={handleStartAnotherPractice}
                    accessibilityRole="button"
                    accessibilityLabel="Start guided practice"
                    style={({ pressed }) => [
                      styles.primaryButton,
                      Shadows.button,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Play size={15} color={Colors.white} strokeWidth={2.2} />
                    <Text style={styles.primaryButtonText}>Start Guided Practice</Text>
                  </Pressable>

                  <Pressable
                    onPress={() => navigateToRoute('/yoga')}
                    accessibilityRole="button"
                    accessibilityLabel="Return to Yoga Home"
                    style={({ pressed }) => [
                      styles.secondaryButton,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Text style={styles.secondaryButtonText}>Return to Yoga Home</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ) : (
            <View
              style={[styles.centeredShell, isDesktop ? styles.centeredShellDesktop : null]}
              accessibilityLabel={
                isCompleted ? 'Yoga session completed screen' : 'Interrupted yoga session screen'
              }>
              {/* 1. Calm Header & Narrative */}
              <View
                style={[
                  styles.heroCard,
                  isCompleted ? styles.completedHeroCard : styles.interruptedHeroCard,
                  Shadows.subtle,
                ]}>
                <View
                  style={[
                    styles.statusIconCircle,
                    isCompleted ? styles.completedIconCircle : styles.interruptedIconCircle,
                  ]}>
                  {isCompleted ? (
                    <CheckCircle2 size={30} color={Colors.forestGreen} strokeWidth={2} />
                  ) : (
                    <PauseCircle size={30} color={Colors.terracottaAccessible} strokeWidth={2} />
                  )}
                </View>

                <Text
                  style={[
                    styles.eyebrow,
                    !isCompleted ? styles.interruptedEyebrow : null,
                  ]}>
                  {isCompleted ? 'PRACTICE COMPLETE' : 'SESSION ENDED EARLY'}
                </Text>

                <Text
                  accessibilityRole="header"
                  style={[
                    isDesktop
                      ? DashboardTypography.mainGreetingDesktop
                      : isTablet
                        ? DashboardTypography.mainGreetingTablet
                        : DashboardTypography.mainGreetingMobile,
                    styles.centeredText,
                  ]}>
                  {isCompleted ? 'A practice well spent.' : 'Session Ended Early'}
                </Text>

                <Text style={styles.subtitle}>
                  {isCompleted
                    ? 'Take a quiet breath and notice how your body feels after moving intentionally through each posture.'
                    : `You stepped away from ${lastSessionRecord.routineTitle} before finishing the final posture. Your time on the mat still matters.`}
                </Text>

                {isCompleted ? (
                  <Text style={styles.editorialQuote}>
                    Sthira sukham asanam — carry steadiness gently into your day.
                  </Text>
                ) : null}
              </View>

              {/* 2. Authentic Session Summary */}
              <View style={[styles.summaryCard, Shadows.subtle]} accessibilityLabel="Session summary">
                <View style={styles.summaryHeader}>
                  <Text style={styles.eyebrow}>SESSION SUMMARY</Text>
                  <Text style={styles.routineTitle}>{lastSessionRecord.routineTitle}</Text>
                  <Text style={styles.routineMeta}>
                    {`${lastSessionRecord.styleLabel} · ${formatYogaDifficultyLabel(
                      lastSessionRecord.difficulty
                    )}`}
                  </Text>
                </View>

                <View style={[styles.metricsGrid, !isDesktop && !isTablet ? styles.metricsGridMobile : null]}>
                  <View style={styles.metricTile}>
                    <Text style={styles.metricLabel}>Poses Completed</Text>
                    <Text style={styles.metricValue}>
                      {`${lastSessionRecord.completedPoseCount} of ${lastSessionRecord.totalPoseCount}`}
                    </Text>
                  </View>

                  <View style={styles.metricTile}>
                    <Text style={styles.metricLabel}>Elapsed Duration</Text>
                    <View style={styles.metricInline}>
                      <Clock size={16} color={Colors.forestGreen} strokeWidth={2} />
                      <Text style={styles.metricValue}>
                        {formatElapsedDuration(lastSessionRecord.elapsedMs)}
                      </Text>
                    </View>
                  </View>

                  {formattedFinishedDate ? (
                    <View style={styles.metricTile}>
                      <Text style={styles.metricLabel}>
                        {isCompleted ? 'Completed On' : 'Stopped At'}
                      </Text>
                      <Text style={styles.metricValueSmall}>{formattedFinishedDate}</Text>
                    </View>
                  ) : null}
                </View>

                <View style={styles.persistenceStrip}>
                  <Text style={styles.persistenceText}>
                    Session details reflect this practice sitting only. History and streak tracking
                    are not saved until backend wellness persistence is integrated.
                  </Text>
                </View>
              </View>

              {/* 3. Optional Post-Practice Reflection */}
              <View style={[styles.reflectionCard, Shadows.subtle]} accessibilityLabel="Optional reflection">
                <View style={styles.reflectionHeaderRow}>
                  <View style={styles.reflectionHeadingCopy}>
                    <Text style={styles.eyebrow}>OPTIONAL REFLECTION</Text>
                    <Text style={styles.reflectionHeading}>How do you feel after practice?</Text>
                  </View>

                  <Pressable
                    onPress={handleSkipReflection}
                    accessibilityRole="button"
                    accessibilityLabel="Skip reflection"
                    style={({ pressed }) => [
                      styles.skipButton,
                      reflectionSkipped ? styles.skipButtonSelected : null,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Text
                      style={[
                        styles.skipButtonText,
                        reflectionSkipped ? styles.skipButtonTextSelected : null,
                      ]}>
                      {reflectionSkipped ? 'Skipped' : 'Skip'}
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.moodChipsRow}>
                  {REFLECTION_OPTIONS.map((option) => {
                    const active = selectedMood === option.key;
                    return (
                      <Pressable
                        key={option.key}
                        onPress={() => handleSelectReflection(option.key)}
                        accessibilityRole="button"
                        accessibilityLabel={`Reflect: ${option.label}`}
                        accessibilityState={{ selected: active }}
                        style={({ pressed }) => [
                          styles.moodChip,
                          active ? styles.moodChipActive : null,
                          pressed ? styles.pressed : null,
                          Platform.OS === 'web' ? (styles.webPointer as object) : null,
                        ]}>
                        {active ? (
                          <Check size={14} color={Colors.white} strokeWidth={2.4} />
                        ) : null}
                        <Text
                          style={[
                            styles.moodChipText,
                            active ? styles.moodChipTextActive : null,
                          ]}>
                          {option.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {selectedMood === 'other' ? (
                  <TextInput
                    value={otherNote}
                    onChangeText={handleChangeOtherNote}
                    placeholder="Optional note for this sitting..."
                    placeholderTextColor={Colors.textMuted}
                    maxLength={140}
                    accessibilityLabel="Optional custom reflection note"
                    style={styles.otherInput}
                  />
                ) : null}

                {selectedMood || reflectionSkipped ? (
                  <Text style={styles.reflectionNote}>
                    {reflectionSkipped
                      ? 'Reflection skipped — nothing was recorded.'
                      : `Noted "${
                          REFLECTION_OPTIONS.find((item) => item.key === selectedMood)?.label ??
                          selectedMood
                        }" for this sitting only (not permanently stored yet).`}
                  </Text>
                ) : null}
              </View>

              {/* 4. Clear Next Actions */}
              <View style={[styles.actionsCard, Shadows.subtle]} accessibilityLabel="Next actions">
                <View style={styles.primaryActionsRow}>
                  <Pressable
                    onPress={() => navigateToRoute('/yoga')}
                    accessibilityRole="button"
                    accessibilityLabel="Return to Yoga Home"
                    style={({ pressed }) => [
                      styles.primaryButton,
                      Shadows.button,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Flower2 size={16} color={Colors.white} strokeWidth={2} />
                    <Text style={styles.primaryButtonText}>Return to Yoga Home</Text>
                  </Pressable>

                  <Pressable
                    onPress={() => navigateToRoute('/yoga-library')}
                    accessibilityRole="button"
                    accessibilityLabel="Explore Yoga Poses"
                    style={({ pressed }) => [
                      styles.secondaryButton,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Library size={16} color={Colors.forestGreen} strokeWidth={2} />
                    <Text style={styles.secondaryButtonText}>Explore Yoga Poses</Text>
                  </Pressable>

                  <Pressable
                    onPress={handleStartAnotherPractice}
                    accessibilityRole="button"
                    accessibilityLabel="Start another practice"
                    style={({ pressed }) => [
                      styles.ghostButton,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Play size={15} color={Colors.forestGreen} strokeWidth={2} />
                    <Text style={styles.ghostButtonText}>Start Another Practice</Text>
                  </Pressable>
                </View>

                <View style={styles.progressDivider} />

                <View style={styles.progressFooterRow}>
                  <Text style={styles.progressFooterCopy}>
                    Long-term practice trends and session history will connect to Progress once backend
                    syncing is active.
                  </Text>
                  <Pressable
                    onPress={handleViewProgressPress}
                    accessibilityRole="button"
                    accessibilityLabel="View Progress status"
                    style={({ pressed }) => [
                      styles.progressLinkBtn,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <BarChart3 size={14} color={Colors.textSecondary} strokeWidth={2} />
                    <Text style={styles.progressLinkText}>View Progress Status</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.lg,
  },
  containerMobile: {
    gap: Spacing.base,
  },
  centeredShell: {
    width: '100%',
    gap: Spacing.lg,
    alignSelf: 'center',
  },
  centeredShellDesktop: {
    maxWidth: 820,
  },
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
    gap: Spacing.base,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    width: '100%',
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl + 4,
    alignItems: 'center',
    gap: Spacing.sm + 4,
  },
  completedHeroCard: {
    backgroundColor: Colors.white,
  },
  interruptedHeroCard: {
    backgroundColor: Colors.creamSurface,
  },
  statusIconCircle: {
    width: 64,
    height: 64,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedIconCircle: {
    backgroundColor: Colors.sageSoft,
  },
  interruptedIconCircle: {
    backgroundColor: Colors.peachSoft,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  interruptedEyebrow: {
    color: Colors.terracottaAccessible,
  },
  centeredText: {
    textAlign: 'center',
  },
  subtitle: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 560,
  },
  editorialQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 19,
    lineHeight: 25,
    color: Colors.forestGreen,
    textAlign: 'center',
    marginTop: 2,
  },
  summaryCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.base,
  },
  summaryHeader: {
    gap: 3,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  routineTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 20,
    lineHeight: 26,
    color: Colors.textPrimary,
  },
  routineMeta: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  metricsGrid: {
    width: '100%',
    flexDirection: 'row',
    gap: Spacing.md,
  },
  metricsGridMobile: {
    flexDirection: 'column',
  },
  metricTile: {
    flex: 1,
    minWidth: 0,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md + 2,
    gap: 4,
  },
  metricLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  metricInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricValue: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 19,
    lineHeight: 25,
    color: Colors.forestGreen,
  },
  metricValueSmall: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  persistenceStrip: {
    borderRadius: Radii.input,
    backgroundColor: Colors.warmSand,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm + 3,
  },
  persistenceText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  reflectionCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.base,
  },
  reflectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    flexWrap: 'wrap',
  },
  reflectionHeadingCopy: {
    flex: 1,
    minWidth: 200,
    gap: 2,
  },
  reflectionHeading: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.textPrimary,
  },
  skipButton: {
    paddingHorizontal: Spacing.md + 2,
    minHeight: 34,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipButtonSelected: {
    backgroundColor: Colors.warmSand,
    borderColor: Colors.borderHover,
  },
  skipButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  skipButtonTextSelected: {
    color: Colors.textPrimary,
    fontFamily: FontFamilies.bodySemiBold,
  },
  moodChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.base,
    minHeight: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  moodChipActive: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  moodChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  moodChipTextActive: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  otherInput: {
    width: '100%',
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.base,
    minHeight: 44,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
  },
  reflectionNote: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  actionsCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.base,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    marginTop: Spacing.xs,
  },
  primaryActionsRow: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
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
    gap: 7,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 4,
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
    gap: 6,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
  },
  ghostButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  progressDivider: {
    height: 1,
    backgroundColor: Colors.dividerHairline,
  },
  progressFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  progressFooterCopy: {
    flex: 1,
    minWidth: 220,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  progressLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.button,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  progressLinkText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.86,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
