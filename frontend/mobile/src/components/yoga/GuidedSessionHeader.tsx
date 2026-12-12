import { Check, ChevronDown, ChevronUp, Clock, LogOut } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { GuidedPracticePhase, YogaRoutineDefinition } from '@/types/yoga';
import {
  formatElapsedDuration,
  formatYogaDifficultyLabel,
  getYogaDifficultySurface,
} from '@/utils/yogaHelpers';

interface GuidedSessionHeaderProps {
  routine: YogaRoutineDefinition;
  routines: readonly YogaRoutineDefinition[];
  phase: GuidedPracticePhase;
  elapsedMs: number;
  onSelectRoutine: (routineId: string) => void;
  onExitPractice: () => void;
}

export function GuidedSessionHeader({
  routine,
  routines,
  phase,
  elapsedMs,
  onSelectRoutine,
  onExitPractice,
}: GuidedSessionHeaderProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const isSessionTerminal = phase === 'completed' || phase === 'ended_early';

  return (
    <View style={[styles.card, Shadows.subtle]} accessibilityLabel="Guided practice session header">
      <View style={[styles.topRow, !isDesktop && !isTablet ? styles.topRowMobile : null]}>
        <View style={styles.titleBlock}>
          <View style={styles.metaPillsRow}>
            <Text style={styles.eyebrow}>{routine.styleLabel.toUpperCase()}</Text>
            <View
              style={[
                styles.difficultyPill,
                { backgroundColor: getYogaDifficultySurface(routine.level) },
              ]}>
              <Text style={styles.difficultyText}>
                {formatYogaDifficultyLabel(routine.level)}
              </Text>
            </View>
            {typeof routine.intendedDurationMinutes === 'number' ? (
              <View style={styles.durationPill}>
                <Clock size={12} color={Colors.forestGreen} strokeWidth={2} />
                <Text style={styles.durationText}>{routine.intendedDurationMinutes} min target</Text>
              </View>
            ) : null}
          </View>

          <Text
            accessibilityRole="header"
            style={
              isDesktop
                ? DashboardTypography.sectionHeadingDesktop
                : DashboardTypography.sectionHeadingMobile
            }>
            {routine.title}
          </Text>
        </View>

        <View style={[styles.actionsRow, !isDesktop && !isTablet ? styles.actionsRowMobile : null]}>
          {/* Elapsed session time */}
          <View
            style={[
              styles.timerPill,
              phase === 'paused' ? styles.timerPillPaused : null,
            ]}
            accessibilityLabel={`Elapsed time ${formatElapsedDuration(elapsedMs)}`}>
            <View
              style={[
                styles.timerDot,
                phase === 'paused'
                  ? styles.timerDotPaused
                  : isSessionTerminal
                    ? styles.timerDotStopped
                    : styles.timerDotActive,
              ]}
            />
            <Text style={styles.timerValue}>{formatElapsedDuration(elapsedMs)}</Text>
            <Text style={styles.timerStatus}>
              {phase === 'paused'
                ? 'Paused'
                : phase === 'completed'
                  ? 'Done'
                  : phase === 'ended_early'
                    ? 'Ended'
                    : 'Active'}
            </Text>
          </View>

          <Pressable
            onPress={() => setSwitcherOpen((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel="Switch yoga routine"
            style={({ pressed }) => [
              styles.switchButton,
              switcherOpen ? styles.switchButtonOpen : null,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text
              style={[
                styles.switchButtonText,
                switcherOpen ? styles.switchButtonTextOpen : null,
              ]}>
              Routines
            </Text>
            {switcherOpen ? (
              <ChevronUp size={15} color={Colors.white} strokeWidth={2.2} />
            ) : (
              <ChevronDown size={15} color={Colors.forestGreen} strokeWidth={2.2} />
            )}
          </Pressable>

          <Pressable
            onPress={onExitPractice}
            accessibilityRole="button"
            accessibilityLabel="Exit practice"
            style={({ pressed }) => [
              styles.exitButton,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <LogOut size={15} color={Colors.textSecondary} strokeWidth={2} />
            <Text style={styles.exitButtonText}>Exit Practice</Text>
          </Pressable>
        </View>
      </View>

      {switcherOpen ? (
        <View style={styles.switcherDrawer} accessibilityLabel="Available guided routines">
          {routines.map((item) => {
            const isSelected = item.id === routine.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  onSelectRoutine(item.id);
                  setSwitcherOpen(false);
                }}
                accessibilityRole="button"
                accessibilityLabel={`Start ${item.title}`}
                accessibilityState={{ selected: isSelected }}
                style={({ pressed }) => [
                  styles.routineOption,
                  isDesktop
                    ? styles.routineOptionDesktop
                    : isTablet
                      ? styles.routineOptionTablet
                      : styles.routineOptionMobile,
                  isSelected ? styles.routineOptionSelected : null,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <View style={styles.routineOptionTop}>
                  <Text style={styles.routineOptionTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  {isSelected ? (
                    <View style={styles.checkBadge}>
                      <Check size={12} color={Colors.white} strokeWidth={2.5} />
                    </View>
                  ) : null}
                </View>
                <Text style={styles.routineOptionMeta}>
                  {`${formatYogaDifficultyLabel(item.level)} · ${item.poseIds.length} poses${
                    typeof item.intendedDurationMinutes === 'number'
                      ? ` · ${item.intendedDurationMinutes} min`
                      : ''
                  }`}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.base + 2,
    gap: Spacing.base,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.base,
    flexWrap: 'wrap',
  },
  topRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: Spacing.md,
  },
  titleBlock: {
    flex: 1,
    minWidth: 230,
    gap: 5,
  },
  metaPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  difficultyPill: {
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  difficultyText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.forestGreen,
  },
  durationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  durationText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  actionsRowMobile: {
    width: '100%',
    justifyContent: 'space-between',
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.14)',
  },
  timerPillPaused: {
    backgroundColor: Colors.goldSoft,
    borderColor: Colors.borderSubtle,
  },
  timerDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
  },
  timerDotActive: {
    backgroundColor: Colors.forestGreen,
  },
  timerDotPaused: {
    backgroundColor: Colors.terracotta,
  },
  timerDotStopped: {
    backgroundColor: Colors.textMuted,
  },
  timerValue: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  timerStatus: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  switchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.button,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  switchButtonOpen: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  switchButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  switchButtonTextOpen: {
    color: Colors.white,
  },
  exitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.button,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  exitButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  switcherDrawer: {
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  routineOption: {
    padding: Spacing.md,
    borderRadius: Radii.input,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    gap: 3,
  },
  routineOptionDesktop: {
    width: '49%',
  },
  routineOptionTablet: {
    width: '48.8%',
  },
  routineOptionMobile: {
    width: '100%',
  },
  routineOptionSelected: {
    backgroundColor: Colors.sageSoft,
    borderColor: Colors.forestGreen,
  },
  routineOptionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  routineOptionTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
    flex: 1,
  },
  checkBadge: {
    width: 20,
    height: 20,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routineOptionMeta: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.86,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
