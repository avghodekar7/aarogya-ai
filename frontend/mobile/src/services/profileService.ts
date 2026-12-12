import type {
  HealthSafetyPayload,
  LifestylePreferencesPayload,
  PersonalDetailsPayload,
  WellnessGoalsPayload,
  YogaExperiencePayload,
} from '@/types/onboarding';
import type { ProfileAccountIdentity, ProfileServiceResult } from '@/types/profile';

/**
 * Profile API boundary for Aarogya AI.
 *
 * Backend authentication and profile persistence (FastAPI) are not yet connected.
 * These functions intentionally avoid fabricating user accounts, returning mock profile
 * snapshots, simulating token persistence, or claiming changes are saved permanently.
 *
 * Future backend integration points:
 * - GET    /api/v1/profile                       -> fetchProfileSnapshot()
 * - PUT    /api/v1/profile/personal-details      -> savePersonalDetails()
 * - PUT    /api/v1/profile/yoga-experience       -> saveYogaExperience()
 * - PUT    /api/v1/profile/wellness-goals        -> saveWellnessGoals()
 * - PUT    /api/v1/profile/lifestyle-preferences -> saveLifestylePreferences()
 * - PUT    /api/v1/profile/health-safety         -> saveHealthSafety()
 * - POST   /api/v1/auth/logout                   -> requestAccountLogout()
 */

export const UNAVAILABLE_ACCOUNT_IDENTITY: ProfileAccountIdentity = {
  userId: null,
  email: null,
  emailVerified: false,
  authProvider: null,
  memberSinceIso: null,
};

export async function savePersonalDetailsSection(
  payload: PersonalDetailsPayload
): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  return {
    status: 'unintegrated',
    message: `Updated ${payload.fullName} for this session only. Permanent saving will be enabled once backend profile persistence is connected.`,
  };
}

export async function saveYogaExperienceSection(
  _payload: YogaExperiencePayload
): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  return {
    status: 'unintegrated',
    message:
      'Yoga experience updated for this session only. Permanent saving requires backend profile integration.',
  };
}

export async function saveWellnessGoalsSection(
  payload: WellnessGoalsPayload
): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  const count = payload.goals.length;
  const label = count === 1 ? '1 wellness goal' : `${count} wellness goals`;

  return {
    status: 'unintegrated',
    message: `Updated ${label} for this session only. Permanent saving requires backend profile integration.`,
  };
}

export async function saveLifestylePreferencesSection(
  _payload: LifestylePreferencesPayload
): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  return {
    status: 'unintegrated',
    message:
      'Practice preferences updated for this session only. Permanent saving requires backend profile integration.',
  };
}

export async function saveHealthSafetySection(
  _payload: HealthSafetyPayload
): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 180));

  return {
    status: 'unintegrated',
    message:
      'Health and safety notes updated for this session only. Permanent saving requires backend profile integration.',
  };
}

export async function requestAccountLogout(): Promise<ProfileServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    status: 'unintegrated',
    message:
      'Session sign-out will be activated once backend authentication is connected. You can still preview the Login screen if needed.',
  };
}
