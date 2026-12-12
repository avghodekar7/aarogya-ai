import React, { createContext, useContext, useState } from 'react';

import type {
  HealthSafetyFormValues,
  LifestylePreferencesFormValues,
  PersonalDetailsFormValues,
  WellnessGoalsFormValues,
  YogaExperienceFormValues,
} from '@/types/onboarding';

interface OnboardingSessionContextValue {
  personalDetails: PersonalDetailsFormValues;
  setPersonalDetails: React.Dispatch<React.SetStateAction<PersonalDetailsFormValues>>;
  yogaExperience: YogaExperienceFormValues;
  setYogaExperience: React.Dispatch<React.SetStateAction<YogaExperienceFormValues>>;
  wellnessGoals: WellnessGoalsFormValues;
  setWellnessGoals: React.Dispatch<React.SetStateAction<WellnessGoalsFormValues>>;
  lifestylePreferences: LifestylePreferencesFormValues;
  setLifestylePreferences: React.Dispatch<React.SetStateAction<LifestylePreferencesFormValues>>;
  healthSafety: HealthSafetyFormValues;
  setHealthSafety: React.Dispatch<React.SetStateAction<HealthSafetyFormValues>>;
}

const INITIAL_PERSONAL_DETAILS: PersonalDetailsFormValues = {
  fullName: '',
  dateOfBirth: null,
  heightUnit: 'cm',
  heightCm: '',
  heightFeet: '',
  heightInches: '',
  weightUnit: 'kg',
  weightValue: '',
};

const INITIAL_YOGA_EXPERIENCE: YogaExperienceFormValues = {
  experienceLevel: null,
  practiceFrequency: null,
  practiceDuration: null,
};

const INITIAL_WELLNESS_GOALS: WellnessGoalsFormValues = {
  selectedGoals: [],
};

const INITIAL_LIFESTYLE_PREFERENCES: LifestylePreferencesFormValues = {
  sessionDuration: null,
  preferredTime: null,
  availableEquipment: [],
  practiceIntensity: null,
};

const INITIAL_HEALTH_SAFETY: HealthSafetyFormValues = {
  injuryStatus: null,
  affectedAreas: [],
  otherAffectedAreaNote: '',
  movementRestrictions: [],
  otherRestrictionNote: '',
  additionalNotes: '',
};

const OnboardingSessionContext = createContext<OnboardingSessionContextValue | null>(null);

export function OnboardingSessionProvider({ children }: { children: React.ReactNode }) {
  const [personalDetails, setPersonalDetails] = useState<PersonalDetailsFormValues>(
    INITIAL_PERSONAL_DETAILS
  );
  const [yogaExperience, setYogaExperience] = useState<YogaExperienceFormValues>(
    INITIAL_YOGA_EXPERIENCE
  );
  const [wellnessGoals, setWellnessGoals] = useState<WellnessGoalsFormValues>(
    INITIAL_WELLNESS_GOALS
  );
  const [lifestylePreferences, setLifestylePreferences] =
    useState<LifestylePreferencesFormValues>(INITIAL_LIFESTYLE_PREFERENCES);
  const [healthSafety, setHealthSafety] = useState<HealthSafetyFormValues>(INITIAL_HEALTH_SAFETY);

  return (
    <OnboardingSessionContext.Provider
      value={{
        personalDetails,
        setPersonalDetails,
        yogaExperience,
        setYogaExperience,
        wellnessGoals,
        setWellnessGoals,
        lifestylePreferences,
        setLifestylePreferences,
        healthSafety,
        setHealthSafety,
      }}>
      {children}
    </OnboardingSessionContext.Provider>
  );
}

export function useOnboardingSession(): OnboardingSessionContextValue {
  const ctx = useContext(OnboardingSessionContext);
  if (!ctx) {
    throw new Error('useOnboardingSession must be used inside OnboardingSessionProvider');
  }
  return ctx;
}
