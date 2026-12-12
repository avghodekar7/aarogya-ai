import { Stack } from 'expo-router';
import React from 'react';

import { WellnessSessionProvider } from '@/context/WellnessSessionContext';
import { YogaSessionProvider } from '@/context/YogaSessionContext';
import { Colors } from '@/theme/tokens';

export default function DashboardLayout() {
  return (
    <YogaSessionProvider>
      <WellnessSessionProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'none',
            contentStyle: { backgroundColor: Colors.warmAlabaster },
          }}
        />
      </WellnessSessionProvider>
    </YogaSessionProvider>
  );
}
