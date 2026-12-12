import type { YogaSessionCompletionRecord } from '@/types/yoga';
import type { BackendWellnessSummary } from '@/types/wellness';

export type ProgressFilterTab = 'overview' | 'yoga' | 'wellness' | 'goals';

export type ProgressTimeframe = '7d' | '30d' | '90d';

export interface ProgressTimePoint {
  label: string;
  value: number;
  detail?: string;
}

export interface ProgressSeries {
  id: string;
  label: string;
  color: string;
  points: readonly ProgressTimePoint[];
}

export interface ProgressBarDatum {
  label: string;
  value: number;
  secondaryValue?: number;
  detail?: string;
}

export interface ProgressGoalTargetSnapshot {
  targetValue: number | null;
  recordedValue: number | null;
  unit: string;
}

export interface ProgressAchievementRecord {
  id: string;
  title: string;
  description: string;
  unlockedAtIso: string;
}

/**
 * Backend-ready Progress aggregate contract.
 * All persisted counts, histories, chart series, and achievements remain empty/null
 * until FastAPI analytics and history endpoints are integrated.
 */
export interface BackendProgressOverview {
  completedYogaSessionsCount: number | null;
  totalYogaPracticeMinutes: number | null;
  currentStreakDays: number | null;
  yogaSessionsHistory: readonly YogaSessionCompletionRecord[];
  yogaPracticeBars: readonly ProgressBarDatum[];
  hydrationTrendPoints: readonly ProgressTimePoint[];
  sleepTrendPoints: readonly ProgressTimePoint[];
  activityTrendBars: readonly ProgressBarDatum[];
  overallWellnessSeries: readonly ProgressSeries[];
  personalGoalProgress: ProgressGoalTargetSnapshot;
  wellnessSummary: BackendWellnessSummary;
  achievedGoalIds: readonly string[];
  achievements: readonly ProgressAchievementRecord[];
}
