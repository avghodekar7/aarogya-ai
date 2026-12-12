import { LinearGradient } from 'expo-linear-gradient';
import { Pause, Play, RotateCcw, Sparkles, Wind } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { WellnessBackHeader } from '@/components/wellness/WellnessBackHeader';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { BreathingPatternId } from '@/types/wellness';

const MINDFUL_IMAGE = require('@/assets/images/wellness-mindfulness-pranayama.jpg');

interface BreathingPhase {
  label: 'Inhale' | 'Hold' | 'Exhale' | 'Rest';
  seconds: number;
  cue: string;
}

const BREATHING_PATTERNS: Record<
  BreathingPatternId,
  { title: string; subtitle: string; phases: readonly BreathingPhase[] }
> = {
  sama_vritti: {
    title: 'Sama Vritti (4-4-4-4)',
    subtitle: 'Equal box breathing for steady focus and calm',
    phases: [
      { label: 'Inhale', seconds: 4, cue: 'Breathe in gently through the nose' },
      { label: 'Hold', seconds: 4, cue: 'Soften your shoulders, hold lightly' },
      { label: 'Exhale', seconds: 4, cue: 'Release slowly and evenly' },
      { label: 'Rest', seconds: 4, cue: 'Pause before the next breath' },
    ],
  },
  calm_4_7_8: {
    title: 'Calm 4-7-8',
    subtitle: 'Extended exhale for evening relaxation and rest',
    phases: [
      { label: 'Inhale', seconds: 4, cue: 'Draw breath in steadily through the nose' },
      { label: 'Hold', seconds: 7, cue: 'Keep your jaw and chest relaxed' },
      { label: 'Exhale', seconds: 8, cue: 'Exhale long and unhurried' },
    ],
  },
};

const MINDFULNESS_ACTIVITIES: readonly { category: string; title: string; detail: string }[] = [
  {
    category: 'MINDFULNESS ACTIVITY',
    title: 'Mindful Pause & Body Scan',
    detail: 'Sit upright, unclench your jaw, and notice three slow natural breaths from crown to shoulders.',
  },
  {
    category: 'RELAXATION',
    title: 'Unwinding Transitions',
    detail: 'Step away from screens for five quiet minutes with soft gaze and unhurried exhales.',
  },
  {
    category: 'RECOVERY & REST',
    title: 'Post-Practice Savasana',
    detail: 'After physical movement, rest supine or elevate calves on a cushion for restorative recovery.',
  },
];

export function WellnessMindfulnessScreen() {
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToLoginPreview,
  } = useDashboardNavigation('wellness');

  const [patternId, setPatternId] = useState<BreathingPatternId>('sama_vritti');
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATHING_PATTERNS.sama_vritti.phases[0].seconds);
  const [completedCycles, setCompletedCycles] = useState(0);

  const activePattern = BREATHING_PATTERNS[patternId];
  const currentPhase = useMemo(
    () => activePattern.phases[phaseIndex] ?? activePattern.phases[0],
    [activePattern, phaseIndex]
  );

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        const nextIndex = (phaseIndex + 1) % activePattern.phases.length;
        if (nextIndex === 0) {
          setCompletedCycles((c) => c + 1);
        }
        setPhaseIndex(nextIndex);
        return activePattern.phases[nextIndex].seconds;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, phaseIndex, activePattern]);

  const handleSelectPattern = (nextId: BreathingPatternId) => {
    setIsRunning(false);
    setHasStarted(false);
    setPatternId(nextId);
    setPhaseIndex(0);
    setSecondsLeft(BREATHING_PATTERNS[nextId].phases[0].seconds);
    setCompletedCycles(0);
  };

  const handleTogglePlayPause = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setIsRunning(true);
    } else {
      setIsRunning((cur) => !cur);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setHasStarted(false);
    setPhaseIndex(0);
    setSecondsLeft(activePattern.phases[0].seconds);
    setCompletedCycles(0);
  };

  const primaryLabel = isRunning ? 'Pause' : hasStarted ? 'Resume' : 'Start';

  return (
    <DashboardShell
      activeNavKey="wellness"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <WellnessBackHeader
            title="Mindfulness & Recovery"
            accentColor={Colors.lavenderAccessible}
            isDesktop={isDesktop}
            onBackToWellness={() => navigateToRoute('/wellness')}
          />

          {/* Immersive Lavender Sanctuary Header + Pranayama Portrait */}
          <LinearGradient
            colors={[Colors.deepGreen, '#363E4F', Colors.lavenderAccessible]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.heroBanner,
              isDesktop ? styles.heroBannerDesktop : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.heroCopy}>
              <Text style={styles.heroQuote}>
                Slow the breath, soften the edges of the day.
              </Text>
              <Text style={styles.heroNote}>Works offline without backend sync</Text>
            </View>

            <ImageBackground
              source={MINDFUL_IMAGE}
              resizeMode="cover"
              style={isDesktop ? styles.pranayamaPhotoDesktop : styles.pranayamaPhotoMobile}
              imageStyle={styles.pranayamaPhotoImg}
              accessibilityLabel="Indian yoga instructor practising Nadi Shodhana pranayama in Padmasana">
              <LinearGradient
                colors={['rgba(25, 55, 45, 0.05)', 'rgba(25, 55, 45, 0.45)']}
                style={styles.pranayamaPhotoOverlay}
              />
            </ImageBackground>
          </LinearGradient>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopColumns : styles.mobileStack}>
            {/* Left: Lavender Sanctuary Breathing Timer */}
            <View
              style={[
                styles.lavenderCard,
                isDesktop ? styles.colPrimary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.cardHeader}>
                <View style={styles.lavenderIconBox}>
                  <Wind size={18} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                </View>
                <View style={styles.cardHeaderCopy}>
                  <Text style={styles.cardTitle}>Guided Breathing Timer</Text>
                  <Text style={styles.cardSubtitle}>Select a breathing rhythm</Text>
                </View>
              </View>

              <View style={styles.patternRow}>
                {(Object.keys(BREATHING_PATTERNS) as BreathingPatternId[]).map((id) => {
                  const active = patternId === id;
                  return (
                    <Pressable
                      key={id}
                      onPress={() => handleSelectPattern(id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      style={({ pressed }) => [
                        styles.patternChip,
                        active ? styles.patternChipActive : null,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <Text style={[styles.patternTitle, active ? styles.patternTitleActive : null]}>
                        {BREATHING_PATTERNS[id].title}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.timerStage}>
                <View style={styles.breathCircleOuter}>
                  <View
                    style={[
                      styles.breathCircleInner,
                      isRunning ? styles.breathCircleRunning : null,
                    ]}>
                    <Text style={styles.phaseLabel}>{currentPhase.label}</Text>
                    <Text style={styles.secondsValue}>{secondsLeft}s</Text>
                  </View>
                </View>

                <Text style={styles.phaseCue}>{currentPhase.cue}</Text>
                <Text style={styles.patternSubtitle}>{activePattern.subtitle}</Text>

                <View style={styles.controlsRow}>
                  <Pressable
                    onPress={handleTogglePlayPause}
                    accessibilityRole="button"
                    accessibilityLabel={`${primaryLabel} breathing timer`}
                    style={({ pressed }) => [
                      styles.primaryControl,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    {isRunning ? (
                      <Pause size={15} color={Colors.white} strokeWidth={2.1} />
                    ) : (
                      <Play size={15} color={Colors.white} strokeWidth={2.1} />
                    )}
                    <Text style={styles.primaryControlLabel}>{primaryLabel}</Text>
                  </Pressable>

                  <Pressable
                    onPress={handleReset}
                    accessibilityRole="button"
                    accessibilityLabel="Reset breathing timer"
                    style={({ pressed }) => [
                      styles.secondaryControl,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <RotateCcw size={15} color={Colors.lavenderAccessible} strokeWidth={2} />
                    <Text style={styles.secondaryControlLabel}>Reset</Text>
                  </Pressable>
                </View>

                <Text style={styles.cycleCount}>
                  Session cycles completed: {completedCycles} (not persisted)
                </Text>
              </View>
            </View>

            {/* Right: Warm Cream Prompts & Sage Soft Recovery/History */}
            <View style={[isDesktop ? styles.colSecondary : null, styles.rightStack]}>
              <View style={[styles.creamCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
                <Text style={styles.cardTitle}>Mindfulness, Relaxation & Recovery</Text>
                <View style={styles.promptsStack}>
                  {MINDFULNESS_ACTIVITIES.map((item) => (
                    <View key={item.title} style={styles.promptCard}>
                      <Text style={styles.promptCategory}>{item.category}</Text>
                      <View style={styles.promptHeader}>
                        <Sparkles size={14} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                        <Text style={styles.promptTitle}>{item.title}</Text>
                      </View>
                      <Text style={styles.promptDetail}>{item.detail}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={[styles.sageCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
                <Text style={styles.cardTitle}>Guided Content & History</Text>
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyTitle}>No saved mindfulness history</Text>
                  <Text style={styles.emptyBody}>
                    Saved mindfulness logs and recovery history await backend integration.
                  </Text>
                </View>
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
    width: '100%',
    gap: Spacing.lg + 2,
  },
  heroBanner: {
    borderRadius: Radii.hero,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  heroBannerDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroCopy: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  pranayamaPhotoDesktop: {
    width: 190,
    height: 190,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  pranayamaPhotoMobile: {
    width: '100%',
    height: 220,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  pranayamaPhotoImg: {
    borderRadius: Radii.card,
  },
  pranayamaPhotoOverlay: {
    flex: 1,
  },
  heroQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.white,
  },
  heroNote: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 19,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  desktopColumns: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.xl,
  },
  mobileStack: {
    gap: Spacing.lg,
  },
  colPrimary: {
    flex: 54,
    minWidth: 0,
  },
  colSecondary: {
    flex: 46,
    minWidth: 0,
  },
  rightStack: {
    gap: Spacing.lg,
  },
  lavenderCard: {
    backgroundColor: Colors.lavenderSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  creamCard: {
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  sageCard: {
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  lavenderIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderCopy: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18.5,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  cardSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  patternRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  patternChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.18)',
  },
  patternChipActive: {
    backgroundColor: Colors.lavenderAccessible,
    borderColor: Colors.lavenderAccessible,
  },
  patternTitle: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.deepCharcoal,
  },
  patternTitleActive: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  timerStage: {
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.14)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl + 4,
    gap: Spacing.sm + 2,
  },
  breathCircleOuter: {
    width: 142,
    height: 142,
    borderRadius: Radii.pill,
    backgroundColor: Colors.lavenderSoft,
    borderWidth: 2,
    borderColor: Colors.mistLavender,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  breathCircleInner: {
    width: 112,
    height: 112,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  breathCircleRunning: {
    borderWidth: 2,
    borderColor: Colors.lavenderAccessible,
  },
  phaseLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.lavenderAccessible,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  secondsValue: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 30,
    lineHeight: 34,
    color: Colors.deepCharcoal,
  },
  phaseCue: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.lavenderAccessible,
    textAlign: 'center',
  },
  patternSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    marginTop: 4,
  },
  primaryControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.lavenderAccessible,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  primaryControlLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.white,
  },
  secondaryControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.lavenderSoft,
    borderRadius: Radii.button,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.2)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 4,
  },
  secondaryControlLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.lavenderAccessible,
  },
  cycleCount: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textMuted,
    marginTop: 2,
  },
  promptsStack: {
    gap: Spacing.sm + 2,
  },
  promptCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.dividerHairline,
    padding: Spacing.md,
    gap: 4,
  },
  promptCategory: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 10.5,
    lineHeight: 14,
    letterSpacing: 1.0,
    color: Colors.lavenderAccessible,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  promptTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  promptDetail: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.14)',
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
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
