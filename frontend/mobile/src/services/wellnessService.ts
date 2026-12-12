import type {
  ActivityLogEntry,
  FoodPhotoAnalysisResult,
  FoodPhotoAsset,
  HydrationLogEntry,
  NutritionMealNote,
  SleepLogEntry,
  WellnessServiceResult,
} from '@/types/wellness';

/**
 * Wellness API boundary for Aarogya AI.
 *
 * Backend wellness tracking and Aakanksha's nutrition/diet services are not yet connected.
 * These functions intentionally avoid fabricating hydration totals, sleep scores,
 * step counts, calorie targets, or meditation streaks.
 *
 * Future backend integration points:
 * - GET  /api/v1/wellness/summary       -> fetchBackendWellnessSummary()
 * - POST /api/v1/wellness/hydration     -> submitHydrationLog()
 * - PUT  /api/v1/wellness/hydration/target -> saveHydrationTarget()
 * - POST /api/v1/wellness/sleep         -> submitSleepLog()
 * - POST /api/v1/wellness/activity      -> submitActivityLog()
 * - POST /api/v1/wellness/nutrition/log -> submitMealNote() (Aakanksha's diet integration)
 * - GET  /api/v1/wellness/nutrition/plan -> fetchPersonalisedNutritionPlan()
 * - POST /api/v1/wellness/mindfulness   -> submitMindfulnessSession()
 */

export async function submitHydrationLog(
  entry: Pick<HydrationLogEntry, 'amountMl'>
): Promise<WellnessServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return {
    status: 'unintegrated',
    message: `Added ${entry.amountMl} ml to this session only. Permanent hydration history requires backend integration.`,
  };
}

export async function submitSleepLog(
  entry: Pick<SleepLogEntry, 'durationHours' | 'durationMinutes'>
): Promise<WellnessServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return {
    status: 'unintegrated',
    message: `Recorded ${entry.durationHours}h ${entry.durationMinutes}m manually for this session only. Backend sleep storage is not connected yet.`,
  };
}

export async function submitActivityLog(
  entry: Pick<ActivityLogEntry, 'durationMinutes'>
): Promise<WellnessServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return {
    status: 'unintegrated',
    message: `Recorded ${entry.durationMinutes} min activity for this session only. Permanent activity history requires backend integration.`,
  };
}

export async function submitNutritionMealNote(
  _entry: Pick<NutritionMealNote, 'mealSlot' | 'note'>
): Promise<WellnessServiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return {
    status: 'unintegrated',
    message:
      "Meal note added to this session only. Nutritional analysis and personalised guidance await Aakanksha's backend nutrition integration.",
  };
}

/**
 * Future integration point: POST /api/v1/wellness/nutrition/analyze-photo
 * Accepts multipart/form-data image upload and returns identified food items,
 * portion sizes, estimated calories, and macronutrients.
 */
export async function analyzeFoodPhoto(
  _photo: Pick<FoodPhotoAsset, 'uri' | 'fileName' | 'mimeType'>
): Promise<FoodPhotoAnalysisResult> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    status: 'unintegrated',
    message:
      'Food photo analysis will become available once the backend image-analysis and nutrition service is integrated.',
    identifiedItems: [],
    totalEstimatedCalories: null,
  };
}
