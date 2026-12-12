import type {
  HealthSafetyPayload,
  LifestylePreferencesPayload,
  OnboardingStepResult,
  PersonalDetailsPayload,
  WellnessGoalsPayload,
  YogaExperiencePayload,
} from '@/types/onboarding';

/**
 * Onboarding API boundary for Aarogya AI.
 *
 * Backend user profile persistence (FastAPI) and the Home Dashboard are not yet connected.
 * These functions intentionally avoid storing fake profiles, issuing mock sessions,
 * or claiming onboarding data has been saved permanently.
 */
export async function submitPersonalDetailsStep(
  payload: PersonalDetailsPayload
): Promise<OnboardingStepResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const optionalSummary: string[] = [];
  if (payload.heightCm !== undefined) {
    optionalSummary.push(`${payload.heightCm} cm`);
  }
  if (payload.weightKg !== undefined) {
    optionalSummary.push(`${payload.weightKg} kg`);
  }
  const metricsText = optionalSummary.length > 0 ? ` (${optionalSummary.join(', ')})` : '';

  return {
    status: 'unintegrated',
    message: `Personal details validated for ${payload.fullName} (Age ${payload.ageYears}${metricsText}).`,
  };
}

export async function submitYogaExperienceStep(
  _payload: YogaExperiencePayload
): Promise<OnboardingStepResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    status: 'unintegrated',
    message: 'Your yoga experience selections passed validation.',
  };
}

export async function submitWellnessGoalsStep(
  payload: WellnessGoalsPayload
): Promise<OnboardingStepResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const count = payload.goals.length;
  const label = count === 1 ? '1 wellness goal' : `${count} wellness goals`;

  return {
    status: 'unintegrated',
    message: `Selected ${label} passed validation.`,
  };
}

export async function submitLifestylePreferencesStep(
  _payload: LifestylePreferencesPayload
): Promise<OnboardingStepResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    status: 'unintegrated',
    message: 'Your lifestyle and practice preferences passed validation.',
  };
}

export async function submitOnboardingCompletion(
  _healthSafety: HealthSafetyPayload
): Promise<OnboardingStepResult> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    status: 'unintegrated',
    message:
      'All five onboarding steps are ready for this session. Permanent profile saving and the Home Dashboard will become available once backend persistence and dashboard integration are connected.',
  };
}
