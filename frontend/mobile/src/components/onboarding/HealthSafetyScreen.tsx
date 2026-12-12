import { LinearGradient } from 'expo-linear-gradient';
import { type Href, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextStyle,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EditorialMediaPanel } from '@/components/auth/EditorialMediaPanel';
import { OnboardingProgressHeader } from '@/components/onboarding/OnboardingProgressHeader';
import { FormInput } from '@/components/ui/FormInput';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useOnboardingSession } from '@/context/OnboardingSessionContext';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { submitOnboardingCompletion } from '@/services/onboardingService';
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
  AffectedAreaId,
  InjuryStatus,
  MovementRestrictionId,
} from '@/types/onboarding';
import {
  applyInjuryStatusChange,
  buildHealthSafetyPayload,
  toggleAffectedAreaSelection,
  toggleMovementRestrictionSelection,
} from '@/utils/onboardingValidation';

const HERO_IMAGE = require('@/assets/images/onboarding-health-safety.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

const INJURY_STATUS_OPTIONS: readonly { id: InjuryStatus; label: string }[] = [
  { id: 'no', label: 'No' },
  { id: 'yes', label: 'Yes' },
  { id: 'not_sure', label: 'Not sure' },
  { id: 'prefer_not_to_say', label: 'Prefer not to say' },
];

const AFFECTED_AREA_OPTIONS: readonly { id: AffectedAreaId; label: string }[] = [
  { id: 'neck', label: 'Neck' },
  { id: 'shoulders', label: 'Shoulders' },
  { id: 'back', label: 'Back' },
  { id: 'lower_back', label: 'Lower back' },
  { id: 'wrists', label: 'Wrists' },
  { id: 'hips', label: 'Hips' },
  { id: 'knees', label: 'Knees' },
  { id: 'ankles', label: 'Ankles' },
  { id: 'other', label: 'Other' },
];

const RESTRICTION_OPTIONS: readonly { id: MovementRestrictionId; label: string }[] = [
  { id: 'no_specific_restrictions', label: 'No specific restrictions' },
  { id: 'certain_yoga_poses', label: 'Certain yoga poses' },
  { id: 'high_impact_movements', label: 'High-impact movements' },
  { id: 'deep_stretches', label: 'Deep stretches' },
  { id: 'weight_bearing_movements', label: 'Weight-bearing movements' },
  { id: 'other', label: 'Other' },
];

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function HealthSafetyScreen() {
  const router = useRouter();
  const { width, height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const { healthSafety, setHealthSafety } = useOnboardingSession();

  const [isNotesFocused, setIsNotesFocused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding/lifestyle-preferences' as Href);
    }
  };

  const handleInjuryStatusPress = (nextStatus: InjuryStatus) => {
    setHealthSafety((prev) => applyInjuryStatusChange(prev, nextStatus));
    if (notice) setNotice(null);
  };

  const handleAffectedAreaPress = (areaId: AffectedAreaId) => {
    setHealthSafety((prev) => toggleAffectedAreaSelection(prev, areaId));
    if (notice) setNotice(null);
  };

  const handleRestrictionPress = (restrictionId: MovementRestrictionId) => {
    setHealthSafety((prev) => toggleMovementRestrictionSelection(prev, restrictionId));
    if (notice) setNotice(null);
  };

  const handleOtherAreaNoteChange = (value: string) => {
    setHealthSafety((prev) => ({ ...prev, otherAffectedAreaNote: value }));
    if (notice) setNotice(null);
  };

  const handleOtherRestrictionNoteChange = (value: string) => {
    setHealthSafety((prev) => ({ ...prev, otherRestrictionNote: value }));
    if (notice) setNotice(null);
  };

  const handleAdditionalNotesChange = (value: string) => {
    setHealthSafety((prev) => ({ ...prev, additionalNotes: value }));
    if (notice) setNotice(null);
  };

  const handleFinishSetup = async () => {
    setNotice(null);
    setIsSubmitting(true);

    try {
      const payload = buildHealthSafetyPayload(healthSafety);
      const result = await submitOnboardingCompletion(payload);
      setNotice({
        variant: result.status === 'error' ? 'error' : 'info',
        message: result.message,
      });
    } catch {
      setNotice({
        variant: 'error',
        message: 'Unable to complete onboarding right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const showAffectedAreas = healthSafety.injuryStatus === 'yes';
  const showOtherAreaInput = showAffectedAreas && healthSafety.affectedAreas.includes('other');
  const showOtherRestrictionInput = healthSafety.movementRestrictions.includes('other');
  const useTwoColStatus = isDesktop || width >= 430;

  const renderForm = () => (
    <View style={styles.formStack}>
      {isDesktop ? (
        <OnboardingProgressHeader
          currentStep={5}
          totalSteps={5}
          stepTitle="Health & Safety"
          showWordmark={false}
        />
      ) : null}

      <View style={styles.headerBlock}>
        <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
          Your well-being comes first.
        </Text>
        <Text style={styles.subtitle}>
          Help us understand any physical limitations or considerations so we can make your yoga
          experience more comfortable and mindful.
        </Text>
      </View>

      {/* Section 1: Injuries and Physical Limitations */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>
            Do you currently have any injuries or physical limitations?
          </Text>
          <Text style={styles.optionalTag}>Optional</Text>
        </View>

        <View
          style={styles.statusGrid}
          accessibilityRole="radiogroup"
          accessibilityLabel="Injuries and physical limitations">
          {INJURY_STATUS_OPTIONS.map((option) => {
            const selected = healthSafety.injuryStatus === option.id;
            return (
              <Pressable
                key={option.id}
                onPress={() => handleInjuryStatusPress(option.id)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={option.label}
                style={({ pressed }) => [
                  styles.statusCard,
                  useTwoColStatus ? styles.twoColStatus : styles.fullWidthItem,
                  selected ? [styles.cardSelected, Shadows.subtle] : styles.cardUnselected,
                  pressed ? styles.cardPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={[styles.statusLabel, selected ? styles.labelSelected : null]}>
                  {option.label}
                </Text>
                <View style={[styles.radioCircle, selected ? styles.indicatorSelected : null]}>
                  {selected ? <Check size={11} color={Colors.white} strokeWidth={2.8} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        {showAffectedAreas ? (
          <Animated.View
            entering={FadeIn.duration(180)}
            exiting={FadeOut.duration(120)}
            style={[styles.conditionalCard, Shadows.subtle]}>
            <View style={styles.conditionalHeader}>
              <Text style={styles.conditionalQuestion}>Which areas should we be mindful of?</Text>
              <Text style={styles.sectionCaption}>Select all that apply</Text>
            </View>

            <View style={styles.chipsWrap} accessibilityLabel="Affected body areas">
              {AFFECTED_AREA_OPTIONS.map((area) => {
                const selected = healthSafety.affectedAreas.includes(area.id);
                return (
                  <Pressable
                    key={area.id}
                    onPress={() => handleAffectedAreaPress(area.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    accessibilityLabel={area.label}
                    style={({ pressed }) => [
                      styles.chip,
                      selected ? styles.chipSelected : styles.chipUnselected,
                      pressed ? styles.cardPressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Text style={[styles.chipLabel, selected ? styles.labelSelected : null]}>
                      {area.label}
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

            {showOtherAreaInput ? (
              <Animated.View entering={FadeIn.duration(160)}>
                <FormInput
                  label="Other affected area (optional)"
                  placeholder="Briefly describe the area or limitation..."
                  value={healthSafety.otherAffectedAreaNote}
                  onChangeText={handleOtherAreaNoteChange}
                  autoCapitalize="sentences"
                />
              </Animated.View>
            ) : null}
          </Animated.View>
        ) : null}
      </View>

      {/* Section 2: Movements or Activities to Avoid */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>
            Are there any movements or activities you have been advised to avoid?
          </Text>
          <Text style={styles.optionalTag}>Optional</Text>
        </View>

        <View style={styles.chipsWrap} accessibilityLabel="Movements or activities to avoid">
          {RESTRICTION_OPTIONS.map((item) => {
            const selected = healthSafety.movementRestrictions.includes(item.id);
            return (
              <Pressable
                key={item.id}
                onPress={() => handleRestrictionPress(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={item.label}
                style={({ pressed }) => [
                  styles.chip,
                  selected ? [styles.chipSelected, Shadows.subtle] : styles.chipUnselected,
                  pressed ? styles.cardPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={[styles.chipLabel, selected ? styles.labelSelected : null]}>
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

        {showOtherRestrictionInput ? (
          <Animated.View entering={FadeIn.duration(160)}>
            <FormInput
              label="Other movement or activity to avoid (optional)"
              placeholder="Specify any movement or activity..."
              value={healthSafety.otherRestrictionNote}
              onChangeText={handleOtherRestrictionNoteChange}
              autoCapitalize="sentences"
            />
          </Animated.View>
        ) : null}
      </View>

      {/* Section 3: Additional Information */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionQuestion}>Anything else you&apos;d like us to know?</Text>
          <Text style={styles.optionalTag}>Optional</Text>
        </View>

        <View
          style={[
            styles.multilineBox,
            isNotesFocused ? styles.multilineBoxFocused : null,
          ]}>
          <TextInput
            value={healthSafety.additionalNotes}
            onChangeText={handleAdditionalNotesChange}
            onFocus={() => setIsNotesFocused(true)}
            onBlur={() => setIsNotesFocused(false)}
            placeholder="Share anything that might help us make your practice more comfortable..."
            placeholderTextColor={Colors.textMuted}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            accessibilityLabel="Additional comfort or safety notes"
            style={[styles.multilineInput, Platform.OS === 'web' ? webInputReset : null]}
          />
        </View>
      </View>

      {/* Privacy & Safety Notice Card */}
      <View style={styles.noticeCard}>
        <View style={styles.noticeIconBadge}>
          <ShieldCheck size={20} color={Colors.forestGreen} strokeWidth={1.9} />
        </View>
        <View style={styles.noticeTextBlock}>
          <Text style={styles.noticeTitle}>Your well-being matters.</Text>
          <Text style={styles.noticeBody}>
            Your responses will help us consider your stated limitations when designing future
            wellness experiences. Aarogya AI is not a substitute for professional medical advice.
          </Text>
        </View>
      </View>

      {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Back to Lifestyle and Preferences"
          style={({ pressed }) => [
            styles.backActionButton,
            pressed ? styles.backActionPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <ArrowLeft size={18} color={Colors.forestGreen} strokeWidth={2} />
          <Text style={styles.backActionText}>Back</Text>
        </Pressable>

        <PrimaryButton
          label="Finish Setup"
          onPress={handleFinishSetup}
          loading={isSubmitting}
          style={styles.finishAction}
          accessibilityHint="Completes onboarding step 5 review for this session"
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
          accessibilityLabel="Artisanal lotus-patterned ceramic teapot and stoneware cup beside green leaves"
          editorialTagline={BRAND_TAGLINE}
          title="Mindful practice honours your body's boundaries."
          description="Sharing what feels comfortable helps keep your future sessions gentle, supportive, and safe."
        />

        <View style={styles.desktopFormColumn}>
          <ScrollView
            style={styles.flexOne}
            contentContainerStyle={styles.desktopFormScrollContent}
            keyboardShouldPersistTaps="handled"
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
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flexOne}
          contentContainerStyle={[
            styles.mobileScrollContent,
            {
              paddingTop: Math.max(insets.top, Spacing.base) + Spacing.sm,
              paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.lg,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}>
          <View style={[styles.mobileInner, isTablet ? styles.tabletInner : null]}>
            <OnboardingProgressHeader currentStep={5} totalSteps={5} showWordmark />

            <View style={styles.mobileVisualCard}>
              <ImageBackground
                source={HERO_IMAGE}
                resizeMode="cover"
                style={styles.mobileVisualBg}
                imageStyle={styles.mobileVisualImage}
                accessibilityLabel="Artisanal lotus-patterned ceramic teapot and stoneware cup beside green leaves">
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
      </KeyboardAvoidingView>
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
  // Content & sections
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  sectionQuestion: {
    ...Typography.cardTitle,
    color: Colors.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  optionalTag: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textMuted,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    overflow: 'hidden',
    marginTop: 2,
  },
  sectionCaption: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  // Section 1: 4 status options
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  twoColStatus: {
    width: '48.2%',
    flexGrow: 1,
    minWidth: 148,
  },
  fullWidthItem: {
    width: '100%',
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    borderRadius: Radii.input + 2,
    borderWidth: 1.5,
    paddingVertical: Spacing.md + 1,
    paddingHorizontal: Spacing.base,
    minHeight: 52,
  },
  cardUnselected: {
    backgroundColor: Colors.white,
    borderColor: Colors.borderSubtle,
  },
  cardSelected: {
    backgroundColor: Colors.paleSage,
    borderColor: Colors.forestGreen,
  },
  cardPressed: {
    opacity: 0.86,
  },
  statusLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  labelSelected: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.deepGreen,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: Colors.borderHover,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorSelected: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  // Conditional affected areas card
  conditionalCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  conditionalHeader: {
    gap: 2,
  },
  conditionalQuestion: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  // Multi-select chips
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderRadius: Radii.input,
    borderWidth: 1.5,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md + 2,
    minHeight: 44,
  },
  chipUnselected: {
    backgroundColor: Colors.white,
    borderColor: Colors.borderSubtle,
  },
  chipSelected: {
    backgroundColor: Colors.paleSage,
    borderColor: Colors.forestGreen,
  },
  chipLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  chipCheckBadge: {
    width: 18,
    height: 18,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Multiline notes
  multilineBox: {
    backgroundColor: Colors.white,
    borderWidth: 1.25,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input + 2,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    minHeight: 112,
  },
  multilineBoxFocused: {
    borderWidth: 1.5,
    borderColor: Colors.borderFocus,
  },
  multilineInput: {
    ...Typography.input,
    color: Colors.textPrimary,
    minHeight: 88,
  },
  // Privacy notice card
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    backgroundColor: Colors.infoSurface,
    borderWidth: 1,
    borderColor: Colors.infoBorder,
    borderRadius: Radii.card,
    padding: Spacing.lg,
  },
  noticeIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  noticeTextBlock: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  noticeTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 21,
    color: Colors.deepGreen,
  },
  noticeBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  // Actions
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
  finishAction: {
    flex: 1,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
