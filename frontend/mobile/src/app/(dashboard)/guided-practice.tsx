import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { GuidedPracticeScreen } from '@/components/yoga/GuidedPracticeScreen';

export default function GuidedPracticeRoute() {
  const params = useLocalSearchParams<{
    routineId?: string | string[];
    poseId?: string | string[];
  }>();

  const routineId = Array.isArray(params.routineId) ? params.routineId[0] : params.routineId;
  const poseId = Array.isArray(params.poseId) ? params.poseId[0] : params.poseId;

  return <GuidedPracticeScreen initialRoutineId={routineId} initialPoseId={poseId} />;
}
