import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { YogaPoseDetailsScreen } from '@/components/yoga/YogaPoseDetailsScreen';

export default function YogaPoseDetailsRoute() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const poseId = Array.isArray(params.id) ? params.id[0] : params.id;

  return <YogaPoseDetailsScreen poseId={poseId} />;
}
