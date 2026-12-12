import { ArrowLeft, Library } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { PoseAssessmentPanel } from '@/components/yoga/PoseAssessmentPanel';
import { PoseCameraStage } from '@/components/yoga/PoseCameraStage';
import { PosePracticeGuidanceCard } from '@/components/yoga/PosePracticeGuidanceCard';
import { PoseSelectionBar } from '@/components/yoga/PoseSelectionBar';
import { YOGA_POSES } from '@/data/yogaCatalog';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Spacing } from '@/theme/tokens';
import type { PoseAssessmentState, YogaPoseCatalogItem } from '@/types/yoga';
import { findYogaPoseById } from '@/utils/yogaHelpers';

interface PoseCorrectionScreenProps {
  initialPoseId?: string | null;
}

const PENDING_ASSESSMENT_STATE: PoseAssessmentState = {
  status: 'ml_not_integrated',
  detectedPoseName: null,
  alignmentStatus: null,
  landmarksReady: false,
  correctiveFeedback: [],
  confidenceScore: null,
};

export function PoseCorrectionScreen({ initialPoseId }: PoseCorrectionScreenProps) {
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseDetails,
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const { isDesktop, isTablet } = useResponsiveLayout();

  const resolvedInitialPose = useMemo(
    () => findYogaPoseById(YOGA_POSES, initialPoseId) ?? YOGA_POSES[0],
    [initialPoseId]
  );

  const [selectedPose, setSelectedPose] = useState<YogaPoseCatalogItem>(resolvedInitialPose);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  useEffect(() => {
    setSelectedPose(resolvedInitialPose);
  }, [resolvedInitialPose]);

  const handleEnterFullscreen = useCallback(() => {
    setIsFullscreen(true);
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const rootEl = document.documentElement;
      if (rootEl && typeof rootEl.requestFullscreen === 'function' && !document.fullscreenElement) {
        void rootEl.requestFullscreen().catch(() => {
          // Gracefully fall back to immersive in-app fullscreen layout when blocked
        });
      }
    }
  }, []);

  const handleExitFullscreen = useCallback(() => {
    setIsFullscreen(false);
    setIsGuidanceOpen(false);
    if (
      Platform.OS === 'web' &&
      typeof document !== 'undefined' &&
      document.fullscreenElement &&
      typeof document.exitFullscreen === 'function'
    ) {
      void document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!isFullscreen || Platform.OS !== 'web' || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleExitFullscreen();
      }
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
        setIsGuidanceOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isFullscreen, handleExitFullscreen]);

  return (
    <DashboardShell
      activeNavKey="yoga"
      immersive={isFullscreen}
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {() => (
        <View
          style={[
            styles.container,
            isFullscreen ? styles.containerFullscreen : !isDesktop ? styles.containerMobile : null,
          ]}>
          {!isFullscreen ? (
            <View style={[styles.normalTopStack, !isDesktop ? styles.containerMobile : null]}>
              {/* Breadcrumb navigation */}
              <View style={styles.breadcrumbRow}>
                <Pressable
                  onPress={() => navigateToRoute('/yoga')}
                  accessibilityRole="button"
                  accessibilityLabel="Back to Yoga Studio"
                  style={({ pressed }) => [
                    styles.navPill,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <ArrowLeft size={15} color={Colors.forestGreen} strokeWidth={2.1} />
                  <Text style={styles.navPillText}>Back to Yoga Studio</Text>
                </Pressable>

                <Pressable
                  onPress={() => navigateToRoute('/yoga-library')}
                  accessibilityRole="button"
                  accessibilityLabel="Open Yoga Library"
                  style={({ pressed }) => [
                    styles.secondaryNavPill,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Library size={15} color={Colors.forestGreen} strokeWidth={2} />
                  <Text style={styles.navPillText}>Yoga Library</Text>
                </Pressable>
              </View>

              <DashboardNoticeBar
                notice={notice}
                onDismiss={clearNotice}
                onPreviewLogin={navigateToLoginPreview}
              />

              {/* 1. Screen Introduction */}
              <View style={styles.introSection}>
                <View style={styles.eyebrowRow}>
                  <View style={styles.accentDot} />
                  <Text style={styles.eyebrow}>AI POSE CORRECTION</Text>
                </View>
                <Text
                  accessibilityRole="header"
                  style={
                    isDesktop
                      ? DashboardTypography.mainGreetingDesktop
                      : isTablet
                        ? DashboardTypography.mainGreetingTablet
                        : DashboardTypography.mainGreetingMobile
                  }>
                  Find Your Alignment
                </Text>
                <Text style={styles.introSubtitle}>
                  Choose a posture, frame your full body in the camera view, and prepare your space
                  for upcoming AI-assisted alignment guidance.
                </Text>
              </View>

              {/* 2. Pose Selection */}
              <PoseSelectionBar
                poses={YOGA_POSES}
                selectedPose={selectedPose}
                onSelectPose={setSelectedPose}
                onOpenPoseDetails={navigateToPoseDetails}
              />
            </View>
          ) : null}

          {/* 3–7. Persistent Camera-First Workspace (never unmounts CameraView across mode switches) */}
          <View
            style={
              isFullscreen
                ? styles.fullscreenWorkspace
                : isDesktop
                  ? styles.desktopWorkspace
                  : styles.stackedWorkspace
            }>
            <View
              style={
                isFullscreen
                  ? styles.fullscreenCameraCol
                  : isDesktop
                    ? styles.desktopCameraCol
                    : styles.fullCol
              }>
              <PoseCameraStage
                selectedPose={selectedPose}
                isFullscreen={isFullscreen}
                onEnterFullscreen={handleEnterFullscreen}
                onExitFullscreen={handleExitFullscreen}
                isGuidanceOpen={isGuidanceOpen}
                onToggleGuidance={() => setIsGuidanceOpen((prev) => !prev)}
                onCloseGuidance={() => setIsGuidanceOpen(false)}
              />
            </View>

            {!isFullscreen ? (
              <View
                style={
                  isDesktop
                    ? styles.desktopSideCol
                    : isTablet
                      ? styles.tabletSplitRow
                      : styles.stackedWorkspace
                }>
                <View style={isTablet ? styles.tabletCol : styles.fullCol}>
                  <PoseAssessmentPanel
                    selectedPose={selectedPose}
                    assessment={PENDING_ASSESSMENT_STATE}
                  />
                </View>
                <View style={isTablet ? styles.tabletCol : styles.fullCol}>
                  <PosePracticeGuidanceCard />
                </View>
              </View>
            ) : null}
          </View>
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.lg + 4,
  },
  containerFullscreen: {
    flex: 1,
    width: '100%',
    height: '100%',
    gap: 0,
  },
  containerMobile: {
    gap: Spacing.base + 2,
  },
  normalTopStack: {
    width: '100%',
    gap: Spacing.lg + 4,
  },
  breadcrumbRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  navPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  secondaryNavPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  navPillText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  introSection: {
    width: '100%',
    gap: Spacing.xs + 3,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  accentDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.mutedGold,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  introSubtitle: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    maxWidth: 700,
  },
  desktopWorkspace: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.xl,
  },
  desktopCameraCol: {
    flex: 1.42,
    minWidth: 0,
  },
  desktopSideCol: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.lg,
  },
  fullscreenWorkspace: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  fullscreenCameraCol: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  stackedWorkspace: {
    width: '100%',
    gap: Spacing.lg,
  },
  fullCol: {
    width: '100%',
  },
  tabletSplitRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.lg,
  },
  tabletCol: {
    flex: 1,
    minWidth: 0,
  },
  pressed: {
    opacity: 0.88,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
