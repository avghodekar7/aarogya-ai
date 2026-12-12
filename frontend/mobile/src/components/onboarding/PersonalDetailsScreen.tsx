import { LinearGradient } from 'expo-linear-gradient';
import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ruler, Scale, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextStyle,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EditorialMediaPanel } from '@/components/auth/EditorialMediaPanel';
import { DateOfBirthField } from '@/components/onboarding/DateOfBirthField';
import { OnboardingProgressHeader } from '@/components/onboarding/OnboardingProgressHeader';
import { SegmentedUnitToggle, type UnitOption } from '@/components/onboarding/SegmentedUnitToggle';
import { FormInput } from '@/components/ui/FormInput';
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
  DateOfBirthValue,
  HeightUnit,
  PersonalDetailsValidationErrors,
  WeightUnit,
} from '@/types/onboarding';
import {
  convertCmToFeetInches,
  convertKgToLb,
  convertLbToKg,
  MAX_WEIGHT_KG,
  MAX_WEIGHT_LB,
  MIN_WEIGHT_KG,
  MIN_WEIGHT_LB,
  sanitizeDecimalInput,
  sanitizeIntegerInput,
  validateDateOfBirth,
  validateHeightInputs,
  validatePersonalDetailsForm,
  validateWeightInput,
} from '@/utils/onboardingValidation';
import { validateFullName } from '@/utils/validation';

const HERO_IMAGE = require('@/assets/images/onboarding-personal-details.jpg');

const HEIGHT_UNIT_OPTIONS: readonly UnitOption<HeightUnit>[] = [
  { value: 'cm', label: 'cm' },
  { value: 'ft_in', label: 'ft / in' },
];

const WEIGHT_UNIT_OPTIONS: readonly UnitOption<WeightUnit>[] = [
  { value: 'kg', label: 'kg' },
  { value: 'lb', label: 'lb' },
];

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function PersonalDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ fullName?: string }>();
  const initialFullName = typeof params.fullName === 'string' ? params.fullName : '';

  const { height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();
  const { personalDetails, setPersonalDetails } = useOnboardingSession();

  const {
    fullName,
    dateOfBirth,
    heightUnit,
    heightCm,
    heightFeet,
    heightInches,
    weightUnit,
    weightValue,
  } = personalDetails;

  const setFullName = (value: string) =>
    setPersonalDetails((prev) => ({ ...prev, fullName: value }));
  const setDateOfBirth = (value: DateOfBirthValue | null) =>
    setPersonalDetails((prev) => ({ ...prev, dateOfBirth: value }));
  const setHeightUnit = (value: HeightUnit) =>
    setPersonalDetails((prev) => ({ ...prev, heightUnit: value }));
  const setHeightCm = (value: string) =>
    setPersonalDetails((prev) => ({ ...prev, heightCm: value }));
  const setHeightFeet = (value: string) =>
    setPersonalDetails((prev) => ({ ...prev, heightFeet: value }));
  const setHeightInches = (value: string) =>
    setPersonalDetails((prev) => ({ ...prev, heightInches: value }));
  const setWeightUnit = (value: WeightUnit) =>
    setPersonalDetails((prev) => ({ ...prev, weightUnit: value }));
  const setWeightValue = (value: string) =>
    setPersonalDetails((prev) => ({ ...prev, weightValue: value }));

  useEffect(() => {
    if (initialFullName && !personalDetails.fullName) {
      setPersonalDetails((prev) => ({ ...prev, fullName: initialFullName }));
    }
  }, [initialFullName, personalDetails.fullName, setPersonalDetails]);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<PersonalDetailsValidationErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: validateFullName(value) }));
    }
  };

  const handleDobChange = (nextDob: DateOfBirthValue) => {
    setDateOfBirth(nextDob);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.dateOfBirth) {
      setErrors((prev) => ({ ...prev, dateOfBirth: validateDateOfBirth(nextDob) }));
    }
  };

  const handleHeightUnitChange = (nextUnit: HeightUnit) => {
    if (nextUnit === heightUnit) return;
    if (notice) setNotice(null);

    if (nextUnit === 'ft_in') {
      const check = validateHeightInputs('cm', heightCm, heightFeet, heightInches);
      if (check.normalizedCm !== undefined) {
        const converted = convertCmToFeetInches(check.normalizedCm);
        setHeightFeet(String(converted.feet));
        setHeightInches(String(converted.inches));
        setErrors((prev) => ({ ...prev, height: undefined }));
      } else {
        const recheck = validateHeightInputs('ft_in', heightCm, heightFeet, heightInches);
        setErrors((prev) => ({ ...prev, height: recheck.error }));
      }
    } else {
      const check = validateHeightInputs('ft_in', heightCm, heightFeet, heightInches);
      if (check.normalizedCm !== undefined) {
        setHeightCm(String(Math.round(check.normalizedCm * 10) / 10));
        setErrors((prev) => ({ ...prev, height: undefined }));
      } else {
        const recheck = validateHeightInputs('cm', heightCm, heightFeet, heightInches);
        setErrors((prev) => ({ ...prev, height: recheck.error }));
      }
    }

    setHeightUnit(nextUnit);
  };

  const runLiveDecimalHeightCheck = (nextCm: string, nextFeet: string, nextInches: string, unit: HeightUnit) => {
    const activeRaw = unit === 'cm' ? nextCm : nextInches;
    if (activeRaw.endsWith('.')) {
      return;
    }
    const check = validateHeightInputs(unit, nextCm, nextFeet, nextInches);
    setErrors((prev) => ({ ...prev, height: check.error }));
  };

  const handleHeightCmChange = (rawValue: string) => {
    const value = sanitizeDecimalInput(rawValue);
    setHeightCm(value);
    if (notice) setNotice(null);
    runLiveDecimalHeightCheck(value, heightFeet, heightInches, 'cm');
  };

  const handleHeightFeetChange = (rawValue: string) => {
    const value = sanitizeIntegerInput(rawValue);
    setHeightFeet(value);
    if (notice) setNotice(null);
    runLiveDecimalHeightCheck(heightCm, value, heightInches, 'ft_in');
  };

  const handleHeightInchesChange = (rawValue: string) => {
    const value = sanitizeDecimalInput(rawValue);
    setHeightInches(value);
    if (notice) setNotice(null);
    runLiveDecimalHeightCheck(heightCm, heightFeet, value, 'ft_in');
  };

  const handleHeightBlur = () => {
    setFocusedField(null);
    const check = validateHeightInputs(heightUnit, heightCm, heightFeet, heightInches);
    setErrors((prev) => ({ ...prev, height: check.error }));
  };

  const handleWeightUnitChange = (nextUnit: WeightUnit) => {
    if (nextUnit === weightUnit) return;
    if (notice) setNotice(null);

    const trimmed = weightValue.trim();
    const parsed = Number(trimmed);
    let nextValue = weightValue;

    if (
      trimmed &&
      /^\d+(\.\d{1,2})?$/.test(trimmed) &&
      Number.isFinite(parsed) &&
      parsed > 0
    ) {
      if (nextUnit === 'lb' && parsed >= MIN_WEIGHT_KG && parsed <= MAX_WEIGHT_KG) {
        nextValue = String(convertKgToLb(parsed));
        setWeightValue(nextValue);
      } else if (nextUnit === 'kg' && parsed >= MIN_WEIGHT_LB && parsed <= MAX_WEIGHT_LB) {
        nextValue = String(convertLbToKg(parsed));
        setWeightValue(nextValue);
      }
    }

    setWeightUnit(nextUnit);
    const recheck = validateWeightInput(nextUnit, nextValue);
    setErrors((prev) => ({ ...prev, weight: recheck.error }));
  };

  const handleWeightValueChange = (rawValue: string) => {
    const value = sanitizeDecimalInput(rawValue);
    setWeightValue(value);
    if (notice) setNotice(null);
    if (value.endsWith('.')) {
      return;
    }
    const check = validateWeightInput(weightUnit, value);
    setErrors((prev) => ({ ...prev, weight: check.error }));
  };

  const handleWeightBlur = () => {
    setFocusedField(null);
    const check = validateWeightInput(weightUnit, weightValue);
    setErrors((prev) => ({ ...prev, weight: check.error }));
  };

  const handleContinue = () => {
    setHasAttemptedSubmit(true);
    setNotice(null);

    const { errors: validationErrors, payload } = validatePersonalDetailsForm({
      fullName,
      dateOfBirth,
      heightUnit,
      heightCm,
      heightFeet,
      heightInches,
      weightUnit,
      weightValue,
    });

    setErrors(validationErrors);
    if (!payload) {
      return;
    }

    router.push('/onboarding/yoga-experience' as Href);
  };

  const renderForm = () => (
    <View style={styles.formStack}>
      {isDesktop ? (
        <OnboardingProgressHeader
          currentStep={1}
          totalSteps={5}
          stepTitle="Personal Details"
          showWordmark={false}
        />
      ) : null}

      <View style={styles.headerBlock}>
        <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
          Let&apos;s get to know you
        </Text>
        <Text style={styles.subtitle}>
          Share a few foundational details so Aarogya AI can tailor posture cues, movement pacing,
          and daily wellness insights to you.
        </Text>
      </View>

      <View style={styles.fieldsBlock}>
        <FormInput
          label="Full name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={handleFullNameChange}
          error={errors.fullName}
          autoCapitalize="words"
          autoCorrect={false}
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
          leftIcon={<User size={18} color={Colors.textMuted} strokeWidth={1.8} />}
        />

        <DateOfBirthField
          value={dateOfBirth}
          onChange={handleDobChange}
          error={errors.dateOfBirth}
        />

        <View style={[styles.measurementsCard, Shadows.subtle]}>
          <View style={styles.measurementBlock}>
            <View style={styles.measurementHeader}>
              <View style={styles.measurementTitleRow}>
                <Ruler size={16} color={Colors.forestGreen} strokeWidth={1.9} />
                <Text style={styles.measurementLabel}>Height</Text>
                <Text style={styles.optionalTag}>Optional</Text>
              </View>
              <SegmentedUnitToggle
                options={HEIGHT_UNIT_OPTIONS}
                selectedValue={heightUnit}
                onSelect={handleHeightUnitChange}
                accessibilityLabel="Select height unit"
              />
            </View>

            {heightUnit === 'cm' ? (
              <View
                style={[
                  styles.unitInputBox,
                  focusedField === 'heightCm' ? styles.unitInputFocused : null,
                  errors.height ? styles.unitInputError : null,
                ]}>
                <TextInput
                  value={heightCm}
                  onChangeText={handleHeightCmChange}
                  onFocus={() => setFocusedField('heightCm')}
                  onBlur={handleHeightBlur}
                  placeholder="Enter height"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="decimal-pad"
                  accessibilityLabel="Height in centimeters"
                  style={[styles.unitInput, Platform.OS === 'web' ? webInputReset : null]}
                />
                <Text style={styles.unitSuffix}>cm</Text>
              </View>
            ) : (
              <View style={styles.splitRow}>
                <View
                  style={[
                    styles.unitInputBox,
                    styles.splitField,
                    focusedField === 'heightFeet' ? styles.unitInputFocused : null,
                    errors.height ? styles.unitInputError : null,
                  ]}>
                  <TextInput
                    value={heightFeet}
                    onChangeText={handleHeightFeetChange}
                    onFocus={() => setFocusedField('heightFeet')}
                    onBlur={handleHeightBlur}
                    placeholder="Feet"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType="number-pad"
                    accessibilityLabel="Height in feet"
                    style={[styles.unitInput, Platform.OS === 'web' ? webInputReset : null]}
                  />
                  <Text style={styles.unitSuffix}>ft</Text>
                </View>

                <View
                  style={[
                    styles.unitInputBox,
                    styles.splitField,
                    focusedField === 'heightInches' ? styles.unitInputFocused : null,
                    errors.height ? styles.unitInputError : null,
                  ]}>
                  <TextInput
                    value={heightInches}
                    onChangeText={handleHeightInchesChange}
                    onFocus={() => setFocusedField('heightInches')}
                    onBlur={handleHeightBlur}
                    placeholder="Inches"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType="decimal-pad"
                    accessibilityLabel="Height in inches"
                    style={[styles.unitInput, Platform.OS === 'web' ? webInputReset : null]}
                  />
                  <Text style={styles.unitSuffix}>in</Text>
                </View>
              </View>
            )}

            {errors.height ? (
              <Text style={styles.errorText} accessibilityLiveRegion="polite">
                {errors.height}
              </Text>
            ) : null}
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.measurementBlock}>
            <View style={styles.measurementHeader}>
              <View style={styles.measurementTitleRow}>
                <Scale size={16} color={Colors.forestGreen} strokeWidth={1.9} />
                <Text style={styles.measurementLabel}>Weight</Text>
                <Text style={styles.optionalTag}>Optional</Text>
              </View>
              <SegmentedUnitToggle
                options={WEIGHT_UNIT_OPTIONS}
                selectedValue={weightUnit}
                onSelect={handleWeightUnitChange}
                accessibilityLabel="Select weight unit"
              />
            </View>

            <View
              style={[
                styles.unitInputBox,
                focusedField === 'weight' ? styles.unitInputFocused : null,
                errors.weight ? styles.unitInputError : null,
              ]}>
              <TextInput
                value={weightValue}
                onChangeText={handleWeightValueChange}
                onFocus={() => setFocusedField('weight')}
                onBlur={handleWeightBlur}
                placeholder="Enter weight"
                placeholderTextColor={Colors.textMuted}
                keyboardType="decimal-pad"
                accessibilityLabel={`Weight in ${weightUnit}`}
                style={[styles.unitInput, Platform.OS === 'web' ? webInputReset : null]}
              />
              <Text style={styles.unitSuffix}>{weightUnit}</Text>
            </View>

            {errors.weight ? (
              <Text style={styles.errorText} accessibilityLiveRegion="polite">
                {errors.weight}
              </Text>
            ) : null}
          </View>
        </View>
      </View>

      {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

      <PrimaryButton
        label="Continue"
        onPress={handleContinue}
        accessibilityHint="Validates your personal details and continues to Yoga Experience"
      />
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
          accessibilityLabel="Practitioner performing a gentle lunge yoga stretch on a mat beside an indoor plant"
          editorialTagline={BRAND_TAGLINE}
          title="Personalization grounded in your natural rhythm."
          description="Your baseline helps Aarogya AI adapt yoga cues, mobility pacing, and wellness guidance safely."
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
            <OnboardingProgressHeader currentStep={1} totalSteps={5} showWordmark />

            <View style={styles.mobileVisualCard}>
              <ImageBackground
                source={HERO_IMAGE}
                resizeMode="cover"
                style={styles.mobileVisualBg}
                imageStyle={styles.mobileVisualImage}
                accessibilityLabel="Practitioner performing a gentle lunge yoga stretch on a mat beside an indoor plant">
                <LinearGradient
                  colors={['rgba(25, 55, 45, 0.16)', 'rgba(25, 55, 45, 0.76)']}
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.xxl,
  },
  desktopFormInner: {
    width: '100%',
    maxWidth: 480,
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
    maxWidth: 500,
    alignSelf: 'center',
  },
  mobileVisualCard: {
    height: 156,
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
    fontSize: 22,
    lineHeight: 27,
    color: Colors.white,
  },
  // Form typography & fields
  formStack: {
    gap: Spacing.lg + 2,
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
  fieldsBlock: {
    gap: Spacing.lg,
  },
  measurementsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  measurementBlock: {
    gap: Spacing.sm + 2,
  },
  measurementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  measurementTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  measurementLabel: {
    ...Typography.label,
    color: Colors.textPrimary,
  },
  optionalTag: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textMuted,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  unitInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warmIvory,
    borderWidth: 1.25,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input,
    minHeight: 50,
    paddingHorizontal: Spacing.md + 2,
  },
  unitInputFocused: {
    borderWidth: 1.5,
    borderColor: Colors.borderFocus,
    backgroundColor: Colors.white,
  },
  unitInputError: {
    borderColor: Colors.error,
    backgroundColor: Colors.surfaceInput,
  },
  unitInput: {
    ...Typography.input,
    flex: 1,
    minWidth: 0,
    color: Colors.textPrimary,
    paddingVertical: Spacing.sm + 2,
  },
  unitSuffix: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  splitRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  splitField: {
    flex: 1,
    minWidth: 0,
  },
  cardDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
});
