import { useCallback, useEffect, useRef, useState } from 'react';

import type { GuidedPracticePhase, GuidedPracticeSessionState } from '@/types/yoga';

interface UseGuidedPracticeSessionParams {
  routineId: string;
  poseCount: number;
}

export function useGuidedPracticeSession({
  routineId,
  poseCount,
}: UseGuidedPracticeSessionParams) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedPoseIndices, setCompletedPoseIndices] = useState<number[]>([]);
  const [phase, setPhase] = useState<GuidedPracticePhase>('in_progress');
  const [elapsedMs, setElapsedMs] = useState(0);

  const accumulatedMsRef = useRef(0);
  const activeStartRef = useRef<number | null>(null);
  const prevRoutineIdRef = useRef(routineId);

  const commitElapsedSnapshot = useCallback(() => {
    if (activeStartRef.current !== null) {
      const nextAccumulated =
        accumulatedMsRef.current + Math.max(0, Date.now() - activeStartRef.current);
      accumulatedMsRef.current = nextAccumulated;
      activeStartRef.current = null;
      setElapsedMs(nextAccumulated);
      return nextAccumulated;
    }
    return accumulatedMsRef.current;
  }, []);

  const restartSession = useCallback(() => {
    accumulatedMsRef.current = 0;
    activeStartRef.current = Date.now();
    setCurrentIndex(0);
    setCompletedPoseIndices([]);
    setElapsedMs(0);
    setPhase('in_progress');
  }, []);

  useEffect(() => {
    if (prevRoutineIdRef.current !== routineId) {
      prevRoutineIdRef.current = routineId;
      restartSession();
    }
  }, [routineId, restartSession]);

  useEffect(() => {
    if (phase !== 'in_progress') {
      return;
    }
    if (activeStartRef.current === null) {
      activeStartRef.current = Date.now();
    }

    const timer = setInterval(() => {
      if (activeStartRef.current !== null) {
        setElapsedMs(
          accumulatedMsRef.current + Math.max(0, Date.now() - activeStartRef.current)
        );
      }
    }, 250);

    return () => {
      clearInterval(timer);
    };
  }, [phase]);

  const pauseSession = useCallback(() => {
    if (phase !== 'in_progress') return;
    commitElapsedSnapshot();
    setPhase('paused');
  }, [phase, commitElapsedSnapshot]);

  const resumeSession = useCallback(() => {
    if (phase !== 'paused' && phase !== 'ended_early') return;
    activeStartRef.current = Date.now();
    setPhase('in_progress');
  }, [phase]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback((): {
    completed: boolean;
    completedPoseCount: number;
    elapsedMs: number;
  } => {
    if (poseCount <= 0) {
      return { completed: false, completedPoseCount: 0, elapsedMs: 0 };
    }

    const nextCompletedCount = completedPoseIndices.includes(currentIndex)
      ? completedPoseIndices.length
      : completedPoseIndices.length + 1;

    setCompletedPoseIndices((prev) =>
      prev.includes(currentIndex) ? prev : [...prev, currentIndex]
    );

    if (currentIndex >= poseCount - 1) {
      const finalElapsedMs = commitElapsedSnapshot();
      setPhase('completed');
      return {
        completed: true,
        completedPoseCount: nextCompletedCount,
        elapsedMs: finalElapsedMs,
      };
    }

    setCurrentIndex((prev) => Math.min(poseCount - 1, prev + 1));
    return {
      completed: false,
      completedPoseCount: nextCompletedCount,
      elapsedMs,
    };
  }, [poseCount, currentIndex, completedPoseIndices, commitElapsedSnapshot, elapsedMs]);

  const endSessionEarly = useCallback((): {
    completedPoseCount: number;
    elapsedMs: number;
  } => {
    const finalElapsedMs = commitElapsedSnapshot();
    setPhase('ended_early');
    return {
      completedPoseCount: completedPoseIndices.length,
      elapsedMs: finalElapsedMs,
    };
  }, [commitElapsedSnapshot, completedPoseIndices.length]);

  const sessionState: GuidedPracticeSessionState = {
    routineId,
    currentIndex,
    completedPoseIndices,
    phase,
    elapsedMs,
  };

  return {
    sessionState,
    pauseSession,
    resumeSession,
    goToPrevious,
    goToNext,
    endSessionEarly,
    restartSession,
  };
}
