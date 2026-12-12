export type WellnessPillarKey =
  | 'all'
  | 'hydration'
  | 'sleep'
  | 'activity'
  | 'nutrition'
  | 'mindfulness';

export type HydrationUnit = 'ml' | 'glasses';

export interface HydrationLogEntry {
  id: string;
  amountMl: number;
  displayAmount: number;
  unit: HydrationUnit;
  recordedAtLabel: string;
  source: 'manual_session';
}

export type SleepQualityRating = 'restorative' | 'good' | 'light' | 'restless';

export interface SleepLogEntry {
  id: string;
  durationHours: number;
  durationMinutes: number;
  bedtime?: string;
  wakeTime?: string;
  quality?: SleepQualityRating;
  note?: string;
  recordedDateLabel: string;
  trackingSource: 'manual_entry';
}

export type ActivityCategory =
  | 'walking'
  | 'yoga_flow'
  | 'strength'
  | 'cycling'
  | 'stretching'
  | 'other';

export interface ActivityLogEntry {
  id: string;
  activityType: ActivityCategory;
  customLabel?: string;
  durationMinutes: number;
  sessionDateLabel: string;
  source: 'manual_session';
}

export type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface NutritionMealNote {
  id: string;
  mealSlot: MealSlot;
  note: string;
  recordedAtLabel: string;
  source: 'manual_session';
}

export interface FoodPhotoAsset {
  uri: string;
  fileName?: string | null;
  width?: number;
  height?: number;
  mimeType?: string | null;
}

export interface FoodNutritionItem {
  name: string;
  estimatedPortion: string;
  caloriesKcal: number;
  proteinGrams?: number;
  carbsGrams?: number;
  fatGrams?: number;
}

export interface FoodPhotoAnalysisResult {
  status: 'unintegrated' | 'ready' | 'error';
  message: string;
  identifiedItems: readonly FoodNutritionItem[];
  totalEstimatedCalories: number | null;
}

export type BreathingPatternId = 'sama_vritti' | 'calm_4_7_8';

export interface WellnessServiceResult {
  status: 'unintegrated' | 'error';
  message: string;
}

/**
 * Backend-ready aggregate contract for the Wellness module.
 * All persisted metrics remain null/empty until FastAPI and Aakanksha's nutrition
 * services are integrated.
 */
export interface BackendWellnessSummary {
  hydrationTargetMl: number | null;
  todayHydrationMl: number | null;
  lastSleepDurationMinutes: number | null;
  todayActivityMinutes: number | null;
  nutritionTargetsConfigured: boolean;
  mindfulnessMinutesThisWeek: number | null;
}
