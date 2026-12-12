import { LinearGradient } from 'expo-linear-gradient';
import { type Href, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Activity,
  AlignCenterVertical,
  ArrowLeft,
  Brain,
  Compass,
  Dumbbell,
  Feather,
  Scale,
  Wind,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EditorialMediaPanel } from '@/components/auth/EditorialMediaPanel';
import { OnboardingProgressHeader } from '@/components/onboarding/OnboardingProgressHeader';
import { SelectableOptionCard } from '@/components/onboarding/SelectableOptionCard';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useOnboardingSession } from '@/context/OnboardingSessionContext';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  BRAND_TAGLINE,
  Colors,
  FontFamilies,
  Radii,
  Spacing,
  Typography,
} from '@/theme/tokens';
import type { WellnessGoalId } from '@/types/onboarding';
import { validateWellnessGoalsForm } from '@/utils/onboardingValidation';

const HERO_IMAGE = require('@/assets/images/onboarding-wellness-goals.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

const GOAL_OPTIONS: readonly {
  id: WellnessGoalId;
  title: string;
  description: string;
}[] = [
  {
    id: 'flexibility',
    title: 'Flexibility',
    description: 'Improve flexibility and mobility.',
  },
  {
    id: 'strength',
    title: 'Strength',
    description: 'Build strength and endurance.',
  },
  {
    id: 'better_posture',
    title: 'Better Posture',
    description: 'Improve posture and body alignment.',
  },
  {
    id: 'stress_relief',
    title: 'Stress Relief',
    description: 'Relax, unwind and find balance.',
  },
  {
    id: 'weight_management',
    title: 'Weight Management',
    description: 'Work towards healthy weight goals.',
  },
  {
    id: 'better_balance',
    title: 'Better Balance',
    description: 'Improve stability and coordination.',
  },
  {
    id: 'overall_fitness',
    title: 'Overall Fitness',
    description: 'Build a healthier, more active lifestyle.',
  },
  {
    id: 'mindfulness',
    title: 'Mindfulness',
    description: 'Improve focus and mental well-being.',
  },
];

function renderGoalIcon(goalId: WellnessGoalId, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (goalId) {
    case 'flexibility':
      return <Feather size={18} color={color} strokeWidth={1.9} />;
    case 'strength':
      return <Dumbbell size={18} color={color} strokeWidth={1.9} />;
    case 'better_posture':
      return <AlignCenterVertical size={18} color={color} strokeWidth={1.9} />;
    case 'stress_relief':
      return <Wind size={18} color={color} strokeWidth={1.9} />;
    case 'weight_management':
      return <Scale size={18} color={color} strokeWidth={1.9} />;
    case 'better_balance':
      return <Compass size={18} color={color} strokeWidth={1.9} />;
    case 'overall_fitness':
      return <Activity size={18} color={color} strokeWidth={1.9} />;
    case 'mindfulness':
      return <Brain size={18} color={color} strokeWidth={1.9} />;
  }
}

export function WellnessGoalsScreen() {
  const router = useRouter();
  const { width, height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const { wellnessGoals, setWellnessGoals } = useOnboardingSession();

  const [selectionError, setSelectionError] = useState<string | undefined>(undefined);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding/yoga-experience' as Href);
    }
  };

  const toggleGoal = (goalId: WellnessGoalId) => {
    setWellnessGoals((prev) => {
      const exists = prev.selectedGoals.includes(goalId);
      const nextGoals = exists
        ? prev.selectedGoals.filter((id) => id !== goalId)
        : [...prev.selectedGoals, goalId];
      return { selectedGoals: nextGoals };
    });

    if (notice) setNotice(null);
    if (selectionError) setSelectionError(undefined);
  };

  const handleContinue = () => {
    setNotice(null);

    const { errors, payload } = validateWellnessGoalsForm(wellnessGoals);
    setSelectionError(errors.selectedGoals);

    if (!payload) {
      return;
    }

    router.push('/onboarding/lifestyle-preferences' as Href);
  };

  const useTwoColumns = isDesktop || width >= 480;
  const selectedCount = wellnessGoals.selectedGoals.length;

  const renderForm = () => (
    <View style={styles.formStack}>
      {isDesktop ? (
        <OnboardingProgressHeader
          currentStep={3}
          totalSteps={5}
          stepTitle="Wellness Goals"
          showWordmark={false}
        />
      ) : null}

      <View style={styles.headerBlock}>
        <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
          What would you like to focus on?
        </Text>
        <Text style={styles.subtitle}>
          Everyone has a different wellness journey. Choose the goals that matter most to you,
          and we&apos;ll use them to shape your experience.
        </Text>
      </View>

      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHint}>Select all that apply</Text>
          {selectedCount > 0 ? (
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{selectedCount} selected</Text>
            </View>
          ) : null}
        </View>

        <View
          style={useTwoColumns ? styles.goalsGrid : styles.goalsList}
          accessibilityLabel="Wellness goals">
          {GOAL_OPTIONS.map((goal) => {
            const selected = wellnessGoals.selectedGoals.includes(goal.id);
            return (
              <SelectableOptionCard
                key={goal.id}
                variant={useTwoColumns ? 'tile' : 'row'}
                selectionMode="multiple"
                title={goal.title}
                description={goal.description}
                icon={renderGoalIcon(goal.id, selected)}
                selected={selected}
                onPress={() => toggleGoal(goal.id)}
                style={useTwoColumns ? styles.twoColCard : styles.fullWidthCard}
              />
            );
          })}
        </View>

        {selectionError ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {selectionError}
          </Text>
        ) : null}
      </View>

      {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Back to Yoga Experience"
          style={({ pressed }) => [
            styles.backActionButton,
            pressed ? styles.backActionPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <ArrowLeft size={18} color={Colors.forestGreen} strokeWidth={2} />
          <Text style={styles.backActionText}>Back</Text>
        </Pressable>

        <PrimaryButton
          label="Continue"
          onPress={handleContinue}
          style={styles.continueAction}
          accessibilityHint="Validates your selected wellness goals and continues to Lifestyle and Practice Preferences"
        />
      </View>
    </View>
  );

  if (isDesktop) {
    return (
      <View
        style={[
          styles.desktopRoot,
          Platform.OS === 'web' ? { height } : { minHeight: height },
        ]}>
        <StatusBar style="dark" />
        <EditorialMediaPanel
          variant="desktop"
          imageSource={HERO_IMAGE}
          accessibilityLabel="Practitioner reaching upward in a crescent lunge yoga pose at sunrise by calm water"
          editorialTagline={BRAND_TAGLINE}
          title="Shape a practice centered on what matters most."
          description="Your goals guide posture recommendations, routines, and daily wellness insights."
        />

        <View style={styles.desktopFormColumn}>
          <ScrollView
            style={styles.flexOne}
            contentContainerStyle={styles.desktopFormScrollContent}
            showsVerticalScrollIndicator={false}>
            <View style={styles.desktopFormInner}>{renderForm()}</View>
          </ScrollView>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.mobileRoot}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.flexOne}
        contentContainerStyle={[
          styles.mobileScrollContent,
          {
            paddingTop: Math.max(insets.top, Spacing.base) + Spacing.sm,
            paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.lg,
          },
        ]}
        bounces={false}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.mobileInner, isTablet ? styles.tabletInner : null]}>
          <OnboardingProgressHeader currentStep={3} totalSteps={5} showWordmark />

          <View style={styles.mobileVisualCard}>
            <ImageBackground
              source={HERO_IMAGE}
              resizeMode="cover"
              style={styles.mobileVisualBg}
              imageStyle={styles.mobileVisualImage}
              accessibilityLabel="Practitioner reaching upward in a crescent lunge yoga pose at sunrise by calm water">
              <LinearGradient
                colors={['rgba(25, 55, 45, 0.14)', 'rgba(25, 55, 45, 0.78)']}
                locations={[0, 1]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={[StyleSheet.absoluteFill, styles.mobileGradientLayer]}
                pointerEvents="none"
              />
              <View style={styles.mobileVisualContent}>
                <Text style={styles.mobileEditorialQuote}>{BRAND_TAGLINE}</Text>
              </View>
            </ImageBackground>
          </View>

          {renderForm()}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  hydrationShell: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  // Desktop split
  desktopRoot: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: Colors.warmIvory,
    overflow: 'hidden',
  },
  desktopFormColumn: {
    width: '56%',
    height: '100%',
    backgroundColor: Colors.warmIvory,
  },
  desktopFormScrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.xxl,
  },
  desktopFormInner: {
    width: '100%',
    maxWidth: 520,
  },
  // Mobile layout
  mobileRoot: {
    flex: 1,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    backgroundColor: Colors.warmIvory,
    overflow: 'hidden',
  },
  mobileScrollContent: {
    flexGrow: 1,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.warmIvory,
  },
  mobileInner: {
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    gap: Spacing.lg,
  },
  tabletInner: {
    maxWidth: 540,
    alignSelf: 'center',
  },
  mobileVisualCard: {
    height: 146,
    width: '100%',
    borderRadius: Radii.card,
    overflow: 'hidden',
    backgroundColor: Colors.deepGreen,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  mobileVisualBg: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  mobileVisualImage: {
    zIndex: 0,
    width: '100%',
    height: '100%',
  },
  mobileGradientLayer: {
    zIndex: 1,
  },
  mobileVisualContent: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base,
  },
  mobileEditorialQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
    color: Colors.white,
  },
  // Content & cards
  formStack: {
    gap: Spacing.xl,
  },
  headerBlock: {
    gap: Spacing.sm,
  },
  heading: {
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  sectionBlock: {
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 24,
  },
  sectionHint: {
    ...Typography.caption,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  countBadge: {
    backgroundColor: Colors.paleSage,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  countBadgeText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  goalsList: {
    gap: Spacing.sm + 2,
  },
  twoColCard: {
    width: '48.2%',
    flexGrow: 1,
    minWidth: 200,
  },
  fullWidthCard: {
    width: '100%',
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.error,
  },
  // Action row
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: Spacing.xs,
  },
  backActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    minHeight: 56,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.button,
    borderWidth: 1.25,
    borderColor: Colors.borderSubtle,
    backgroundColor: Colors.white,
    flex: 0.42,
  },
  backActionPressed: {
    backgroundColor: Colors.paleSage,
  },
  backActionText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 15.5,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  continueAction: {
    flex: 1,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
