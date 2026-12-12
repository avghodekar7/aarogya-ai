import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { PoseCorrectionScreen } from '@/components/yoga/PoseCorrectionScreen';

export default function PoseCorrectionRoute() {
  const params = useLocalSearchParams<{ poseId?: string | string[] }>();
  const poseId = Array.isArray(params.poseId) ? params.poseId[0] : params.poseId;

  return <PoseCorrectionScreen initialPoseId={poseId} />;
}
