import type {
  AffectedAreaId,
  EquipmentOptionId,
  InjuryStatus,
  MovementRestrictionId,
  PracticeDuration,
  PracticeFrequency,
  PracticeIntensity,
  PreferredPracticeTime,
  SessionDurationMinutes,
  WellnessGoalId,
  YogaExperienceLevel,
} from '@/types/onboarding';

export interface ProfileOptionMeta {
  label: string;
  description?: string;
}

export const EXPERIENCE_LEVEL_META: Record<YogaExperienceLevel, ProfileOptionMeta> = {
  beginner: { label: 'Beginner', description: 'Learning foundational poses' },
  intermediate: { label: 'Intermediate', description: 'Comfortable with core flows' },
  advanced: { label: 'Advanced', description: 'Confident in complex postures' },
  not_sure_yet: { label: 'Not sure yet', description: 'Help me find my pace' },
};

export const PRACTICE_FREQUENCY_META: Record<PracticeFrequency, ProfileOptionMeta> = {
  never: { label: 'Never', description: 'Brand new to regular practice' },
  occasionally: { label: 'Occasionally', description: 'A few times a month' },
  one_to_two_weekly: { label: '1–2 times a week', description: 'Gentle weekly rhythm' },
  three_to_five_weekly: { label: '3–5 times a week', description: 'Consistent weekly routine' },
  daily: { label: 'Daily', description: 'Every day on the mat' },
};

export const PRACTICE_DURATION_META: Record<PracticeDuration, ProfileOptionMeta> = {
  just_starting: { label: 'Just starting' },
  less_than_6_months: { label: 'Less than 6 months' },
  six_to_twelve_months: { label: '6–12 months' },
  one_to_two_years: { label: '1–2 years' },
  more_than_2_years: { label: 'More than 2 years' },
};

export const WELLNESS_GOAL_META: Record<WellnessGoalId, ProfileOptionMeta> = {
  flexibility: { label: 'Flexibility', description: 'Improve flexibility and mobility.' },
  strength: { label: 'Strength', description: 'Build strength and endurance.' },
  better_posture: { label: 'Better Posture', description: 'Improve posture and body alignment.' },
  stress_relief: { label: 'Stress Relief', description: 'Relax, unwind and find balance.' },
  weight_management: { label: 'Weight Management', description: 'Work towards healthy weight goals.' },
  better_balance: { label: 'Better Balance', description: 'Improve stability and coordination.' },
  overall_fitness: { label: 'Overall Fitness', description: 'Build a healthier, more active lifestyle.' },
  mindfulness: { label: 'Mindfulness', description: 'Improve focus and mental well-being.' },
};

export const SESSION_DURATION_OPTIONS: readonly SessionDurationMinutes[] = [10, 15, 30, 45, 60];

export const PREFERRED_TIME_META: Record<PreferredPracticeTime, ProfileOptionMeta> = {
  morning: { label: 'Morning', description: 'Energise your day' },
  afternoon: { label: 'Afternoon', description: 'Midday reset' },
  evening: { label: 'Evening', description: 'Unwind & release' },
  flexible: { label: 'Flexible', description: 'Anytime that fits' },
};

export const EQUIPMENT_OPTION_META: Record<EquipmentOptionId, ProfileOptionMeta> = {
  yoga_mat: { label: 'Yoga mat' },
  yoga_blocks: { label: 'Yoga blocks' },
  yoga_strap: { label: 'Yoga strap' },
  exercise_bands: { label: 'Exercise bands' },
  dumbbells: { label: 'Dumbbells' },
  no_equipment: { label: 'No equipment' },
};

export const PRACTICE_INTENSITY_META: Record<PracticeIntensity, ProfileOptionMeta> = {
  gentle: { label: 'Gentle', description: 'Relaxed and restorative sessions.' },
  moderate: {
    label: 'Moderate',
    description: 'A balanced combination of movement and relaxation.',
  },
  challenging: { label: 'Challenging', description: 'More physically demanding sessions.' },
};

export const INJURY_STATUS_META: Record<InjuryStatus, ProfileOptionMeta> = {
  no: { label: 'No' },
  yes: { label: 'Yes' },
  not_sure: { label: 'Not sure' },
  prefer_not_to_say: { label: 'Prefer not to say' },
};

export const AFFECTED_AREA_META: Record<AffectedAreaId, ProfileOptionMeta> = {
  neck: { label: 'Neck' },
  shoulders: { label: 'Shoulders' },
  back: { label: 'Back' },
  lower_back: { label: 'Lower back' },
  wrists: { label: 'Wrists' },
  hips: { label: 'Hips' },
  knees: { label: 'Knees' },
  ankles: { label: 'Ankles' },
  other: { label: 'Other' },
};

export const MOVEMENT_RESTRICTION_META: Record<MovementRestrictionId, ProfileOptionMeta> = {
  no_specific_restrictions: { label: 'No specific restrictions' },
  certain_yoga_poses: { label: 'Certain yoga poses' },
  high_impact_movements: { label: 'High-impact movements' },
  deep_stretches: { label: 'Deep stretches' },
  weight_bearing_movements: { label: 'Weight-bearing movements' },
  other: { label: 'Other' },
};
