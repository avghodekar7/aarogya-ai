import { Stack } from 'expo-router';
import React from 'react';

import { Colors } from '@/theme/tokens';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.warmIvory },
      }}
    />
  );
}
