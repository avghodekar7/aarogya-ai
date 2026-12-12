import type {
  HealthSafetyFormValues,
  HealthSafetyPayload,
  LifestylePreferencesFormValues,
  LifestylePreferencesPayload,
  PersonalDetailsFormValues,
  PersonalDetailsPayload,
  WellnessGoalsFormValues,
  WellnessGoalsPayload,
  YogaExperienceFormValues,
  YogaExperiencePayload,
} from '@/types/onboarding';

/**
 * Account identity fields populated exclusively from backend authentication.
 * All fields remain null/false until FastAPI auth integration is connected.
 */
export interface ProfileAccountIdentity {
  userId: string | null;
  email: string | null;
  emailVerified: boolean;
  authProvider: 'email' | null;
  memberSinceIso: string | null;
}

export type ProfileSectionKey =
  | 'personal_details'
  | 'yoga_experience'
  | 'wellness_goals'
  | 'lifestyle_preferences'
  | 'health_safety';

export type AccountSettingsKey =
  | 'personal_information'
  | 'privacy'
  | 'notifications'
  | 'help_support'
  | 'about'
  | 'logout';

export interface ProfileServiceResult {
  status: 'unintegrated' | 'error';
  message: string;
}

/**
 * Strongly-typed aggregate contract ready for future FastAPI GET / PUT profile endpoints.
 * Keeps UI components decoupled from backend transport details.
 */
export interface UserProfileSnapshot {
  account: ProfileAccountIdentity;
  personalDetails: PersonalDetailsFormValues;
  yogaExperience: YogaExperienceFormValues;
  wellnessGoals: WellnessGoalsFormValues;
  lifestylePreferences: LifestylePreferencesFormValues;
  healthSafety: HealthSafetyFormValues;
  persistenceState: 'backend_unconnected' | 'local_session_only';
}

export interface ProfileUpdatePayloads {
  personalDetails?: PersonalDetailsPayload;
  yogaExperience?: YogaExperiencePayload;
  wellnessGoals?: WellnessGoalsPayload;
  lifestylePreferences?: LifestylePreferencesPayload;
  healthSafety?: HealthSafetyPayload;
}
