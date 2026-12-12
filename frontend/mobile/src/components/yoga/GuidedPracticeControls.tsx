import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  ScanLine,
  Square,
} from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { GuidedPracticePhase, YogaPoseCatalogItem } from '@/types/yoga';

interface GuidedPracticeControlsProps {
  currentPose: YogaPoseCatalogItem;
  canGoPrevious: boolean;
  isFinalPose: boolean;
  phase: GuidedPracticePhase;
  onPrevious: () => void;
  onNextOrComplete: () => void;
  onTogglePause: () => void;
  onEndEarly: () => void;
  onOpenPoseCorrection: (poseId: string) => void;
}

export function GuidedPracticeControls({
  currentPose,
  canGoPrevious,
  isFinalPose,
  phase,
  onPrevious,
  onNextOrComplete,
  onTogglePause,
  onEndEarly,
  onOpenPoseCorrection,
}: GuidedPracticeControlsProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const isPaused = phase === 'paused';

  return (
    <View style={[styles.card, Shadows.subtle]} accessibilityLabel="Practice controls">
      <View style={[styles.primaryRow, !isDesktop && !isTablet ? styles.primaryRowMobile : null]}>
        <Pressable
          disabled={!canGoPrevious}
          onPress={onPrevious}
          accessibilityRole="button"
          accessibilityLabel="Previous pose"
          accessibilityState={{ disabled: !canGoPrevious }}
          style={({ pressed }) => [
            styles.navButton,
            !canGoPrevious ? styles.buttonDisabled : null,
            pressed && canGoPrevious ? styles.pressed : null,
            Platform.OS === 'web' && canGoPrevious ? (styles.webPointer as object) : null,
          ]}>
          <ArrowLeft
            size={16}
            color={canGoPrevious ? Colors.forestGreen : Colors.textMuted}
            strokeWidth={2.1}
          />
          <Text
            style={[
              styles.navButtonText,
              !canGoPrevious ? styles.buttonTextDisabled : null,
            ]}>
            Previous Pose
          </Text>
        </Pressable>

        <View style={[styles.centerGroup, !isDesktop && !isTablet ? styles.centerGroupMobile : null]}>
          <Pressable
            onPress={onTogglePause}
            accessibilityRole="button"
            accessibilityLabel={isPaused ? 'Resume session' : 'Pause session'}
            style={({ pressed }) => [
              styles.pauseButton,
              isPaused ? styles.resumeButton : null,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            {isPaused ? (
              <Play size={16} color={Colors.white} strokeWidth={2.2} />
            ) : (
              <Pause size={16} color={Colors.forestGreen} strokeWidth={2.1} />
            )}
            <Text
              style={[
                styles.pauseButtonText,
                isPaused ? styles.resumeButtonText : null,
              ]}>
              {isPaused ? 'Resume' : 'Pause'}
            </Text>
          </Pressable>

          <Pressable
            onPress={onEndEarly}
            accessibilityRole="button"
            accessibilityLabel="End session early"
            style={({ pressed }) => [
              styles.endButton,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Square size={14} color={Colors.terracottaAccessible} strokeWidth={2.2} />
            <Text style={styles.endButtonText}>End Session</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={onNextOrComplete}
          accessibilityRole="button"
          accessibilityLabel={isFinalPose ? 'Complete practice' : 'Next pose'}
          style={({ pressed }) => [
            styles.nextButton,
            Shadows.button,
            pressed ? styles.pressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Text style={styles.nextButtonText}>
            {isFinalPose ? 'Complete Practice' : 'Next Pose'}
          </Text>
          {isFinalPose ? (
            <CheckCircle2 size={16} color={Colors.white} strokeWidth={2.2} />
          ) : (
            <ArrowRight size={16} color={Colors.white} strokeWidth={2.2} />
          )}
        </Pressable>
      </View>

      {/* Optional AI Assistance Strip */}
      <View style={styles.aiStrip}>
        <View style={styles.aiCopy}>
          <Text style={styles.aiTitle}>AI Pose Check</Text>
          <Text style={styles.aiSubtitle}>
            Preview full-body camera framing for {currentPose.englishName}. Live AI alignment
            feedback is pending ML integration.
          </Text>
        </View>

        <Pressable
          onPress={() => onOpenPoseCorrection(currentPose.id)}
          accessibilityRole="button"
          accessibilityLabel={`Open camera framing for ${currentPose.englishName}`}
          style={({ pressed }) => [
            styles.aiButton,
            pressed ? styles.pressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <ScanLine size={15} color={Colors.forestGreen} strokeWidth={2.1} />
          <Text style={styles.aiButtonText}>Open Camera Framing</Text>
        </Pressable>
      </View>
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
    padding: Spacing.base + 2,
    gap: Spacing.base,
  },
  primaryRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    flexWrap: 'wrap',
  },
  primaryRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  centerGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  centerGroupMobile: {
    width: '100%',
    justifyContent: 'space-between',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
    borderRadius: Radii.button,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  buttonDisabled: {
    backgroundColor: Colors.warmAlabaster,
    borderColor: Colors.borderSubtle,
    opacity: 0.65,
  },
  navButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  buttonTextDisabled: {
    color: Colors.textMuted,
  },
  pauseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
    borderRadius: Radii.button,
    backgroundColor: Colors.goldSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    flexShrink: 1,
  },
  resumeButton: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  pauseButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  resumeButtonText: {
    color: Colors.white,
  },
  endButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.base,
    minHeight: 46,
    borderRadius: Radii.button,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1,
    borderColor: 'rgba(159, 92, 61, 0.22)',
  },
  endButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.terracottaAccessible,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: Spacing.lg + 2,
    minHeight: 46,
    borderRadius: Radii.button,
    backgroundColor: Colors.forestGreen,
  },
  nextButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.white,
  },
  aiStrip: {
    paddingTop: Spacing.md + 2,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  aiCopy: {
    flex: 1,
    minWidth: 220,
    gap: 2,
  },
  aiTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  aiSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md + 4,
    minHeight: 40,
    borderRadius: Radii.button,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  aiButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  pressed: {
    opacity: 0.86,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
