import { Colors } from '@/theme/tokens';
import type {
  YogaExperienceLevel,
  YogaPoseCatalogItem,
  YogaPoseCategory,
  YogaRoutineDefinition,
} from '@/types/yoga';

export function formatYogaDifficultyLabel(level: YogaExperienceLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export function getYogaDifficultySurface(level: YogaExperienceLevel): string {
  switch (level) {
    case 'beginner':
      return Colors.sageSoft;
    case 'intermediate':
      return Colors.warmSand;
    case 'advanced':
      return Colors.goldSoft;
  }
}

export interface YogaPoseFilterParams {
  query?: string;
  category?: YogaPoseCategory | null;
  level?: YogaExperienceLevel | null;
}

export function filterYogaPoses(
  poses: readonly YogaPoseCatalogItem[],
  { query = '', category = null, level = null }: YogaPoseFilterParams
): YogaPoseCatalogItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return poses.filter((pose) => {
    if (category && pose.category !== category) {
      return false;
    }
    if (level && pose.level !== level) {
      return false;
    }
    if (normalizedQuery) {
      const englishMatch = pose.englishName.toLowerCase().includes(normalizedQuery);
      const sanskritMatch = pose.sanskritName.toLowerCase().includes(normalizedQuery);
      if (!englishMatch && !sanskritMatch) {
        return false;
      }
    }
    return true;
  });
}

export function findYogaPoseById(
  poses: readonly YogaPoseCatalogItem[],
  id?: string | null
): YogaPoseCatalogItem | null {
  if (!id) return null;
  const normalized = id.trim().toLowerCase();
  return poses.find((pose) => pose.id === normalized) ?? null;
}

export function getRelatedYogaPoses(
  poses: readonly YogaPoseCatalogItem[],
  currentPose: YogaPoseCatalogItem
): YogaPoseCatalogItem[] {
  const byId = new Map(poses.map((pose) => [pose.id, pose]));
  return currentPose.relatedIds
    .map((id) => byId.get(id))
    .filter((item): item is YogaPoseCatalogItem => Boolean(item && item.id !== currentPose.id));
}

export function resolveGuidedRoutine(
  routines: readonly YogaRoutineDefinition[],
  poses: readonly YogaPoseCatalogItem[],
  routineId?: string | null,
  poseId?: string | null
): { routine: YogaRoutineDefinition; sequencePoses: YogaPoseCatalogItem[] } {
  const normalizedRoutineId = routineId?.trim().toLowerCase();
  const normalizedPoseId = poseId?.trim().toLowerCase();

  let selected =
    (normalizedRoutineId
      ? routines.find((item) => item.id === normalizedRoutineId)
      : undefined) ??
    (normalizedPoseId
      ? routines.find((item) => item.poseIds.includes(normalizedPoseId))
      : undefined) ??
    routines[0];

  const byId = new Map(poses.map((pose) => [pose.id, pose]));
  const sequencePoses = selected.poseIds
    .map((id) => byId.get(id))
    .filter((item): item is YogaPoseCatalogItem => Boolean(item));

  return {
    routine: selected,
    sequencePoses,
  };
}

const BREATH_CUE_PATTERN = /\b(inhale|exhale|inhalation|exhalations|breath|breathe|breathing|nasal)\b/i;

export function extractBreathingCues(pose: YogaPoseCatalogItem): string[] {
  const combined = [...pose.steps, ...pose.alignmentCues];
  const matched = combined.filter((line) => BREATH_CUE_PATTERN.test(line));
  return Array.from(new Set(matched));
}

export function formatElapsedDuration(elapsedMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
