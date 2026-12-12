import type {
  AffectedAreaId,
  DateOfBirthValue,
  EquipmentOptionId,
  HealthSafetyFormValues,
  HealthSafetyPayload,
  HeightUnit,
  InjuryStatus,
  LifestylePreferencesFormValues,
  LifestylePreferencesPayload,
  LifestylePreferencesValidationErrors,
  MovementRestrictionId,
  PersonalDetailsFormValues,
  PersonalDetailsPayload,
  PersonalDetailsValidationErrors,
  WeightUnit,
  WellnessGoalsFormValues,
  WellnessGoalsPayload,
  WellnessGoalsValidationErrors,
  YogaExperienceFormValues,
  YogaExperiencePayload,
  YogaExperienceValidationErrors,
} from '@/types/onboarding';
import { validateFullName } from '@/utils/validation';

const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const MIN_ONBOARDING_AGE = 13;
export const MAX_ONBOARDING_AGE = 110;

export const MIN_HEIGHT_CM = 92; // 3 ft 0 in
export const MAX_HEIGHT_CM = 250; // 8 ft 2 in
export const MIN_HEIGHT_FEET = 3;
export const MAX_HEIGHT_FEET = 8;

export const MIN_WEIGHT_KG = 25;
export const MAX_WEIGHT_KG = 300;
export const MIN_WEIGHT_LB = 55;
export const MAX_WEIGHT_LB = 662;

const STRICT_DECIMAL_REGEX = /^\d+(\.\d{1,2})?$/;
const STRICT_INTEGER_REGEX = /^\d+$/;

/**
 * Strips letters, minus signs, scientific notation, and extra decimal points
 * while allowing at most one decimal point and up to two fractional digits.
 */
export function sanitizeDecimalInput(raw: string): string {
  let result = '';
  let hasDot = false;
  let decimalsCount = 0;

  for (const ch of raw) {
    if (ch >= '0' && ch <= '9') {
      if (hasDot) {
        if (decimalsCount >= 2) continue;
        decimalsCount += 1;
      }
      result += ch;
    } else if (ch === '.' && !hasDot) {
      hasDot = true;
      result += result.length === 0 ? '0.' : '.';
    }
  }

  return result;
}

/**
 * Strips any non-digit characters (letters, minus signs, decimals, spaces).
 */
export function sanitizeIntegerInput(raw: string): string {
  return raw.replace(/\D+/g, '');
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function formatDobDisplay(dob: DateOfBirthValue): string {
  const monthLabel = MONTH_SHORT_NAMES[dob.month - 1] ?? '';
  const dayPadded = String(dob.day).padStart(2, '0');
  return `${dayPadded} ${monthLabel} ${dob.year}`;
}

export function formatDobIso(dob: DateOfBirthValue): string {
  const monthPadded = String(dob.month).padStart(2, '0');
  const dayPadded = String(dob.day).padStart(2, '0');
  return `${dob.year}-${monthPadded}-${dayPadded}`;
}

export function calculateAgeFromDob(
  dob: DateOfBirthValue,
  referenceDate: Date = new Date()
): number {
  let age = referenceDate.getFullYear() - dob.year;
  const monthDiff = referenceDate.getMonth() + 1 - dob.month;
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < dob.day)) {
    age -= 1;
  }
  return age;
}

export function validateDateOfBirth(dob: DateOfBirthValue | null): string | undefined {
  if (!dob) {
    return 'Please select your date of birth.';
  }
  const maxDays = getDaysInMonth(dob.year, dob.month);
  if (dob.month < 1 || dob.month > 12 || dob.day < 1 || dob.day > maxDays) {
    return 'Please select a valid calendar date.';
  }

  const candidate = new Date(dob.year, dob.month - 1, dob.day);
  const today = new Date();
  if (candidate > today) {
    return 'Date of birth cannot be in the future.';
  }

  const age = calculateAgeFromDob(dob, today);
  if (age < MIN_ONBOARDING_AGE) {
    return `You must be at least ${MIN_ONBOARDING_AGE} years old to use Aarogya AI.`;
  }
  if (age > MAX_ONBOARDING_AGE) {
    return 'Please select a valid birth year.';
  }

  return undefined;
}

export function convertCmToFeetInches(cmValue: number): { feet: number; inches: number } {
  const totalInches = Math.round(cmValue / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return { feet, inches };
}

export function convertFeetInchesToCm(feet: number, inches: number): number {
  const totalInches = feet * 12 + inches;
  return Math.round(totalInches * 2.54 * 10) / 10;
}

export function convertKgToLb(kg: number): number {
  return Math.round(kg * 2.20462 * 10) / 10;
}

export function convertLbToKg(lb: number): number {
  return Math.round((lb / 2.20462) * 10) / 10;
}

export function validateHeightInputs(
  unit: HeightUnit,
  rawCm: string,
  rawFeet: string,
  rawInches: string
): { error?: string; normalizedCm?: number } {
  if (unit === 'cm') {
    const trimmed = rawCm.trim();
    if (!trimmed) {
      return {};
    }
    if (!STRICT_DECIMAL_REGEX.test(trimmed)) {
      return { error: 'Please enter a valid numeric height.' };
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return { error: 'Height must be greater than zero.' };
    }
    if (parsed < MIN_HEIGHT_CM || parsed > MAX_HEIGHT_CM) {
      return { error: `Enter a height between ${MIN_HEIGHT_CM} and ${MAX_HEIGHT_CM} cm.` };
    }
    return { normalizedCm: Math.round(parsed * 10) / 10 };
  }

  const feetTrimmed = rawFeet.trim();
  const inchesTrimmed = rawInches.trim();
  if (!feetTrimmed && !inchesTrimmed) {
    return {};
  }
  if (!feetTrimmed) {
    return { error: 'Please enter feet along with inches.' };
  }
  if (!STRICT_INTEGER_REGEX.test(feetTrimmed)) {
    return { error: 'Feet must be a whole number.' };
  }
  if (inchesTrimmed && !STRICT_DECIMAL_REGEX.test(inchesTrimmed)) {
    return { error: 'Please enter a valid numeric value for inches.' };
  }

  const feet = Number(feetTrimmed);
  const inches = inchesTrimmed ? Number(inchesTrimmed) : 0;

  if (feet <= 0) {
    return { error: 'Height must be greater than zero.' };
  }
  if (feet < MIN_HEIGHT_FEET || feet > MAX_HEIGHT_FEET) {
    return { error: `Enter feet between ${MIN_HEIGHT_FEET} and ${MAX_HEIGHT_FEET}.` };
  }
  if (!Number.isFinite(inches) || inches < 0 || inches >= 12) {
    return { error: 'Enter inches between 0 and 11.' };
  }

  const cm = convertFeetInchesToCm(feet, inches);
  if (cm < MIN_HEIGHT_CM || cm > MAX_HEIGHT_CM) {
    return { error: 'Enter a height between 3 ft 0 in and 8 ft 2 in.' };
  }
  return { normalizedCm: cm };
}

export function validateWeightInput(
  unit: WeightUnit,
  rawWeight: string
): { error?: string; normalizedKg?: number } {
  const trimmed = rawWeight.trim();
  if (!trimmed) {
    return {};
  }

  if (!STRICT_DECIMAL_REGEX.test(trimmed)) {
    return { error: 'Please enter a valid numeric weight.' };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return { error: 'Weight must be greater than zero.' };
  }

  if (unit === 'kg') {
    if (parsed < MIN_WEIGHT_KG || parsed > MAX_WEIGHT_KG) {
      return { error: `Enter a weight between ${MIN_WEIGHT_KG} and ${MAX_WEIGHT_KG} kg.` };
    }
    return { normalizedKg: Math.round(parsed * 10) / 10 };
  }

  if (parsed < MIN_WEIGHT_LB || parsed > MAX_WEIGHT_LB) {
    return { error: `Enter a weight between ${MIN_WEIGHT_LB} and ${MAX_WEIGHT_LB} lb.` };
  }
  return { normalizedKg: convertLbToKg(parsed) };
}

export function validatePersonalDetailsForm(values: PersonalDetailsFormValues): {
  errors: PersonalDetailsValidationErrors;
  payload?: PersonalDetailsPayload;
} {
  const errors: PersonalDetailsValidationErrors = {};

  const fullNameError = validateFullName(values.fullName);
  if (fullNameError) {
    errors.fullName = fullNameError;
  }

  const dobError = validateDateOfBirth(values.dateOfBirth);
  if (dobError) {
    errors.dateOfBirth = dobError;
  }

  const heightCheck = validateHeightInputs(
    values.heightUnit,
    values.heightCm,
    values.heightFeet,
    values.heightInches
  );
  if (heightCheck.error) {
    errors.height = heightCheck.error;
  }

  const weightCheck = validateWeightInput(values.weightUnit, values.weightValue);
  if (weightCheck.error) {
    errors.weight = weightCheck.error;
  }

  if (
    errors.fullName ||
    errors.dateOfBirth ||
    errors.height ||
    errors.weight ||
    !values.dateOfBirth
  ) {
    return { errors };
  }

  return {
    errors,
    payload: {
      fullName: values.fullName.trim(),
      dateOfBirthIso: formatDobIso(values.dateOfBirth),
      ageYears: calculateAgeFromDob(values.dateOfBirth),
      ...(heightCheck.normalizedCm !== undefined ? { heightCm: heightCheck.normalizedCm } : {}),
      ...(weightCheck.normalizedKg !== undefined ? { weightKg: weightCheck.normalizedKg } : {}),
    },
  };
}

export function validateYogaExperienceForm(values: YogaExperienceFormValues): {
  errors: YogaExperienceValidationErrors;
  payload?: YogaExperiencePayload;
} {
  const errors: YogaExperienceValidationErrors = {};

  if (!values.experienceLevel) {
    errors.experienceLevel = 'Please select your yoga experience level.';
  }
  if (!values.practiceFrequency) {
    errors.practiceFrequency = 'Please select how often you practice.';
  }
  if (!values.practiceDuration) {
    errors.practiceDuration = 'Please select how long you have been practicing.';
  }

  if (!values.experienceLevel || !values.practiceFrequency || !values.practiceDuration) {
    return { errors };
  }

  return {
    errors,
    payload: {
      experienceLevel: values.experienceLevel,
      practiceFrequency: values.practiceFrequency,
      practiceDuration: values.practiceDuration,
    },
  };
}

export function validateWellnessGoalsForm(values: WellnessGoalsFormValues): {
  errors: WellnessGoalsValidationErrors;
  payload?: WellnessGoalsPayload;
} {
  const errors: WellnessGoalsValidationErrors = {};

  if (values.selectedGoals.length === 0) {
    errors.selectedGoals = 'Please select at least one wellness goal to continue.';
    return { errors };
  }

  return {
    errors,
    payload: {
      goals: values.selectedGoals,
    },
  };
}

export function toggleEquipmentSelection(
  current: EquipmentOptionId[],
  toggled: EquipmentOptionId
): EquipmentOptionId[] {
  if (toggled === 'no_equipment') {
    return current.includes('no_equipment') ? [] : ['no_equipment'];
  }

  const withoutNone = current.filter((item) => item !== 'no_equipment');
  if (withoutNone.includes(toggled)) {
    return withoutNone.filter((item) => item !== toggled);
  }
  return [...withoutNone, toggled];
}

export function validateLifestylePreferencesForm(values: LifestylePreferencesFormValues): {
  errors: LifestylePreferencesValidationErrors;
  payload?: LifestylePreferencesPayload;
} {
  const errors: LifestylePreferencesValidationErrors = {};

  if (values.sessionDuration === null) {
    errors.sessionDuration = 'Please select your preferred session duration.';
  }
  if (!values.preferredTime) {
    errors.preferredTime = 'Please select when you prefer to practise.';
  }
  if (values.availableEquipment.length === 0) {
    errors.availableEquipment = 'Please select your available equipment or No equipment.';
  }
  if (!values.practiceIntensity) {
    errors.practiceIntensity = 'Please select your preferred practice intensity.';
  }

  if (
    values.sessionDuration === null ||
    !values.preferredTime ||
    values.availableEquipment.length === 0 ||
    !values.practiceIntensity
  ) {
    return { errors };
  }

  return {
    errors,
    payload: {
      sessionDuration: values.sessionDuration,
      preferredTime: values.preferredTime,
      availableEquipment: values.availableEquipment,
      practiceIntensity: values.practiceIntensity,
    },
  };
}

export function applyInjuryStatusChange(
  prev: HealthSafetyFormValues,
  nextStatus: InjuryStatus
): HealthSafetyFormValues {
  if (nextStatus !== 'yes') {
    return {
      ...prev,
      injuryStatus: nextStatus,
      affectedAreas: [],
      otherAffectedAreaNote: '',
    };
  }
  return {
    ...prev,
    injuryStatus: nextStatus,
  };
}

export function toggleAffectedAreaSelection(
  prev: HealthSafetyFormValues,
  areaId: AffectedAreaId
): HealthSafetyFormValues {
  const exists = prev.affectedAreas.includes(areaId);
  const nextAreas = exists
    ? prev.affectedAreas.filter((id) => id !== areaId)
    : [...prev.affectedAreas, areaId];

  return {
    ...prev,
    affectedAreas: nextAreas,
    otherAffectedAreaNote: nextAreas.includes('other') ? prev.otherAffectedAreaNote : '',
  };
}

export function toggleMovementRestrictionSelection(
  prev: HealthSafetyFormValues,
  restrictionId: MovementRestrictionId
): HealthSafetyFormValues {
  if (restrictionId === 'no_specific_restrictions') {
    const alreadySelected = prev.movementRestrictions.includes('no_specific_restrictions');
    return {
      ...prev,
      movementRestrictions: alreadySelected ? [] : ['no_specific_restrictions'],
      otherRestrictionNote: '',
    };
  }

  const withoutNone = prev.movementRestrictions.filter(
    (id) => id !== 'no_specific_restrictions'
  );
  const exists = withoutNone.includes(restrictionId);
  const nextRestrictions = exists
    ? withoutNone.filter((id) => id !== restrictionId)
    : [...withoutNone, restrictionId];

  return {
    ...prev,
    movementRestrictions: nextRestrictions,
    otherRestrictionNote: nextRestrictions.includes('other') ? prev.otherRestrictionNote : '',
  };
}

export function buildHealthSafetyPayload(values: HealthSafetyFormValues): HealthSafetyPayload {
  const isYes = values.injuryStatus === 'yes';
  const affectedAreas = isYes ? values.affectedAreas : [];
  const otherAreaTrimmed =
    isYes && affectedAreas.includes('other') ? values.otherAffectedAreaNote.trim() : '';
  const otherRestrictionTrimmed = values.movementRestrictions.includes('other')
    ? values.otherRestrictionNote.trim()
    : '';
  const additionalTrimmed = values.additionalNotes.trim();

  return {
    injuryStatus: values.injuryStatus,
    affectedAreas,
    ...(otherAreaTrimmed ? { otherAffectedAreaNote: otherAreaTrimmed } : {}),
    movementRestrictions: values.movementRestrictions,
    ...(otherRestrictionTrimmed ? { otherRestrictionNote: otherRestrictionTrimmed } : {}),
    ...(additionalTrimmed ? { additionalNotes: additionalTrimmed } : {}),
  };
}
