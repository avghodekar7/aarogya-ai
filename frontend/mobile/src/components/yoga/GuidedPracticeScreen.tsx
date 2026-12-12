import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { GuidedCurrentPoseStage } from '@/components/yoga/GuidedCurrentPoseStage';
import { GuidedPracticeControls } from '@/components/yoga/GuidedPracticeControls';
import { GuidedSessionHeader } from '@/components/yoga/GuidedSessionHeader';
import { GuidedSessionOutcomeCard } from '@/components/yoga/GuidedSessionOutcomeCard';
import { GuidedSessionProgress } from '@/components/yoga/GuidedSessionProgress';
import { GuidedUpcomingPreview } from '@/components/yoga/GuidedUpcomingPreview';
import { useYogaSession } from '@/context/YogaSessionContext';
import { YOGA_POSES, YOGA_ROUTINES } from '@/data/yogaCatalog';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { useGuidedPracticeSession } from '@/hooks/useGuidedPracticeSession';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Spacing } from '@/theme/tokens';
import { resolveGuidedRoutine } from '@/utils/yogaHelpers';

interface GuidedPracticeScreenProps {
  initialRoutineId?: string | null;
  initialPoseId?: string | null;
}

export function GuidedPracticeScreen({
  initialRoutineId,
  initialPoseId,
}: GuidedPracticeScreenProps) {
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseCorrection,
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const { isDesktop } = useResponsiveLayout();
  const { recordSessionOutcome } = useYogaSession();

  const initialResolution = useMemo(
    () => resolveGuidedRoutine(YOGA_ROUTINES, YOGA_POSES, initialRoutineId, initialPoseId),
    [initialRoutineId, initialPoseId]
  );

  const [selectedRoutineId, setSelectedRoutineId] = useState(initialResolution.routine.id);

  useEffect(() => {
    setSelectedRoutineId(initialResolution.routine.id);
  }, [initialResolution.routine.id]);

  const { routine, sequencePoses } = useMemo(
    () => resolveGuidedRoutine(YOGA_ROUTINES, YOGA_POSES, selectedRoutineId, null),
    [selectedRoutineId]
  );

  const {
    sessionState,
    pauseSession,
    resumeSession,
    goToPrevious,
    goToNext,
    endSessionEarly,
    restartSession,
  } = useGuidedPracticeSession({
    routineId: routine.id,
    poseCount: sequencePoses.length,
  });

  const currentPose = sequencePoses[sessionState.currentIndex] ?? sequencePoses[0];
  const nextPose =
    sessionState.currentIndex < sequencePoses.length - 1
      ? sequencePoses[sessionState.currentIndex + 1]
      : null;

  const isTerminalPhase =
    sessionState.phase === 'completed' || sessionState.phase === 'ended_early';

  const handleNextOrComplete = () => {
    const result = goToNext();
    if (result.completed) {
      recordSessionOutcome({
        sessionId: `${routine.id}-${Date.now()}`,
        status: 'completed',
        routineId: routine.id,
        routineTitle: routine.title,
        styleLabel: routine.styleLabel,
        difficulty: routine.level,
        completedPoseCount: result.completedPoseCount,
        totalPoseCount: sequencePoses.length,
        elapsedMs: result.elapsedMs,
        finishedAtIso: new Date().toISOString(),
        intendedDurationMinutes: routine.intendedDurationMinutes,
      });
      navigateToRoute('/yoga-completion', 'replace');
    }
  };

  const handleEndEarly = () => {
    const result = endSessionEarly();
    recordSessionOutcome({
      sessionId: `${routine.id}-${Date.now()}`,
      status: 'ended_early',
      routineId: routine.id,
      routineTitle: routine.title,
      styleLabel: routine.styleLabel,
      difficulty: routine.level,
      completedPoseCount: result.completedPoseCount,
      totalPoseCount: sequencePoses.length,
      elapsedMs: result.elapsedMs,
      finishedAtIso: new Date().toISOString(),
      intendedDurationMinutes: routine.intendedDurationMinutes,
    });
    navigateToRoute('/yoga-completion', 'replace');
  };

  const handleTogglePause = () => {
    if (sessionState.phase === 'paused') {
      resumeSession();
    } else if (sessionState.phase === 'in_progress') {
      pauseSession();
    }
  };

  return (
    <DashboardShell
      activeNavKey="yoga"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {() => (
        <View style={[styles.container, !isDesktop ? styles.containerMobile : null]}>
          <GuidedSessionHeader
            routine={routine}
            routines={YOGA_ROUTINES}
            phase={sessionState.phase}
            elapsedMs={sessionState.elapsedMs}
            onSelectRoutine={setSelectedRoutineId}
            onExitPractice={() => navigateToRoute('/yoga')}
          />

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {isTerminalPhase ? (
            <GuidedSessionOutcomeCard
              phase={sessionState.phase === 'completed' ? 'completed' : 'ended_early'}
              routine={routine}
              completedPoseCount={sessionState.completedPoseIndices.length}
              totalPoseCount={sequencePoses.length}
              elapsedMs={sessionState.elapsedMs}
              onRestart={restartSession}
              onResumeEarly={resumeSession}
              onBrowseLibrary={() => navigateToRoute('/yoga-library')}
              onReturnToYoga={() => navigateToRoute('/yoga')}
            />
          ) : currentPose ? (
            <>
              <GuidedSessionProgress
                poses={sequencePoses}
                currentIndex={sessionState.currentIndex}
                completedPoseIndices={sessionState.completedPoseIndices}
              />

              <GuidedCurrentPoseStage
                pose={currentPose}
                stepNumber={sessionState.currentIndex + 1}
                totalSteps={sequencePoses.length}
                isPaused={sessionState.phase === 'paused'}
              />

              <GuidedPracticeControls
                currentPose={currentPose}
                canGoPrevious={sessionState.currentIndex > 0}
                isFinalPose={sessionState.currentIndex >= sequencePoses.length - 1}
                phase={sessionState.phase}
                onPrevious={goToPrevious}
                onNextOrComplete={handleNextOrComplete}
                onTogglePause={handleTogglePause}
                onEndEarly={handleEndEarly}
                onOpenPoseCorrection={(poseId) => navigateToPoseCorrection(poseId)}
              />

              <GuidedUpcomingPreview nextPose={nextPose} />
            </>
          ) : null}
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.lg,
  },
  containerMobile: {
    gap: Spacing.base,
  },
});
