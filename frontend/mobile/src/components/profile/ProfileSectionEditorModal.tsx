import { Ruler, Scale, User, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextStyle,
  View,
} from 'react-native';

import { DateOfBirthField } from '@/components/onboarding/DateOfBirthField';
import { SegmentedUnitToggle, type UnitOption } from '@/components/onboarding/SegmentedUnitToggle';
import { SelectableOptionCard } from '@/components/onboarding/SelectableOptionCard';
import { FormInput } from '@/components/ui/FormInput';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import {
  AFFECTED_AREA_META,
  EQUIPMENT_OPTION_META,
  EXPERIENCE_LEVEL_META,
  INJURY_STATUS_META,
  MOVEMENT_RESTRICTION_META,
  PRACTICE_DURATION_META,
  PRACTICE_FREQUENCY_META,
  PRACTICE_INTENSITY_META,
  PREFERRED_TIME_META,
  SESSION_DURATION_OPTIONS,
  WELLNESS_GOAL_META,
} from '@/data/profileOptions';
import {
  saveHealthSafetySection,
  saveLifestylePreferencesSection,
  savePersonalDetailsSection,
  saveWellnessGoalsSection,
  saveYogaExperienceSection,
} from '@/services/profileService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type {
  AffectedAreaId,
  EquipmentOptionId,
  HealthSafetyFormValues,
  HeightUnit,
  InjuryStatus,
  LifestylePreferencesFormValues,
  LifestylePreferencesValidationErrors,
  MovementRestrictionId,
  PersonalDetailsFormValues,
  PersonalDetailsValidationErrors,
  PracticeDuration,
  PracticeFrequency,
  PracticeIntensity,
  PreferredPracticeTime,
  WeightUnit,
  WellnessGoalId,
  WellnessGoalsFormValues,
  WellnessGoalsValidationErrors,
  YogaExperienceFormValues,
  YogaExperienceLevel,
  YogaExperienceValidationErrors,
} from '@/types/onboarding';
import type { ProfileSectionKey } from '@/types/profile';
import {
  applyInjuryStatusChange,
  buildHealthSafetyPayload,
  convertCmToFeetInches,
  convertFeetInchesToCm,
  convertKgToLb,
  convertLbToKg,
  sanitizeDecimalInput,
  sanitizeIntegerInput,
  toggleAffectedAreaSelection,
  toggleEquipmentSelection,
  toggleMovementRestrictionSelection,
  validateLifestylePreferencesForm,
  validatePersonalDetailsForm,
  validateWellnessGoalsForm,
  validateYogaExperienceForm,
} from '@/utils/onboardingValidation';

interface ProfileSectionEditorModalProps {
  visibleSection: ProfileSectionKey | null;
  personalDetails: PersonalDetailsFormValues;
  yogaExperience: YogaExperienceFormValues;
  wellnessGoals: WellnessGoalsFormValues;
  lifestylePreferences: LifestylePreferencesFormValues;
  healthSafety: HealthSafetyFormValues;
  onSavePersonalDetails: (next: PersonalDetailsFormValues) => void;
  onSaveYogaExperience: (next: YogaExperienceFormValues) => void;
  onSaveWellnessGoals: (next: WellnessGoalsFormValues) => void;
  onSaveLifestylePreferences: (next: LifestylePreferencesFormValues) => void;
  onSaveHealthSafety: (next: HealthSafetyFormValues) => void;
  onClose: (feedbackMessage?: string) => void;
}

const HEIGHT_UNIT_OPTIONS: readonly UnitOption<HeightUnit>[] = [
  { value: 'cm', label: 'cm' },
  { value: 'ft_in', label: 'ft / in' },
];

const WEIGHT_UNIT_OPTIONS: readonly UnitOption<WeightUnit>[] = [
  { value: 'kg', label: 'kg' },
  { value: 'lb', label: 'lb' },
];

const SECTION_TITLES: Record<ProfileSectionKey, string> = {
  personal_details: 'Edit Personal Details',
  yoga_experience: 'Edit Yoga Experience',
  wellness_goals: 'Edit Wellness Goals',
  lifestyle_preferences: 'Edit Lifestyle & Practice Preferences',
  health_safety: 'Edit Health & Safety Considerations',
};

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function ProfileSectionEditorModal({
  visibleSection,
  personalDetails,
  yogaExperience,
  wellnessGoals,
  lifestylePreferences,
  healthSafety,
  onSavePersonalDetails,
  onSaveYogaExperience,
  onSaveWellnessGoals,
  onSaveLifestylePreferences,
  onSaveHealthSafety,
  onClose,
}: ProfileSectionEditorModalProps) {
  const [draftPersonal, setDraftPersonal] = useState<PersonalDetailsFormValues>(personalDetails);
  const [draftExperience, setDraftExperience] =
    useState<YogaExperienceFormValues>(yogaExperience);
  const [draftGoals, setDraftGoals] = useState<WellnessGoalsFormValues>(wellnessGoals);
  const [draftLifestyle, setDraftLifestyle] =
    useState<LifestylePreferencesFormValues>(lifestylePreferences);
  const [draftHealth, setDraftHealth] = useState<HealthSafetyFormValues>(healthSafety);

  const [personalErrors, setPersonalErrors] = useState<PersonalDetailsValidationErrors>({});
  const [experienceErrors, setExperienceErrors] = useState<YogaExperienceValidationErrors>({});
  const [goalsErrors, setGoalsErrors] = useState<WellnessGoalsValidationErrors>({});
  const [lifestyleErrors, setLifestyleErrors] =
    useState<LifestylePreferencesValidationErrors>({});
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!visibleSection) return;
    setDraftPersonal(personalDetails);
    setDraftExperience(yogaExperience);
    setDraftGoals(wellnessGoals);
    setDraftLifestyle(lifestylePreferences);
    setDraftHealth(healthSafety);
    setPersonalErrors({});
    setExperienceErrors({});
    setGoalsErrors({});
    setLifestyleErrors({});
    setFormNotice(null);
  }, [
    visibleSection,
    personalDetails,
    yogaExperience,
    wellnessGoals,
    lifestylePreferences,
    healthSafety,
  ]);

  if (!visibleSection) {
    return null;
  }

  const handleHeightUnitChange = (nextUnit: HeightUnit) => {
    if (nextUnit === draftPersonal.heightUnit) return;
    setPersonalErrors((prev) => ({ ...prev, height: undefined }));
    if (nextUnit === 'ft_in') {
      const cmNum = Number(draftPersonal.heightCm);
      if (draftPersonal.heightCm.trim() && Number.isFinite(cmNum) && cmNum > 0) {
        const { feet, inches } = convertCmToFeetInches(cmNum);
        setDraftPersonal((prev) => ({
          ...prev,
          heightUnit: 'ft_in',
          heightFeet: String(feet),
          heightInches: String(inches),
        }));
        return;
      }
    } else {
      const ft = Number(draftPersonal.heightFeet || '0');
      const inc = Number(draftPersonal.heightInches || '0');
      if (
        (draftPersonal.heightFeet.trim() || draftPersonal.heightInches.trim()) &&
        Number.isFinite(ft) &&
        Number.isFinite(inc)
      ) {
        setDraftPersonal((prev) => ({
          ...prev,
          heightUnit: 'cm',
          heightCm: String(convertFeetInchesToCm(ft, inc)),
        }));
        return;
      }
    }
    setDraftPersonal((prev) => ({ ...prev, heightUnit: nextUnit }));
  };

  const handleWeightUnitChange = (nextUnit: WeightUnit) => {
    if (nextUnit === draftPersonal.weightUnit) return;
    setPersonalErrors((prev) => ({ ...prev, weight: undefined }));
    const num = Number(draftPersonal.weightValue);
    if (draftPersonal.weightValue.trim() && Number.isFinite(num) && num > 0) {
      const converted = nextUnit === 'lb' ? convertKgToLb(num) : convertLbToKg(num);
      setDraftPersonal((prev) => ({
        ...prev,
        weightUnit: nextUnit,
        weightValue: String(converted),
      }));
      return;
    }
    setDraftPersonal((prev) => ({ ...prev, weightUnit: nextUnit }));
  };

  const handleSave = async () => {
    setFormNotice(null);

    if (visibleSection === 'personal_details') {
      const { errors, payload } = validatePersonalDetailsForm(draftPersonal);
      setPersonalErrors(errors);
      if (!payload) return;
      setIsSaving(true);
      try {
        onSavePersonalDetails(draftPersonal);
        const result = await savePersonalDetailsSection(payload);
        onClose(result.message);
      } finally {
        setIsSaving(false);
      }
      return;
    }

    if (visibleSection === 'yoga_experience') {
      const { errors, payload } = validateYogaExperienceForm(draftExperience);
      setExperienceErrors(errors);
      if (!payload) return;
      setIsSaving(true);
      try {
        onSaveYogaExperience(draftExperience);
        const result = await saveYogaExperienceSection(payload);
        onClose(result.message);
      } finally {
        setIsSaving(false);
      }
      return;
    }

    if (visibleSection === 'wellness_goals') {
      const { errors, payload } = validateWellnessGoalsForm(draftGoals);
      setGoalsErrors(errors);
      if (!payload) return;
      setIsSaving(true);
      try {
        onSaveWellnessGoals(draftGoals);
        const result = await saveWellnessGoalsSection(payload);
        onClose(result.message);
      } finally {
        setIsSaving(false);
      }
      return;
    }

    if (visibleSection === 'lifestyle_preferences') {
      const { errors, payload } = validateLifestylePreferencesForm(draftLifestyle);
      setLifestyleErrors(errors);
      if (!payload) return;
      setIsSaving(true);
      try {
        onSaveLifestylePreferences(draftLifestyle);
        const result = await saveLifestylePreferencesSection(payload);
        onClose(result.message);
      } finally {
        setIsSaving(false);
      }
      return;
    }

    if (visibleSection === 'health_safety') {
      setIsSaving(true);
      try {
        onSaveHealthSafety(draftHealth);
        const payload = buildHealthSafetyPayload(draftHealth);
        const result = await saveHealthSafetySection(payload);
        onClose(result.message);
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <Modal
      visible={Boolean(visibleSection)}
      transparent
      animationType="fade"
      onRequestClose={() => onClose()}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <View style={[styles.sheet, Platform.OS === 'web' ? Shadows.subtle : null]}>
          <View style={styles.sheetHeader}>
            <View style={styles.sheetHeaderCopy}>
              <Text style={styles.sheetEyebrow}>SESSION PROFILE EDITOR</Text>
              <Text style={styles.sheetTitle}>{SECTION_TITLES[visibleSection]}</Text>
            </View>
            <Pressable
              onPress={() => onClose()}
              accessibilityRole="button"
              accessibilityLabel="Close editor"
              style={({ pressed }) => [
                styles.closeButton,
                pressed ? styles.buttonPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <X size={18} color={Colors.deepCharcoal} strokeWidth={2} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollBody}
            contentContainerStyle={styles.scrollBodyContent}
            showsVerticalScrollIndicator={false}>
            {formNotice ? <StatusBanner variant="error" message={formNotice} /> : null}

            {visibleSection === 'personal_details' ? (
              <View style={styles.sectionStack}>
                <FormInput
                  label="Full name"
                  placeholder="Enter your full name"
                  value={draftPersonal.fullName}
                  onChangeText={(value) => {
                    setDraftPersonal((prev) => ({ ...prev, fullName: value }));
                    if (personalErrors.fullName) {
                      setPersonalErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  error={personalErrors.fullName}
                  leftIcon={<User size={17} color={Colors.textMuted} strokeWidth={1.8} />}
                />

                <DateOfBirthField
                  value={draftPersonal.dateOfBirth}
                  onChange={(nextDob) => {
                    setDraftPersonal((prev) => ({ ...prev, dateOfBirth: nextDob }));
                    if (personalErrors.dateOfBirth) {
                      setPersonalErrors((prev) => ({ ...prev, dateOfBirth: undefined }));
                    }
                  }}
                  error={personalErrors.dateOfBirth}
                />

                <View style={styles.metricGroup}>
                  <View style={styles.metricHeader}>
                    <Text style={styles.fieldLabel}>Height (optional)</Text>
                    <SegmentedUnitToggle
                      options={HEIGHT_UNIT_OPTIONS}
                      selectedValue={draftPersonal.heightUnit}
                      onSelect={handleHeightUnitChange}
                      accessibilityLabel="Height unit"
                    />
                  </View>

                  {draftPersonal.heightUnit === 'cm' ? (
                    <FormInput
                      label="Height in cm"
                      placeholder="e.g. 168"
                      value={draftPersonal.heightCm}
                      onChangeText={(val) =>
                        setDraftPersonal((prev) => ({
                          ...prev,
                          heightCm: sanitizeDecimalInput(val),
                        }))
                      }
                      error={personalErrors.height}
                      keyboardType="decimal-pad"
                      leftIcon={<Ruler size={17} color={Colors.textMuted} strokeWidth={1.8} />}
                    />
                  ) : (
                    <View style={styles.splitInputsRow}>
                      <View style={styles.splitInputCol}>
                        <FormInput
                          label="Feet"
                          placeholder="5"
                          value={draftPersonal.heightFeet}
                          onChangeText={(val) =>
                            setDraftPersonal((prev) => ({
                              ...prev,
                              heightFeet: sanitizeIntegerInput(val),
                            }))
                          }
                          keyboardType="number-pad"
                        />
                      </View>
                      <View style={styles.splitInputCol}>
                        <FormInput
                          label="Inches"
                          placeholder="6"
                          value={draftPersonal.heightInches}
                          onChangeText={(val) =>
                            setDraftPersonal((prev) => ({
                              ...prev,
                              heightInches: sanitizeIntegerInput(val),
                            }))
                          }
                          error={personalErrors.height}
                          keyboardType="number-pad"
                        />
                      </View>
                    </View>
                  )}
                </View>

                <View style={styles.metricGroup}>
                  <View style={styles.metricHeader}>
                    <Text style={styles.fieldLabel}>Weight (optional)</Text>
                    <SegmentedUnitToggle
                      options={WEIGHT_UNIT_OPTIONS}
                      selectedValue={draftPersonal.weightUnit}
                      onSelect={handleWeightUnitChange}
                      accessibilityLabel="Weight unit"
                    />
                  </View>
                  <FormInput
                    label={`Weight in ${draftPersonal.weightUnit}`}
                    placeholder={draftPersonal.weightUnit === 'kg' ? 'e.g. 62' : 'e.g. 137'}
                    value={draftPersonal.weightValue}
                    onChangeText={(val) =>
                      setDraftPersonal((prev) => ({
                        ...prev,
                        weightValue: sanitizeDecimalInput(val),
                      }))
                    }
                    error={personalErrors.weight}
                    keyboardType="decimal-pad"
                    leftIcon={<Scale size={17} color={Colors.textMuted} strokeWidth={1.8} />}
                  />
                </View>
              </View>
            ) : null}

            {visibleSection === 'yoga_experience' ? (
              <View style={styles.sectionStack}>
                <Text style={styles.fieldLabel}>Experience level</Text>
                {experienceErrors.experienceLevel ? (
                  <Text style={styles.errorText}>{experienceErrors.experienceLevel}</Text>
                ) : null}
                {(Object.keys(EXPERIENCE_LEVEL_META) as YogaExperienceLevel[]).map((level) => (
                  <SelectableOptionCard
                    key={level}
                    title={EXPERIENCE_LEVEL_META[level].label}
                    description={EXPERIENCE_LEVEL_META[level].description}
                    selected={draftExperience.experienceLevel === level}
                    onPress={() => {
                      setDraftExperience((prev) => ({ ...prev, experienceLevel: level }));
                      setExperienceErrors((prev) => ({ ...prev, experienceLevel: undefined }));
                    }}
                  />
                ))}

                <Text style={styles.fieldLabel}>Practice frequency</Text>
                {experienceErrors.practiceFrequency ? (
                  <Text style={styles.errorText}>{experienceErrors.practiceFrequency}</Text>
                ) : null}
                {(Object.keys(PRACTICE_FREQUENCY_META) as PracticeFrequency[]).map((freq) => (
                  <SelectableOptionCard
                    key={freq}
                    variant="compact"
                    title={PRACTICE_FREQUENCY_META[freq].label}
                    description={PRACTICE_FREQUENCY_META[freq].description}
                    selected={draftExperience.practiceFrequency === freq}
                    onPress={() => {
                      setDraftExperience((prev) => ({ ...prev, practiceFrequency: freq }));
                      setExperienceErrors((prev) => ({ ...prev, practiceFrequency: undefined }));
                    }}
                  />
                ))}

                <Text style={styles.fieldLabel}>How long have you practiced?</Text>
                {experienceErrors.practiceDuration ? (
                  <Text style={styles.errorText}>{experienceErrors.practiceDuration}</Text>
                ) : null}
                <View style={styles.chipsWrap}>
                  {(Object.keys(PRACTICE_DURATION_META) as PracticeDuration[]).map((dur) => (
                    <SelectableOptionCard
                      key={dur}
                      variant="compact"
                      title={PRACTICE_DURATION_META[dur].label}
                      selected={draftExperience.practiceDuration === dur}
                      onPress={() => {
                        setDraftExperience((prev) => ({ ...prev, practiceDuration: dur }));
                        setExperienceErrors((prev) => ({ ...prev, practiceDuration: undefined }));
                      }}
                    />
                  ))}
                </View>
              </View>
            ) : null}

            {visibleSection === 'wellness_goals' ? (
              <View style={styles.sectionStack}>
                <Text style={styles.fieldHelper}>
                  Select one or more wellness goals for your Aarogya AI practice.
                </Text>
                {goalsErrors.selectedGoals ? (
                  <Text style={styles.errorText}>{goalsErrors.selectedGoals}</Text>
                ) : null}
                {(Object.keys(WELLNESS_GOAL_META) as WellnessGoalId[]).map((goalId) => (
                  <SelectableOptionCard
                    key={goalId}
                    selectionMode="multiple"
                    title={WELLNESS_GOAL_META[goalId].label}
                    description={WELLNESS_GOAL_META[goalId].description}
                    selected={draftGoals.selectedGoals.includes(goalId)}
                    onPress={() => {
                      setDraftGoals((prev) => ({
                        selectedGoals: prev.selectedGoals.includes(goalId)
                          ? prev.selectedGoals.filter((id) => id !== goalId)
                          : [...prev.selectedGoals, goalId],
                      }));
                      setGoalsErrors({});
                    }}
                  />
                ))}
              </View>
            ) : null}

            {visibleSection === 'lifestyle_preferences' ? (
              <View style={styles.sectionStack}>
                <Text style={styles.fieldLabel}>Preferred session duration</Text>
                {lifestyleErrors.sessionDuration ? (
                  <Text style={styles.errorText}>{lifestyleErrors.sessionDuration}</Text>
                ) : null}
                <View style={styles.chipsWrap}>
                  {SESSION_DURATION_OPTIONS.map((minutes) => (
                    <SelectableOptionCard
                      key={minutes}
                      variant="compact"
                      title={`${minutes} min`}
                      selected={draftLifestyle.sessionDuration === minutes}
                      onPress={() => {
                        setDraftLifestyle((prev) => ({ ...prev, sessionDuration: minutes }));
                        setLifestyleErrors((prev) => ({ ...prev, sessionDuration: undefined }));
                      }}
                    />
                  ))}
                </View>

                <Text style={styles.fieldLabel}>Preferred practice time</Text>
                {lifestyleErrors.preferredTime ? (
                  <Text style={styles.errorText}>{lifestyleErrors.preferredTime}</Text>
                ) : null}
                {(Object.keys(PREFERRED_TIME_META) as PreferredPracticeTime[]).map((timeId) => (
                  <SelectableOptionCard
                    key={timeId}
                    variant="compact"
                    title={PREFERRED_TIME_META[timeId].label}
                    description={PREFERRED_TIME_META[timeId].description}
                    selected={draftLifestyle.preferredTime === timeId}
                    onPress={() => {
                      setDraftLifestyle((prev) => ({ ...prev, preferredTime: timeId }));
                      setLifestyleErrors((prev) => ({ ...prev, preferredTime: undefined }));
                    }}
                  />
                ))}

                <Text style={styles.fieldLabel}>Practice intensity</Text>
                {lifestyleErrors.practiceIntensity ? (
                  <Text style={styles.errorText}>{lifestyleErrors.practiceIntensity}</Text>
                ) : null}
                {(Object.keys(PRACTICE_INTENSITY_META) as PracticeIntensity[]).map((intensity) => (
                  <SelectableOptionCard
                    key={intensity}
                    variant="compact"
                    title={PRACTICE_INTENSITY_META[intensity].label}
                    description={PRACTICE_INTENSITY_META[intensity].description}
                    selected={draftLifestyle.practiceIntensity === intensity}
                    onPress={() => {
                      setDraftLifestyle((prev) => ({ ...prev, practiceIntensity: intensity }));
                      setLifestyleErrors((prev) => ({ ...prev, practiceIntensity: undefined }));
                    }}
                  />
                ))}

                <Text style={styles.fieldLabel}>Available equipment</Text>
                {lifestyleErrors.availableEquipment ? (
                  <Text style={styles.errorText}>{lifestyleErrors.availableEquipment}</Text>
                ) : null}
                {(Object.keys(EQUIPMENT_OPTION_META) as EquipmentOptionId[]).map((eqId) => (
                  <SelectableOptionCard
                    key={eqId}
                    variant="compact"
                    selectionMode="multiple"
                    title={EQUIPMENT_OPTION_META[eqId].label}
                    selected={draftLifestyle.availableEquipment.includes(eqId)}
                    onPress={() => {
                      setDraftLifestyle((prev) => ({
                        ...prev,
                        availableEquipment: toggleEquipmentSelection(prev.availableEquipment, eqId),
                      }));
                      setLifestyleErrors((prev) => ({ ...prev, availableEquipment: undefined }));
                    }}
                  />
                ))}
              </View>
            ) : null}

            {visibleSection === 'health_safety' ? (
              <View style={styles.sectionStack}>
                <Text style={styles.fieldLabel}>Any current injuries or discomfort?</Text>
                {(Object.keys(INJURY_STATUS_META) as InjuryStatus[]).map((status) => (
                  <SelectableOptionCard
                    key={status}
                    variant="compact"
                    title={INJURY_STATUS_META[status].label}
                    selected={draftHealth.injuryStatus === status}
                    onPress={() =>
                      setDraftHealth((prev) => applyInjuryStatusChange(prev, status))
                    }
                  />
                ))}

                {draftHealth.injuryStatus === 'yes' || draftHealth.injuryStatus === 'not_sure' ? (
                  <>
                    <Text style={styles.fieldLabel}>Affected areas</Text>
                    {(Object.keys(AFFECTED_AREA_META) as AffectedAreaId[]).map((area) => (
                      <SelectableOptionCard
                        key={area}
                        variant="compact"
                        selectionMode="multiple"
                        title={AFFECTED_AREA_META[area].label}
                        selected={draftHealth.affectedAreas.includes(area)}
                        onPress={() =>
                          setDraftHealth((prev) => toggleAffectedAreaSelection(prev, area))
                        }
                      />
                    ))}
                  </>
                ) : null}

                <Text style={styles.fieldLabel}>Movement restrictions</Text>
                {(Object.keys(MOVEMENT_RESTRICTION_META) as MovementRestrictionId[]).map(
                  (restriction) => (
                    <SelectableOptionCard
                      key={restriction}
                      variant="compact"
                      selectionMode="multiple"
                      title={MOVEMENT_RESTRICTION_META[restriction].label}
                      selected={draftHealth.movementRestrictions.includes(restriction)}
                      onPress={() =>
                        setDraftHealth((prev) =>
                          toggleMovementRestrictionSelection(prev, restriction)
                        )
                      }
                    />
                  )
                )}

                <View style={styles.notesGroup}>
                  <Text style={styles.fieldLabel}>Additional safety notes (optional)</Text>
                  <TextInput
                    value={draftHealth.additionalNotes}
                    onChangeText={(text) =>
                      setDraftHealth((prev) => ({ ...prev, additionalNotes: text }))
                    }
                    placeholder="Share any specific posture precautions or notes..."
                    placeholderTextColor={Colors.textMuted}
                    multiline
                    numberOfLines={3}
                    style={[styles.notesInput, Platform.OS === 'web' ? webInputReset : null]}
                  />
                </View>
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.sheetFooter}>
            <Text style={styles.footerDisclaimer}>
              Session draft only · Changes are not permanently saved until backend integration is
              connected.
            </Text>
            <View style={styles.footerButtons}>
              <Pressable
                onPress={() => onClose()}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed ? styles.buttonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.cancelButtonLabel}>Cancel</Text>
              </Pressable>
              <View style={styles.saveButtonWrap}>
                <PrimaryButton
                  label="Update Session"
                  onPress={handleSave}
                  loading={isSaving}
                />
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(25, 55, 45, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.md,
  },
  sheet: {
    width: '100%',
    maxWidth: 600,
    maxHeight: '90%',
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md + 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  sheetHeaderCopy: {
    flex: 1,
    gap: 2,
  },
  sheetEyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.0,
    color: Colors.sage,
  },
  sheetTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    flexGrow: 0,
  },
  scrollBodyContent: {
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  sectionStack: {
    gap: Spacing.md,
  },
  metricGroup: {
    gap: Spacing.sm,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  splitInputsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  splitInputCol: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
    marginTop: 4,
  },
  fieldHelper: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  chipsWrap: {
    gap: Spacing.sm,
  },
  notesGroup: {
    gap: Spacing.sm,
  },
  notesInput: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    minHeight: 88,
    textAlignVertical: 'top',
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.deepCharcoal,
  },
  sheetFooter: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: Spacing.sm + 2,
  },
  footerDisclaimer: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  footerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  cancelButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  saveButtonWrap: {
    flex: 1,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
