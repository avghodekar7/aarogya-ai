import React, { createContext, useContext, useState } from 'react';

import type {
  ActivityLogEntry,
  FoodPhotoAsset,
  HydrationLogEntry,
  NutritionMealNote,
  SleepLogEntry,
} from '@/types/wellness';

interface WellnessSessionContextValue {
  hydrationEntries: HydrationLogEntry[];
  addHydrationEntry: (entry: HydrationLogEntry) => void;
  hydrationTargetMl: number | null;
  setHydrationTargetMl: (target: number | null) => void;
  sleepEntries: SleepLogEntry[];
  addSleepEntry: (entry: SleepLogEntry) => void;
  activityEntries: ActivityLogEntry[];
  addActivityEntry: (entry: ActivityLogEntry) => void;
  nutritionNotes: NutritionMealNote[];
  addNutritionNote: (note: NutritionMealNote) => void;
  selectedFoodPhoto: FoodPhotoAsset | null;
  setSelectedFoodPhoto: (photo: FoodPhotoAsset | null) => void;
}

const WellnessSessionContext = createContext<WellnessSessionContextValue | null>(null);

/**
 * Holds temporary session-only wellness entries in React memory for the current
 * application sitting. Never claims permanent persistence; backend integration
 * will replace/hydrate these with real FastAPI records.
 */
export function WellnessSessionProvider({ children }: { children: React.ReactNode }) {
  const [hydrationEntries, setHydrationEntries] = useState<HydrationLogEntry[]>([]);
  const [hydrationTargetMl, setHydrationTargetMl] = useState<number | null>(null);
  const [sleepEntries, setSleepEntries] = useState<SleepLogEntry[]>([]);
  const [activityEntries, setActivityEntries] = useState<ActivityLogEntry[]>([]);
  const [nutritionNotes, setNutritionNotes] = useState<NutritionMealNote[]>([]);
  const [selectedFoodPhoto, setSelectedFoodPhoto] = useState<FoodPhotoAsset | null>(null);

  return (
    <WellnessSessionContext.Provider
      value={{
        hydrationEntries,
        addHydrationEntry: (entry) => setHydrationEntries((prev) => [entry, ...prev]),
        hydrationTargetMl,
        setHydrationTargetMl,
        sleepEntries,
        addSleepEntry: (entry) => setSleepEntries((prev) => [entry, ...prev]),
        activityEntries,
        addActivityEntry: (entry) => setActivityEntries((prev) => [entry, ...prev]),
        nutritionNotes,
        addNutritionNote: (note) => setNutritionNotes((prev) => [note, ...prev]),
        selectedFoodPhoto,
        setSelectedFoodPhoto,
      }}>
      {children}
    </WellnessSessionContext.Provider>
  );
}

export function useWellnessSession(): WellnessSessionContextValue {
  const ctx = useContext(WellnessSessionContext);
  if (!ctx) {
    throw new Error('useWellnessSession must be used inside WellnessSessionProvider');
  }
  return ctx;
}
