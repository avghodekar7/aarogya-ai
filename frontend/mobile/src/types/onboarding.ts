export type HeightUnit = 'cm' | 'ft_in';
export type WeightUnit = 'kg' | 'lb';

export interface DateOfBirthValue {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export interface PersonalDetailsFormValues {
  fullName: string;
  dateOfBirth: DateOfBirthValue | null;
  heightUnit: HeightUnit;
  heightCm: string;
  heightFeet: string;
  heightInches: string;
  weightUnit: WeightUnit;
  weightValue: string;
}

export interface PersonalDetailsValidationErrors {
  fullName?: string;
  dateOfBirth?: string;
  height?: string;
  weight?: string;
}

export interface PersonalDetailsPayload {
  fullName: string;
  dateOfBirthIso: string;
  ageYears: number;
  heightCm?: number;
  weightKg?: number;
}

export type YogaExperienceLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'not_sure_yet';

export type PracticeFrequency =
  | 'never'
  | 'occasionally'
  | 'one_to_two_weekly'
  | 'three_to_five_weekly'
  | 'daily';

export type PracticeDuration =
  | 'just_starting'
  | 'less_than_6_months'
  | 'six_to_twelve_months'
  | 'one_to_two_years'
  | 'more_than_2_years';

export interface YogaExperienceFormValues {
  experienceLevel: YogaExperienceLevel | null;
  practiceFrequency: PracticeFrequency | null;
  practiceDuration: PracticeDuration | null;
}

export interface YogaExperienceValidationErrors {
  experienceLevel?: string;
  practiceFrequency?: string;
  practiceDuration?: string;
}

export interface YogaExperiencePayload {
  experienceLevel: YogaExperienceLevel;
  practiceFrequency: PracticeFrequency;
  practiceDuration: PracticeDuration;
}

export type WellnessGoalId =
  | 'flexibility'
  | 'strength'
  | 'better_posture'
  | 'stress_relief'
  | 'weight_management'
  | 'better_balance'
  | 'overall_fitness'
  | 'mindfulness';

export interface WellnessGoalsFormValues {
  selectedGoals: WellnessGoalId[];
}

export interface WellnessGoalsValidationErrors {
  selectedGoals?: string;
}

export interface WellnessGoalsPayload {
  goals: WellnessGoalId[];
}

export type SessionDurationMinutes = 10 | 15 | 30 | 45 | 60;

export type PreferredPracticeTime = 'morning' | 'afternoon' | 'evening' | 'flexible';

export type EquipmentOptionId =
  | 'yoga_mat'
  | 'yoga_blocks'
  | 'yoga_strap'
  | 'exercise_bands'
  | 'dumbbells'
  | 'no_equipment';

export type PracticeIntensity = 'gentle' | 'moderate' | 'challenging';

export interface LifestylePreferencesFormValues {
  sessionDuration: SessionDurationMinutes | null;
  preferredTime: PreferredPracticeTime | null;
  availableEquipment: EquipmentOptionId[];
  practiceIntensity: PracticeIntensity | null;
}

export interface LifestylePreferencesValidationErrors {
  sessionDuration?: string;
  preferredTime?: string;
  availableEquipment?: string;
  practiceIntensity?: string;
}

export interface LifestylePreferencesPayload {
  sessionDuration: SessionDurationMinutes;
  preferredTime: PreferredPracticeTime;
  availableEquipment: EquipmentOptionId[];
  practiceIntensity: PracticeIntensity;
}

export type InjuryStatus = 'no' | 'yes' | 'not_sure' | 'prefer_not_to_say';

export type AffectedAreaId =
  | 'neck'
  | 'shoulders'
  | 'back'
  | 'lower_back'
  | 'wrists'
  | 'hips'
  | 'knees'
  | 'ankles'
  | 'other';

export type MovementRestrictionId =
  | 'no_specific_restrictions'
  | 'certain_yoga_poses'
  | 'high_impact_movements'
  | 'deep_stretches'
  | 'weight_bearing_movements'
  | 'other';

export interface HealthSafetyFormValues {
  injuryStatus: InjuryStatus | null;
  affectedAreas: AffectedAreaId[];
  otherAffectedAreaNote: string;
  movementRestrictions: MovementRestrictionId[];
  otherRestrictionNote: string;
  additionalNotes: string;
}

export interface HealthSafetyPayload {
  injuryStatus: InjuryStatus | null;
  affectedAreas: AffectedAreaId[];
  otherAffectedAreaNote?: string;
  movementRestrictions: MovementRestrictionId[];
  otherRestrictionNote?: string;
  additionalNotes?: string;
}

export interface OnboardingStepResult {
  status: 'unintegrated' | 'error';
  message: string;
}
