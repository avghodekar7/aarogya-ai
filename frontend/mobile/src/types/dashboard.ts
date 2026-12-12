export type PrimaryNavKey = 'home' | 'yoga' | 'wellness' | 'progress' | 'profile';

export type UtilityNavKey = 'settings' | 'help' | 'logout';

export type DashboardNavKey = PrimaryNavKey | UtilityNavKey;

export type QuickActionKey =
  | 'start_yoga'
  | 'pose_correction'
  | 'log_hydration'
  | 'explore_wellness';

export type WellnessMetricKey = 'activity' | 'hydration' | 'sleep' | 'mindfulness';

export type ExploreCategoryKey = 'yoga_movement' | 'healthy_nourishment' | 'mindful_living';

export type DashboardFeedbackSourceKey =
  | DashboardNavKey
  | 'notifications'
  | 'avatar'
  | 'hero_explore'
  | QuickActionKey
  | WellnessMetricKey
  | ExploreCategoryKey
  | (string & {});

export interface DashboardNavItem {
  key: DashboardNavKey;
  label: string;
  group: 'primary' | 'utility';
  implemented: boolean;
  route?: '/home' | '/yoga' | '/wellness' | '/progress' | '/profile' | '/settings' | '/help-support';
  pendingMessage: string;
}

export interface DashboardFeedbackNotice {
  key: DashboardFeedbackSourceKey;
  variant: 'info' | 'error';
  message: string;
  showLoginAction?: boolean;
}

/**
 * Backend-ready progress contract populated once FastAPI analytics are integrated.
 */
export interface DashboardProgressSummary {
  completedSessionsCount: number;
  practiceMinutesThisWeek: number;
  streakDays: number;
}

/**
 * Backend-ready daily wellness snapshot populated from real logged user records.
 */
export interface DailyWellnessRecord {
  activityMinutes: number | null;
  hydrationMl: number | null;
  sleepHours: number | null;
  mindfulnessMinutes: number | null;
}
