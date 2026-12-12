import { Colors } from '@/theme/tokens';
import type { BackendProgressOverview } from '@/types/progress';

/**
 * Progress API boundary for Aarogya AI.
 *
 * Backend analytics, yoga session history, wellness history, and achievement
 * tracking (FastAPI) are not yet connected. This module intentionally avoids
 * generating fake streaks, sample sessions, or fabricated chart data.
 *
 * Future backend integration points:
 * - GET /api/v1/progress/overview?range=7d|30d|90d -> fetchBackendProgressOverview()
 * - GET /api/v1/progress/yoga-history                -> fetchYogaSessionHistory()
 * - GET /api/v1/progress/wellness-history            -> fetchWellnessProgressHistory()
 * - GET /api/v1/progress/goals-achievements          -> fetchGoalsAndAchievements()
 */

export const UNAVAILABLE_BACKEND_PROGRESS: BackendProgressOverview = {
  completedYogaSessionsCount: null,
  totalYogaPracticeMinutes: null,
  currentStreakDays: null,
  yogaSessionsHistory: [],
  yogaPracticeBars: [],
  hydrationTrendPoints: [],
  sleepTrendPoints: [],
  activityTrendBars: [],
  overallWellnessSeries: [
    { id: 'yoga', label: 'Yoga', color: Colors.forestGreen, points: [] },
    { id: 'hydration', label: 'Hydration', color: Colors.aquaAccessible, points: [] },
    { id: 'sleep', label: 'Sleep', color: Colors.lavenderAccessible, points: [] },
    { id: 'activity', label: 'Activity', color: Colors.terracottaAccessible, points: [] },
  ],
  personalGoalProgress: {
    targetValue: null,
    recordedValue: null,
    unit: 'sessions',
  },
  wellnessSummary: {
    hydrationTargetMl: null,
    todayHydrationMl: null,
    lastSleepDurationMinutes: null,
    todayActivityMinutes: null,
    nutritionTargetsConfigured: false,
    mindfulnessMinutesThisWeek: null,
  },
  achievedGoalIds: [],
  achievements: [],
};
