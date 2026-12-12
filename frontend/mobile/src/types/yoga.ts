import type { ImageSourcePropType } from 'react-native';

export type YogaStyleKey = 'hatha' | 'vinyasa' | 'restorative' | 'pranayama';

export type YogaExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type YogaPoseCategory =
  | 'standing'
  | 'sitting'
  | 'balancing'
  | 'forward_bends'
  | 'backbends'
  | 'twists'
  | 'inversions'
  | 'restorative';

export interface YogaCategoryOption {
  key: YogaPoseCategory;
  label: string;
}

export interface YogaStyleItem {
  key: YogaStyleKey;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: ImageSourcePropType;
  accessibilityLabel: string;
}

export interface YogaExperienceItem {
  level: YogaExperienceLevel;
  label: string;
  headline: string;
  description: string;
  guidance: string;
  accentSurface: 'sageSoft' | 'warmSand' | 'goldSoft';
}

/**
 * Backend-ready pose library contract prepared for integration with the FastAPI
 * Yoga Catalog and ML Posture Analysis services.
 */
export interface YogaPoseCatalogItem {
  id: string;
  sanskritName: string;
  englishName: string;
  category: YogaPoseCategory;
  categoryLabel: string;
  styleKey: YogaStyleKey;
  styleLabel: string;
  level: YogaExperienceLevel;
  focusArea: string;
  overview: string;
  steps: readonly string[];
  alignmentCues: readonly string[];
  benefits: readonly string[];
  precautions: readonly string[];
  relatedIds: readonly string[];
  image: ImageSourcePropType | null;
  imageStatus?: 'verified' | 'needs_replacement';
  imagePosition?: 'top' | 'center' | 'bottom';
  accessibilityLabel: string;
  featured?: boolean;
}

export type CameraSessionState =
  | 'checking'
  | 'needs_permission'
  | 'permission_denied'
  | 'unavailable'
  | 'ready'
  | 'paused'
  | 'error';

export type PoseAssessmentStatus = 'ml_not_integrated' | 'detecting' | 'classified' | 'error';

/**
 * Frontend contract prepared for future MediaPipe / Random Forest pose assessment.
 * Nullable fields remain null until ML inference is connected.
 */
export interface PoseAssessmentState {
  status: PoseAssessmentStatus;
  detectedPoseName: string | null;
  alignmentStatus: string | null;
  landmarksReady: boolean;
  correctiveFeedback: readonly string[];
  confidenceScore: number | null;
}

export interface YogaRoutineDefinition {
  id: string;
  title: string;
  subtitle: string;
  level: YogaExperienceLevel;
  styleLabel: string;
  intendedDurationMinutes?: number;
  poseIds: readonly string[];
}

export type GuidedPracticePhase = 'in_progress' | 'paused' | 'completed' | 'ended_early';

export interface GuidedPracticeSessionState {
  routineId: string;
  currentIndex: number;
  completedPoseIndices: readonly number[];
  phase: GuidedPracticePhase;
  elapsedMs: number;
}

export type YogaReflectionOptionKey = 'calm' | 'energised' | 'relaxed' | 'tired' | 'other';

export interface YogaPostPracticeReflection {
  mood: YogaReflectionOptionKey | null;
  customNote?: string;
  skipped: boolean;
}

export type YogaSessionOutcomeStatus = 'completed' | 'ended_early';

/**
 * In-memory session completion contract prepared for future backend persistence
 * (Yoga Session & Wellness History services). Not yet written to persistent storage.
 */
export interface YogaSessionCompletionRecord {
  sessionId: string;
  status: YogaSessionOutcomeStatus;
  routineId: string;
  routineTitle: string;
  styleLabel: string;
  difficulty: YogaExperienceLevel;
  completedPoseCount: number;
  totalPoseCount: number;
  elapsedMs: number;
  finishedAtIso: string;
  intendedDurationMinutes?: number;
  reflection?: YogaPostPracticeReflection;
}
