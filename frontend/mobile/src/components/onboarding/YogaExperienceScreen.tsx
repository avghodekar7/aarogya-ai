import { LinearGradient } from 'expo-linear-gradient';
import { type Href, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  ArrowLeft,
  Award,
  Calendar,
  CircleDashed,
  Clock,
  Compass,
  Flame,
  Hourglass,
  Mountain,
  Sparkles,
  Sprout,
  Star,
  Sun,
  TrendingUp,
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
import type {
  PracticeDuration,
  PracticeFrequency,
  YogaExperienceLevel,
  YogaExperienceValidationErrors,
} from '@/types/onboarding';
import { validateYogaExperienceForm } from '@/utils/onboardingValidation';

const HERO_IMAGE = require('@/assets/images/onboarding-yoga-experience.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

const EXPERIENCE_LEVEL_OPTIONS: readonly {
  value: YogaExperienceLevel;
  label: string;
  description: string;
}[] = [
  {
    value: 'beginner',
    label: 'Beginner',
    description: 'Learning foundational poses',
  },
  {
    value: 'intermediate',
    label: 'Intermediate',
    description: 'Comfortable with core flows',
  },
  {
    value: 'advanced',
    label: 'Advanced',
    description: 'Confident in complex postures',
  },
  {
    value: 'not_sure_yet',
    label: 'Not sure yet',
    description: 'Help me find my pace',
  },
];

const FREQUENCY_OPTIONS: readonly {
  value: PracticeFrequency;
  label: string;
  description: string;
}[] = [
  {
    value: 'never',
    label: 'Never',
    description: 'Brand new to regular practice',
  },
  {
    value: 'occasionally',
    label: 'Occasionally',
    description: 'A few times a month',
  },
  {
    value: 'one_to_two_weekly',
    label: '1–2 times a week',
    description: 'Gentle weekly rhythm',
  },
  {
    value: 'three_to_five_weekly',
    label: '3–5 times a week',
    description: 'Consistent weekly routine',
  },
  {
    value: 'daily',
    label: 'Daily',
    description: 'Every day on the mat',
  },
];

const DURATION_OPTIONS: readonly {
  value: PracticeDuration;
  label: string;
}[] = [
  { value: 'just_starting', label: 'Just starting' },
  { value: 'less_than_6_months', label: 'Less than 6 months' },
  { value: 'six_to_twelve_months', label: '6–12 months' },
  { value: 'one_to_two_years', label: '1–2 years' },
  { value: 'more_than_2_years', label: 'More than 2 years' },
];

function renderExperienceIcon(level: YogaExperienceLevel, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (level) {
    case 'beginner':
      return <Sprout size={18} color={color} strokeWidth={1.9} />;
    case 'intermediate':
      return <Compass size={18} color={color} strokeWidth={1.9} />;
    case 'advanced':
      return <Award size={18} color={color} strokeWidth={1.9} />;
    case 'not_sure_yet':
      return <Sparkles size={18} color={color} strokeWidth={1.9} />;
  }
}

function renderFrequencyIcon(freq: PracticeFrequency, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (freq) {
    case 'never':
      return <CircleDashed size={17} color={color} strokeWidth={1.9} />;
    case 'occasionally':
      return <Wind size={17} color={color} strokeWidth={1.9} />;
    case 'one_to_two_weekly':
      return <Calendar size={17} color={color} strokeWidth={1.9} />;
    case 'three_to_five_weekly':
      return <Flame size={17} color={color} strokeWidth={1.9} />;
    case 'daily':
      return <Sun size={17} color={color} strokeWidth={1.9} />;
  }
}

function renderDurationIcon(duration: PracticeDuration, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (duration) {
    case 'just_starting':
      return <Clock size={16} color={color} strokeWidth={1.9} />;
    case 'less_than_6_months':
      return <Hourglass size={16} color={color} strokeWidth={1.9} />;
    case 'six_to_twelve_months':
      return <TrendingUp size={16} color={color} strokeWidth={1.9} />;
    case 'one_to_two_years':
      return <Star size={16} color={color} strokeWidth={1.9} />;
    case 'more_than_2_years':
      return <Mountain size={16} color={color} strokeWidth={1.9} />;
  }
}

export function YogaExperienceScreen() {
  const router = useRouter();
  const { width, height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const { yogaExperience, setYogaExperience } = useOnboardingSession();

  const [errors, setErrors] = useState<YogaExperienceValidationErrors>({});
  const [notice, setNotice] = useState<NoticeState | null>(null);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding/personal-details' as Href);
    }
  };

  const selectExperienceLevel = (level: YogaExperienceLevel) => {
    setYogaExperience((prev) => ({ ...prev, experienceLevel: level }));
    if (notice) setNotice(null);
    if (errors.experienceLevel) {
      setErrors((prev) => ({ ...prev, experienceLevel: undefined }));
    }
  };

  const selectFrequency = (frequency: PracticeFrequency) => {
    setYogaExperience((prev) => ({ ...prev, practiceFrequency: frequency }));
    if (notice) setNotice(null);
    if (errors.practiceFrequency) {
      setErrors((prev) => ({ ...prev, practiceFrequency: undefined }));
    }
  };

  const selectDuration = (duration: PracticeDuration) => {
    setYogaExperience((prev) => ({ ...prev, practiceDuration: duration }));
    if (notice) setNotice(null);
    if (errors.practiceDuration) {
      setErrors((prev) => ({ ...prev, practiceDuration: undefined }));
    }
  };

  const handleContinue = () => {
    setNotice(null);

    const { errors: validationErrors, payload } = validateYogaExperienceForm(yogaExperience);
    setErrors(validationErrors);

    if (!payload) {
      return;
    }

    router.push('/onboarding/wellness-goals' as Href);
  };

  const useTwoColTiles = isDesktop || width >= 370;

  const renderForm = () => (
    <View style={styles.formStack}>
      {isDesktop ? (
        <OnboardingProgressHeader
          currentStep={2}
          totalSteps={5}
          stepTitle="Yoga Experience"
          showWordmark={false}
        />
      ) : null}

      <View style={styles.headerBlock}>
        <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
          Your yoga experience
        </Text>
        <Text style={styles.subtitle}>
          Tell us where you feel most comfortable right now so posture guidance and flows match
          your pace.
        </Text>
      </View>

      {/* Section 1: Experience Level */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Experience level</Text>
          <Text style={styles.sectionCaption}>Select one option</Text>
        </View>

        <View
          style={styles.tilesGrid}
          accessibilityRole="radiogroup"
          accessibilityLabel="Yoga experience level">
          {EXPERIENCE_LEVEL_OPTIONS.map((item) => {
            const selected = yogaExperience.experienceLevel === item.value;
            return (
              <SelectableOptionCard
                key={item.value}
                variant="tile"
                title={item.label}
                description={item.description}
                icon={renderExperienceIcon(item.value, selected)}
                selected={selected}
                onPress={() => selectExperienceLevel(item.value)}
                style={useTwoColTiles ? styles.twoColTile : styles.fullWidthItem}
              />
            );
          })}
        </View>

        {errors.experienceLevel ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.experienceLevel}
          </Text>
        ) : null}
      </View>

      {/* Section 2: Practice Frequency */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Practice frequency</Text>
          <Text style={styles.sectionCaption}>How often do you practice?</Text>
        </View>

        <View
          style={styles.rowsList}
          accessibilityRole="radiogroup"
          accessibilityLabel="Practice frequency">
          {FREQUENCY_OPTIONS.map((item) => {
            const selected = yogaExperience.practiceFrequency === item.value;
            return (
              <SelectableOptionCard
                key={item.value}
                variant="row"
                title={item.label}
                description={item.description}
                icon={renderFrequencyIcon(item.value, selected)}
                selected={selected}
                onPress={() => selectFrequency(item.value)}
              />
            );
          })}
        </View>

        {errors.practiceFrequency ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.practiceFrequency}
          </Text>
        ) : null}
      </View>

      {/* Section 3: Duration of Practice */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Duration of practice</Text>
          <Text style={styles.sectionCaption}>How long have you practiced?</Text>
        </View>

        <View
          style={styles.compactGrid}
          accessibilityRole="radiogroup"
          accessibilityLabel="Duration of practice">
          {DURATION_OPTIONS.map((item, idx) => {
            const selected = yogaExperience.practiceDuration === item.value;
            const isLastOdd = idx === DURATION_OPTIONS.length - 1;
            return (
              <SelectableOptionCard
                key={item.value}
                variant="compact"
                title={item.label}
                icon={renderDurationIcon(item.value, selected)}
                selected={selected}
                onPress={() => selectDuration(item.value)}
                style={
                  useTwoColTiles && !isLastOdd ? styles.twoColCompact : styles.fullWidthItem
                }
              />
            );
          })}
        </View>

        {errors.practiceDuration ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.practiceDuration}
          </Text>
        ) : null}
      </View>

      {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Back to Personal Details"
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
          accessibilityHint="Validates your yoga experience selections and continues to Wellness Goals"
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
          accessibilityLabel="Practitioner performing a seated side-bend stretch on a cork yoga mat"
          editorialTagline={BRAND_TAGLINE}
          title="Every practice meets you exactly where you are."
          description="Sharing your current rhythm lets Aarogya AI calibrate alignment cues and progression safely."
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
          <OnboardingProgressHeader currentStep={2} totalSteps={5} showWordmark />

          <View style={styles.mobileVisualCard}>
            <ImageBackground
              source={HERO_IMAGE}
              resizeMode="cover"
              style={styles.mobileVisualBg}
              imageStyle={styles.mobileVisualImage}
              accessibilityLabel="Practitioner performing a seated side-bend stretch on a cork yoga mat">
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
    maxWidth: 500,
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
    maxWidth: 520,
    alignSelf: 'center',
  },
  mobileVisualCard: {
    height: 148,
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
  // Form & sections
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
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  sectionTitle: {
    ...Typography.cardTitle,
    color: Colors.textPrimary,
  },
  sectionCaption: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  tilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  twoColTile: {
    width: '48.2%',
    flexGrow: 1,
    minWidth: 148,
  },
  rowsList: {
    gap: Spacing.sm + 2,
  },
  compactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  twoColCompact: {
    width: '48.4%',
    flexGrow: 1,
    minWidth: 148,
  },
  fullWidthItem: {
    width: '100%',
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  // Back + Continue action bar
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
