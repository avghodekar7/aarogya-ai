import { LinearGradient } from 'expo-linear-gradient';
import { type Href, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Activity,
  ArrowLeft,
  Box,
  Check,
  Clock,
  Compass,
  Dumbbell,
  Feather,
  Flame,
  Layers,
  Link2,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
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
  Shadows,
  Spacing,
  Typography,
} from '@/theme/tokens';
import type {
  EquipmentOptionId,
  LifestylePreferencesValidationErrors,
  PracticeIntensity,
  PreferredPracticeTime,
  SessionDurationMinutes,
} from '@/types/onboarding';
import {
  toggleEquipmentSelection,
  validateLifestylePreferencesForm,
} from '@/utils/onboardingValidation';

const HERO_IMAGE = require('@/assets/images/onboarding-lifestyle-preferences.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

const DURATION_OPTIONS: readonly { minutes: SessionDurationMinutes; label: string }[] = [
  { minutes: 10, label: '10 minutes' },
  { minutes: 15, label: '15 minutes' },
  { minutes: 30, label: '30 minutes' },
  { minutes: 45, label: '45 minutes' },
  { minutes: 60, label: '60 minutes' },
];

const TIME_OPTIONS: readonly {
  id: PreferredPracticeTime;
  label: string;
  subtitle: string;
}[] = [
  { id: 'morning', label: 'Morning', subtitle: 'Energise your day' },
  { id: 'afternoon', label: 'Afternoon', subtitle: 'Midday reset' },
  { id: 'evening', label: 'Evening', subtitle: 'Unwind & release' },
  { id: 'flexible', label: 'Flexible', subtitle: 'Anytime that fits' },
];

const EQUIPMENT_OPTIONS: readonly { id: EquipmentOptionId; label: string }[] = [
  { id: 'yoga_mat', label: 'Yoga mat' },
  { id: 'yoga_blocks', label: 'Yoga blocks' },
  { id: 'yoga_strap', label: 'Yoga strap' },
  { id: 'exercise_bands', label: 'Exercise bands' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'no_equipment', label: 'No equipment' },
];

const INTENSITY_OPTIONS: readonly {
  id: PracticeIntensity;
  title: string;
  description: string;
}[] = [
  {
    id: 'gentle',
    title: 'Gentle',
    description: 'Relaxed and restorative sessions.',
  },
  {
    id: 'moderate',
    title: 'Moderate',
    description: 'A balanced combination of movement and relaxation.',
  },
  {
    id: 'challenging',
    title: 'Challenging',
    description: 'More physically demanding sessions.',
  },
];

function renderTimeIcon(timeId: PreferredPracticeTime, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (timeId) {
    case 'morning':
      return <Sunrise size={18} color={color} strokeWidth={1.9} />;
    case 'afternoon':
      return <Sun size={18} color={color} strokeWidth={1.9} />;
    case 'evening':
      return <Moon size={18} color={color} strokeWidth={1.9} />;
    case 'flexible':
      return <Clock size={18} color={color} strokeWidth={1.9} />;
  }
}

function renderEquipmentIcon(equipmentId: EquipmentOptionId, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (equipmentId) {
    case 'yoga_mat':
      return <Layers size={15} color={color} strokeWidth={1.9} />;
    case 'yoga_blocks':
      return <Box size={15} color={color} strokeWidth={1.9} />;
    case 'yoga_strap':
      return <Link2 size={15} color={color} strokeWidth={1.9} />;
    case 'exercise_bands':
      return <Activity size={15} color={color} strokeWidth={1.9} />;
    case 'dumbbells':
      return <Dumbbell size={15} color={color} strokeWidth={1.9} />;
    case 'no_equipment':
      return <Sparkles size={15} color={color} strokeWidth={1.9} />;
  }
}

function renderIntensityIcon(intensityId: PracticeIntensity, selected: boolean) {
  const color = selected ? Colors.white : Colors.forestGreen;
  switch (intensityId) {
    case 'gentle':
      return <Feather size={18} color={color} strokeWidth={1.9} />;
    case 'moderate':
      return <Compass size={18} color={color} strokeWidth={1.9} />;
    case 'challenging':
      return <Flame size={18} color={color} strokeWidth={1.9} />;
  }
}

export function LifestylePreferencesScreen() {
  const router = useRouter();
  const { width, height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const { lifestylePreferences, setLifestylePreferences } = useOnboardingSession();

  const [errors, setErrors] = useState<LifestylePreferencesValidationErrors>({});
  const [notice, setNotice] = useState<NoticeState | null>(null);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding/wellness-goals' as Href);
    }
  };

  const selectDuration = (minutes: SessionDurationMinutes) => {
    setLifestylePreferences((prev) => ({ ...prev, sessionDuration: minutes }));
    if (notice) setNotice(null);
    if (errors.sessionDuration) {
      setErrors((prev) => ({ ...prev, sessionDuration: undefined }));
    }
  };

  const selectTime = (timeId: PreferredPracticeTime) => {
    setLifestylePreferences((prev) => ({ ...prev, preferredTime: timeId }));
    if (notice) setNotice(null);
    if (errors.preferredTime) {
      setErrors((prev) => ({ ...prev, preferredTime: undefined }));
    }
  };

  const handleEquipmentPress = (equipmentId: EquipmentOptionId) => {
    setLifestylePreferences((prev) => ({
      ...prev,
      availableEquipment: toggleEquipmentSelection(prev.availableEquipment, equipmentId),
    }));
    if (notice) setNotice(null);
    if (errors.availableEquipment) {
      setErrors((prev) => ({ ...prev, availableEquipment: undefined }));
    }
  };

  const selectIntensity = (intensityId: PracticeIntensity) => {
    setLifestylePreferences((prev) => ({ ...prev, practiceIntensity: intensityId }));
    if (notice) setNotice(null);
    if (errors.practiceIntensity) {
      setErrors((prev) => ({ ...prev, practiceIntensity: undefined }));
    }
  };

  const handleContinue = () => {
    setNotice(null);

    const { errors: validationErrors, payload } =
      validateLifestylePreferencesForm(lifestylePreferences);
    setErrors(validationErrors);

    if (!payload) {
      return;
    }

    router.push('/onboarding/health-safety' as Href);
  };

  const useTwoColTime = isDesktop || width >= 370;

  const renderForm = () => (
    <View style={styles.formStack}>
      {isDesktop ? (
        <OnboardingProgressHeader
          currentStep={4}
          totalSteps={5}
          stepTitle="Lifestyle & Preferences"
          showWordmark={false}
        />
      ) : null}

      <View style={styles.headerBlock}>
        <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
          Let&apos;s make wellness fit your life.
        </Text>
        <Text style={styles.subtitle}>
          Tell us a little about your daily routine and practice preferences so we can make your
          wellness journey feel more natural.
        </Text>
      </View>

      {/* Section 1: Session Duration */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>
            How long would you like your sessions to be?
          </Text>
          <Text style={styles.sectionCaption}>Select one</Text>
        </View>

        <View
          style={styles.durationWrap}
          accessibilityRole="radiogroup"
          accessibilityLabel="Session duration">
          {DURATION_OPTIONS.map((item) => {
            const selected = lifestylePreferences.sessionDuration === item.minutes;
            return (
              <Pressable
                key={item.minutes}
                onPress={() => selectDuration(item.minutes)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={item.label}
                style={({ pressed }) => [
                  styles.durationCard,
                  selected ? [styles.durationCardSelected, Shadows.subtle] : null,
                  pressed ? styles.cardPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text
                  style={[
                    styles.durationNumber,
                    selected ? styles.durationTextSelected : null,
                  ]}>
                  {item.minutes}
                </Text>
                <Text
                  style={[
                    styles.durationUnit,
                    selected ? styles.durationUnitSelected : null,
                  ]}>
                  minutes
                </Text>
              </Pressable>
            );
          })}
        </View>

        {errors.sessionDuration ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.sessionDuration}
          </Text>
        ) : null}
      </View>

      {/* Section 2: Preferred Practice Time */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>When do you prefer to practise?</Text>
          <Text style={styles.sectionCaption}>Select one</Text>
        </View>

        <View
          style={styles.tilesGrid}
          accessibilityRole="radiogroup"
          accessibilityLabel="Preferred practice time">
          {TIME_OPTIONS.map((item) => {
            const selected = lifestylePreferences.preferredTime === item.id;
            return (
              <SelectableOptionCard
                key={item.id}
                variant="tile"
                title={item.label}
                description={item.subtitle}
                icon={renderTimeIcon(item.id, selected)}
                selected={selected}
                onPress={() => selectTime(item.id)}
                style={useTwoColTime ? styles.twoColTile : styles.fullWidthItem}
              />
            );
          })}
        </View>

        {errors.preferredTime ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.preferredTime}
          </Text>
        ) : null}
      </View>

      {/* Section 3: Available Equipment */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>What equipment do you have access to?</Text>
          <Text style={styles.sectionCaption}>Select all that apply</Text>
        </View>

        <View style={styles.equipmentWrap} accessibilityLabel="Available equipment">
          {EQUIPMENT_OPTIONS.map((item) => {
            const selected = lifestylePreferences.availableEquipment.includes(item.id);
            return (
              <Pressable
                key={item.id}
                onPress={() => handleEquipmentPress(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={item.label}
                style={({ pressed }) => [
                  styles.equipmentChip,
                  selected ? [styles.equipmentChipSelected, Shadows.subtle] : null,
                  pressed ? styles.cardPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <View
                  style={[
                    styles.equipmentIconBadge,
                    selected ? styles.equipmentIconBadgeSelected : null,
                  ]}>
                  {renderEquipmentIcon(item.id, selected)}
                </View>

                <Text
                  style={[
                    styles.equipmentLabel,
                    selected ? styles.equipmentLabelSelected : null,
                  ]}>
                  {item.label}
                </Text>

                {selected ? (
                  <View style={styles.chipCheckBadge}>
                    <Check size={11} color={Colors.white} strokeWidth={2.8} />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {errors.availableEquipment ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.availableEquipment}
          </Text>
        ) : null}
      </View>

      {/* Section 4: Practice Intensity */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>What practice intensity do you prefer?</Text>
          <Text style={styles.sectionCaption}>Select one</Text>
        </View>

        <View
          style={styles.intensityList}
          accessibilityRole="radiogroup"
          accessibilityLabel="Practice intensity">
          {INTENSITY_OPTIONS.map((item) => {
            const selected = lifestylePreferences.practiceIntensity === item.id;
            return (
              <SelectableOptionCard
                key={item.id}
                variant="row"
                title={item.title}
                description={item.description}
                icon={renderIntensityIcon(item.id, selected)}
                selected={selected}
                onPress={() => selectIntensity(item.id)}
              />
            );
          })}
        </View>

        {errors.practiceIntensity ? (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {errors.practiceIntensity}
          </Text>
        ) : null}
      </View>

      {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Back to Wellness Goals"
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
          accessibilityHint="Validates your lifestyle preferences and continues to Health and Safety Considerations"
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
          accessibilityLabel="Practitioner meditating on a mat at home beside cork yoga blocks, an indoor plant, and natural window light"
          editorialTagline={BRAND_TAGLINE}
          title="Build a routine that blends into your everyday life."
          description="Your timing, space, and preferred pace shape realistic sessions you will actually look forward to."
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
          <OnboardingProgressHeader currentStep={4} totalSteps={5} showWordmark />

          <View style={styles.mobileVisualCard}>
            <ImageBackground
              source={HERO_IMAGE}
              resizeMode="cover"
              style={styles.mobileVisualBg}
              imageStyle={styles.mobileVisualImage}
              accessibilityLabel="Practitioner meditating on a mat at home beside cork yoga blocks, an indoor plant, and natural window light">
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
  sectionQuestion: {
    ...Typography.cardTitle,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  sectionCaption: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  // Section 1: Duration compact cards
  durationWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  durationCard: {
    minWidth: 92,
    flexGrow: 1,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input + 2,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  durationCardSelected: {
    backgroundColor: Colors.paleSage,
    borderColor: Colors.forestGreen,
  },
  durationNumber: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  durationUnit: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  durationTextSelected: {
    color: Colors.deepGreen,
  },
  durationUnitSelected: {
    color: Colors.forestGreen,
  },
  // Section 2: Time of day grid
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
  fullWidthItem: {
    width: '100%',
  },
  // Section 3: Equipment chips
  equipmentWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  equipmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    minHeight: 46,
  },
  equipmentChipSelected: {
    backgroundColor: Colors.paleSage,
    borderColor: Colors.forestGreen,
  },
  equipmentIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equipmentIconBadgeSelected: {
    backgroundColor: Colors.forestGreen,
  },
  equipmentLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  equipmentLabelSelected: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.deepGreen,
  },
  chipCheckBadge: {
    width: 18,
    height: 18,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  // Section 4: Intensity cards
  intensityList: {
    gap: Spacing.sm + 2,
  },
  cardPressed: {
    opacity: 0.86,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  // Back + Continue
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
