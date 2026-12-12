import React, { createContext, useCallback, useContext, useState } from 'react';

import type {
  YogaPostPracticeReflection,
  YogaSessionCompletionRecord,
} from '@/types/yoga';

interface YogaSessionContextValue {
  lastSessionRecord: YogaSessionCompletionRecord | null;
  recordSessionOutcome: (record: YogaSessionCompletionRecord) => void;
  updateSessionReflection: (reflection: YogaPostPracticeReflection) => void;
  clearSessionOutcome: () => void;
}

const YogaSessionContext = createContext<YogaSessionContextValue | null>(null);

/**
 * Holds guided yoga session outcome state in React memory for the current
 * application sitting. Persistent storage is intentionally deferred until
 * backend Yoga and Progress endpoints are connected.
 */
export function YogaSessionProvider({ children }: { children: React.ReactNode }) {
  const [lastSessionRecord, setLastSessionRecord] =
    useState<YogaSessionCompletionRecord | null>(null);

  const recordSessionOutcome = useCallback((record: YogaSessionCompletionRecord) => {
    setLastSessionRecord(record);
  }, []);

  const updateSessionReflection = useCallback((reflection: YogaPostPracticeReflection) => {
    setLastSessionRecord((prev) => (prev ? { ...prev, reflection } : null));
  }, []);

  const clearSessionOutcome = useCallback(() => {
    setLastSessionRecord(null);
  }, []);

  return (
    <YogaSessionContext.Provider
      value={{
        lastSessionRecord,
        recordSessionOutcome,
        updateSessionReflection,
        clearSessionOutcome,
      }}>
      {children}
    </YogaSessionContext.Provider>
  );
}

export function useYogaSession(): YogaSessionContextValue {
  const ctx = useContext(YogaSessionContext);
  if (!ctx) {
    throw new Error('useYogaSession must be used inside YogaSessionProvider');
  }
  return ctx;
}
