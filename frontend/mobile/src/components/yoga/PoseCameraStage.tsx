import { Camera, CameraView } from 'expo-camera';
import {
  Camera as CameraIcon,
  CameraOff,
  Eye,
  FlipHorizontal,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  ScanLine,
} from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PoseFullscreenGuidancePanel } from '@/components/yoga/PoseFullscreenGuidancePanel';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { CameraSessionState, YogaPoseCatalogItem } from '@/types/yoga';

interface PoseCameraStageProps {
  selectedPose: YogaPoseCatalogItem;
  isFullscreen: boolean;
  onEnterFullscreen: () => void;
  onExitFullscreen: () => void;
  isGuidanceOpen: boolean;
  onToggleGuidance: () => void;
  onCloseGuidance: () => void;
}

export function PoseCameraStage({
  selectedPose,
  isFullscreen,
  onEnterFullscreen,
  onExitFullscreen,
  isGuidanceOpen,
  onToggleGuidance,
  onCloseGuidance,
}: PoseCameraStageProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();

  const [sessionState, setSessionState] = useState<CameraSessionState>('checking');
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const [mirrorPreview, setMirrorPreview] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [cameraReady, setCameraReady] = useState(false);
  const [canAskAgain, setCanAskAgain] = useState(true);
  const [statusDetail, setStatusDetail] = useState<string>(
    'Checking camera availability on this device...'
  );

  const inspectCameraEnvironment = useCallback(async () => {
    if (Platform.OS === 'web' && typeof window === 'undefined') {
      return;
    }

    setSessionState('checking');
    setCameraReady(false);
    setStatusDetail('Checking camera availability on this device...');

    try {
      if (Platform.OS === 'web') {
        const available = await CameraView.isAvailableAsync();
        if (!available) {
          setSessionState('unavailable');
          setStatusDetail(
            'No camera device was detected, or this browser context does not support camera streaming.'
          );
          return;
        }
      }

      const permission = await Camera.getCameraPermissionsAsync();
      setCanAskAgain(permission.canAskAgain ?? true);

      if (permission.granted) {
        setSessionState('ready');
        setStatusDetail('Camera permission granted.');
        return;
      }

      if (permission.status === 'denied') {
        setSessionState('permission_denied');
        setStatusDetail(
          'Camera access was denied. Enable camera permissions in your browser or device settings to preview your alignment.'
        );
        return;
      }

      setSessionState('needs_permission');
      setStatusDetail(
        'Allow camera access to position your full body within the frame before practising.'
      );
    } catch {
      // On browsers where navigator.permissions.query('camera') is unsupported,
      // allow user-initiated getUserMedia prompt via Camera.requestCameraPermissionsAsync().
      setSessionState('needs_permission');
      setStatusDetail(
        'Camera permission is required before your live alignment frame can start.'
      );
    }
  }, []);

  useEffect(() => {
    void inspectCameraEnvironment();
  }, [inspectCameraEnvironment]);

  const handleRequestPermission = async () => {
    setSessionState('checking');
    setStatusDetail('Requesting camera permission...');
    try {
      const response = await Camera.requestCameraPermissionsAsync();
      setCanAskAgain(response.canAskAgain ?? true);

      if (response.granted) {
        setSessionState('ready');
        setStatusDetail('Camera permission granted.');
        return;
      }

      if (response.status === 'denied') {
        setSessionState('permission_denied');
        setStatusDetail(
          'Camera permission is currently denied. Update permissions in device or browser settings, then check again.'
        );
        return;
      }

      setSessionState('needs_permission');
      setStatusDetail('Camera permission was dismissed. Allow access whenever you are ready.');
    } catch {
      setSessionState('unavailable');
      setStatusDetail(
        'Unable to access a camera in this environment. Ensure a camera is connected and permissions are supported.'
      );
    }
  };

  const handleTogglePause = () => {
    if (sessionState === 'ready') {
      setCameraReady(false);
      setSessionState('paused');
      setStatusDetail('Camera preview is paused.');
    } else if (sessionState === 'paused') {
      setSessionState('ready');
      setStatusDetail('Resuming live camera preview...');
    }
  };

  const handleFlipCamera = () => {
    setFacing((prev) => {
      const next = prev === 'front' ? 'back' : 'front';
      setMirrorPreview(next === 'front');
      return next;
    });
  };

  const handleMountError = (event: { message: string }) => {
    setCameraReady(false);
    setSessionState('error');
    setStatusDetail(
      event?.message
        ? `Camera preview could not start: ${event.message}`
        : 'Camera preview could not start on this device.'
    );
  };

  const statusBadge = getStatusBadgeMeta(sessionState, cameraReady);
  const canOperateStream = sessionState === 'ready' || sessionState === 'paused';

  return (
    <View
      style={[
        styles.stageCard,
        isFullscreen ? styles.stageCardFullscreen : Shadows.subtle,
      ]}
      accessibilityLabel="Camera alignment preview">
      {/* Stage Viewport (single persistent CameraView across normal & fullscreen modes) */}
      <View
        style={[
          styles.viewport,
          isFullscreen
            ? styles.viewportFullscreen
            : isDesktop
              ? styles.viewportDesktop
              : isTablet
                ? styles.viewportTablet
                : styles.viewportMobile,
        ]}>
        {sessionState === 'ready' ? (
          <CameraView
            style={styles.cameraView}
            facing={facing}
            mirror={mirrorPreview}
            onCameraReady={() => setCameraReady(true)}
            onMountError={handleMountError}
          />
        ) : (
          <View style={styles.nonLiveSurface}>
            <View style={styles.stateIconCircle}>
              {sessionState === 'permission_denied' ||
              sessionState === 'unavailable' ||
              sessionState === 'error' ? (
                <CameraOff size={26} color={Colors.goldSoft} strokeWidth={1.8} />
              ) : (
                <CameraIcon size={26} color={Colors.goldSoft} strokeWidth={1.8} />
              )}
            </View>

            <Text style={styles.stateTitle}>{getStateTitle(sessionState)}</Text>
            <Text style={styles.stateDescription}>{statusDetail}</Text>

            {sessionState === 'needs_permission' ? (
              <Pressable
                onPress={handleRequestPermission}
                accessibilityRole="button"
                accessibilityLabel="Allow Camera Access"
                style={({ pressed }) => [
                  styles.allowButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <CameraIcon size={16} color={Colors.deepGreen} strokeWidth={2.2} />
                <Text style={styles.allowButtonText}>Allow Camera Access</Text>
              </Pressable>
            ) : null}

            {sessionState === 'permission_denied' ? (
              <View style={styles.stateActionsRow}>
                {canAskAgain ? (
                  <Pressable
                    onPress={handleRequestPermission}
                    accessibilityRole="button"
                    accessibilityLabel="Try Requesting Camera Access Again"
                    style={({ pressed }) => [
                      styles.allowButton,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <RefreshCw size={15} color={Colors.deepGreen} strokeWidth={2.2} />
                    <Text style={styles.allowButtonText}>Try Again</Text>
                  </Pressable>
                ) : null}
                <Pressable
                  onPress={() => void inspectCameraEnvironment()}
                  accessibilityRole="button"
                  accessibilityLabel="Re-check Camera Permission"
                  style={({ pressed }) => [
                    styles.secondaryStateButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.secondaryStateButtonText}>Check Status</Text>
                </Pressable>
              </View>
            ) : null}

            {sessionState === 'unavailable' || sessionState === 'error' ? (
              <Pressable
                onPress={() => void inspectCameraEnvironment()}
                accessibilityRole="button"
                accessibilityLabel="Retry Camera Check"
                style={({ pressed }) => [
                  styles.secondaryStateButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <RefreshCw size={15} color={Colors.warmAlabaster} strokeWidth={2} />
                <Text style={styles.secondaryStateButtonText}>Retry Camera Check</Text>
              </Pressable>
            ) : null}

            {sessionState === 'paused' ? (
              <Pressable
                onPress={handleTogglePause}
                accessibilityRole="button"
                accessibilityLabel="Resume Camera Preview"
                style={({ pressed }) => [
                  styles.allowButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Play size={16} color={Colors.deepGreen} strokeWidth={2.2} />
                <Text style={styles.allowButtonText}>Resume Preview</Text>
              </Pressable>
            ) : null}
          </View>
        )}

        {/* Top Overlay (live status + unobtrusive AI notice + fullscreen actions) */}
        <View
          style={[
            styles.topOverlay,
            isFullscreen
              ? {
                  top: Math.max(insets.top, Spacing.sm) + Spacing.xs,
                  left: Math.max(insets.left, Spacing.base),
                  right: Math.max(insets.right, Spacing.base),
                }
              : null,
          ]}
          pointerEvents="box-none">
          <View style={styles.topLeftGroup} pointerEvents="none">
            <View style={styles.statusPill}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: statusBadge.dotColor },
                ]}
              />
              <Text style={styles.statusPillText}>{statusBadge.label}</Text>
            </View>

            {isFullscreen ? (
              <View style={styles.aiStatusPill}>
                <ScanLine size={12} color={Colors.mutedGold} strokeWidth={2.1} />
                <Text style={styles.aiStatusPillText}>AI Assessment — Coming Soon</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.topRightGroup} pointerEvents="box-none">
            <View style={styles.targetChip} pointerEvents="none">
              <Text style={styles.targetChipText} numberOfLines={1}>
                {selectedPose.englishName}
              </Text>
            </View>

            {isFullscreen ? (
              <>
                <Pressable
                  onPress={onToggleGuidance}
                  accessibilityRole="button"
                  accessibilityLabel="Toggle practice guidance"
                  accessibilityState={{ expanded: isGuidanceOpen }}
                  style={({ pressed }) => [
                    styles.floatingTopButton,
                    isGuidanceOpen ? styles.floatingTopButtonActive : null,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Info
                    size={15}
                    color={isGuidanceOpen ? Colors.deepGreen : Colors.warmAlabaster}
                    strokeWidth={2.1}
                  />
                  <Text
                    style={[
                      styles.floatingTopButtonText,
                      isGuidanceOpen ? styles.floatingTopButtonTextActive : null,
                    ]}>
                    Guidance
                  </Text>
                </Pressable>

                <Pressable
                  onPress={onExitFullscreen}
                  accessibilityRole="button"
                  accessibilityLabel="Exit fullscreen"
                  style={({ pressed }) => [
                    styles.exitFullscreenButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Minimize2 size={15} color={Colors.deepGreen} strokeWidth={2.2} />
                  <Text style={styles.exitFullscreenText}>
                    {isDesktop || isTablet ? 'Exit Fullscreen' : 'Exit'}
                  </Text>
                </Pressable>
              </>
            ) : (
              <Pressable
                onPress={onEnterFullscreen}
                accessibilityRole="button"
                accessibilityLabel="Enter fullscreen camera"
                style={({ pressed }) => [
                  styles.floatingTopButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Maximize2 size={14} color={Colors.warmAlabaster} strokeWidth={2.1} />
                <Text style={styles.floatingTopButtonText}>Fullscreen</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Full-Body Framing Guide Overlay (pure visual guide when preview is live) */}
        {sessionState === 'ready' && showGuide ? (
          <View
            style={[
              styles.guideFrameLayer,
              isFullscreen
                ? {
                    paddingTop: Math.max(insets.top, Spacing.sm) + (isDesktop ? 64 : 96),
                    paddingBottom: Math.max(insets.bottom, Spacing.base) + 74,
                  }
                : null,
            ]}
            pointerEvents="none">
            <View style={styles.bracketBox}>
              <View style={[styles.corner, styles.cornerTL]} />
              <View style={[styles.corner, styles.cornerTR]} />
              <View style={[styles.corner, styles.cornerBL]} />
              <View style={[styles.corner, styles.cornerBR]} />
            </View>
            <View style={styles.framingPill}>
              <Text style={styles.framingPillText}>
                Full-body guide · Step back 6–8 ft so head to feet stay inside the brackets
              </Text>
            </View>
          </View>
        ) : null}

        {/* Fullscreen Bottom Floating Camera Controls */}
        {isFullscreen ? (
          <View
            style={[
              styles.floatingDockWrapper,
              { bottom: Math.max(insets.bottom, Spacing.base) },
            ]}
            pointerEvents="box-none">
            <View style={[styles.floatingDock, Shadows.button]} accessibilityLabel="Fullscreen camera controls">
              <Pressable
                disabled={!canOperateStream}
                onPress={handleTogglePause}
                accessibilityRole="button"
                accessibilityLabel={sessionState === 'paused' ? 'Resume preview' : 'Pause preview'}
                accessibilityState={{ disabled: !canOperateStream }}
                style={({ pressed }) => [
                  styles.floatingControlBtn,
                  !canOperateStream ? styles.floatingControlBtnDisabled : null,
                  pressed && canOperateStream ? styles.pressed : null,
                  Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
                ]}>
                {sessionState === 'paused' ? (
                  <Play size={15} color={canOperateStream ? Colors.warmAlabaster : Colors.textMuted} strokeWidth={2.2} />
                ) : (
                  <Pause size={15} color={canOperateStream ? Colors.warmAlabaster : Colors.textMuted} strokeWidth={2.2} />
                )}
                <Text
                  style={[
                    styles.floatingControlLabel,
                    !canOperateStream ? styles.floatingControlLabelDisabled : null,
                  ]}>
                  {sessionState === 'paused' ? 'Resume' : 'Pause'}
                </Text>
              </Pressable>

              <Pressable
                disabled={!canOperateStream}
                onPress={handleFlipCamera}
                accessibilityRole="button"
                accessibilityLabel="Switch front or back camera"
                accessibilityState={{ disabled: !canOperateStream }}
                style={({ pressed }) => [
                  styles.floatingControlBtn,
                  !canOperateStream ? styles.floatingControlBtnDisabled : null,
                  pressed && canOperateStream ? styles.pressed : null,
                  Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
                ]}>
                <RefreshCw size={15} color={canOperateStream ? Colors.warmAlabaster : Colors.textMuted} strokeWidth={2.1} />
                <Text
                  style={[
                    styles.floatingControlLabel,
                    !canOperateStream ? styles.floatingControlLabelDisabled : null,
                  ]}>
                  {facing === 'front' ? 'Front' : 'Back'}
                </Text>
              </Pressable>

              <Pressable
                disabled={!canOperateStream}
                onPress={() => setMirrorPreview((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel="Toggle mirror preview"
                accessibilityState={{ disabled: !canOperateStream, selected: mirrorPreview }}
                style={({ pressed }) => [
                  styles.floatingControlBtn,
                  canOperateStream && mirrorPreview ? styles.floatingControlBtnActive : null,
                  !canOperateStream ? styles.floatingControlBtnDisabled : null,
                  pressed && canOperateStream ? styles.pressed : null,
                  Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
                ]}>
                <FlipHorizontal
                  size={15}
                  color={
                    !canOperateStream
                      ? Colors.textMuted
                      : mirrorPreview
                        ? Colors.deepGreen
                        : Colors.warmAlabaster
                  }
                  strokeWidth={2.1}
                />
                <Text
                  style={[
                    styles.floatingControlLabel,
                    canOperateStream && mirrorPreview ? styles.floatingControlLabelActive : null,
                    !canOperateStream ? styles.floatingControlLabelDisabled : null,
                  ]}>
                  Mirror
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setShowGuide((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel="Toggle full-body framing guide"
                accessibilityState={{ selected: showGuide }}
                style={({ pressed }) => [
                  styles.floatingControlBtn,
                  showGuide ? styles.floatingControlBtnActive : null,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Eye
                  size={15}
                  color={showGuide ? Colors.deepGreen : Colors.warmAlabaster}
                  strokeWidth={2.1}
                />
                <Text
                  style={[
                    styles.floatingControlLabel,
                    showGuide ? styles.floatingControlLabelActive : null,
                  ]}>
                  {showGuide ? 'Guide' : 'No Guide'}
                </Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {/* Optional Floating Practice Guidance Overlay */}
        <PoseFullscreenGuidancePanel
          visible={isFullscreen && isGuidanceOpen}
          selectedPose={selectedPose}
          onClose={onCloseGuidance}
        />
      </View>

      {/* Normal Mode Camera Controls Footer */}
      {!isFullscreen ? (
        <View style={[styles.controlsBar, !isDesktop && !isTablet ? styles.controlsBarMobile : null]}>
          <View style={styles.controlsGroup}>
            <Pressable
              disabled={!canOperateStream}
              onPress={handleTogglePause}
              accessibilityRole="button"
              accessibilityLabel={sessionState === 'paused' ? 'Resume preview' : 'Pause preview'}
              accessibilityState={{ disabled: !canOperateStream }}
              style={({ pressed }) => [
                styles.controlButton,
                !canOperateStream ? styles.controlButtonDisabled : null,
                pressed && canOperateStream ? styles.pressed : null,
                Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
              ]}>
              {sessionState === 'paused' ? (
                <Play size={15} color={canOperateStream ? Colors.forestGreen : Colors.textMuted} strokeWidth={2.1} />
              ) : (
                <Pause size={15} color={canOperateStream ? Colors.forestGreen : Colors.textMuted} strokeWidth={2.1} />
              )}
              <Text
                style={[
                  styles.controlLabel,
                  !canOperateStream ? styles.controlLabelDisabled : null,
                ]}>
                {sessionState === 'paused' ? 'Resume' : 'Pause'}
              </Text>
            </Pressable>

            <Pressable
              disabled={!canOperateStream}
              onPress={handleFlipCamera}
              accessibilityRole="button"
              accessibilityLabel="Switch front or back camera"
              accessibilityState={{ disabled: !canOperateStream }}
              style={({ pressed }) => [
                styles.controlButton,
                !canOperateStream ? styles.controlButtonDisabled : null,
                pressed && canOperateStream ? styles.pressed : null,
                Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
              ]}>
              <RefreshCw size={15} color={canOperateStream ? Colors.forestGreen : Colors.textMuted} strokeWidth={2.1} />
              <Text
                style={[
                  styles.controlLabel,
                  !canOperateStream ? styles.controlLabelDisabled : null,
                ]}>
                {facing === 'front' ? 'Front' : 'Back'}
              </Text>
            </Pressable>

            <Pressable
              disabled={!canOperateStream}
              onPress={() => setMirrorPreview((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Toggle mirror preview"
              accessibilityState={{ disabled: !canOperateStream, selected: mirrorPreview }}
              style={({ pressed }) => [
                styles.controlButton,
                canOperateStream && mirrorPreview ? styles.controlButtonActive : null,
                !canOperateStream ? styles.controlButtonDisabled : null,
                pressed && canOperateStream ? styles.pressed : null,
                Platform.OS === 'web' && canOperateStream ? (styles.webPointer as object) : null,
              ]}>
              <FlipHorizontal
                size={15}
                color={
                  !canOperateStream
                    ? Colors.textMuted
                    : mirrorPreview
                      ? Colors.white
                      : Colors.forestGreen
                }
                strokeWidth={2.1}
              />
              <Text
                style={[
                  styles.controlLabel,
                  canOperateStream && mirrorPreview ? styles.controlLabelActive : null,
                  !canOperateStream ? styles.controlLabelDisabled : null,
                ]}>
                Mirror
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setShowGuide((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Toggle full-body framing guide"
              accessibilityState={{ selected: showGuide }}
              style={({ pressed }) => [
                styles.controlButton,
                showGuide ? styles.controlButtonActive : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <Eye
                size={15}
                color={showGuide ? Colors.white : Colors.forestGreen}
                strokeWidth={2.1}
              />
              <Text
                style={[
                  styles.controlLabel,
                  showGuide ? styles.controlLabelActive : null,
                ]}>
                {showGuide ? 'Guide On' : 'Guide Off'}
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={onEnterFullscreen}
            accessibilityRole="button"
            accessibilityLabel="Enter fullscreen"
            style={({ pressed }) => [
              styles.fullscreenEnterButton,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Maximize2 size={15} color={Colors.white} strokeWidth={2.1} />
            <Text style={styles.fullscreenEnterLabel}>Fullscreen</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function getStateTitle(state: CameraSessionState): string {
  switch (state) {
    case 'checking':
      return 'Preparing Camera';
    case 'needs_permission':
      return 'Camera Access Needed';
    case 'permission_denied':
      return 'Camera Permission Denied';
    case 'unavailable':
      return 'Camera Unavailable Here';
    case 'paused':
      return 'Camera Preview Paused';
    case 'error':
      return 'Camera Preview Issue';
    case 'ready':
      return 'Camera Active';
  }
}

function getStatusBadgeMeta(state: CameraSessionState, cameraReady: boolean) {
  switch (state) {
    case 'ready':
      return {
        label: cameraReady ? 'LIVE CAMERA' : 'STARTING CAMERA',
        dotColor: cameraReady ? Colors.sage : Colors.mutedGold,
      };
    case 'paused':
      return { label: 'PREVIEW PAUSED', dotColor: Colors.mutedGold };
    case 'needs_permission':
      return { label: 'PERMISSION NEEDED', dotColor: Colors.apricotPeach };
    case 'permission_denied':
      return { label: 'PERMISSION DENIED', dotColor: Colors.terracotta };
    case 'unavailable':
      return { label: 'CAMERA UNAVAILABLE', dotColor: Colors.terracotta };
    case 'error':
      return { label: 'CAMERA ERROR', dotColor: Colors.terracotta };
    case 'checking':
      return { label: 'CHECKING CAMERA', dotColor: Colors.mutedGold };
  }
}

const styles = StyleSheet.create({
  stageCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  stageCardFullscreen: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: 0,
    borderWidth: 0,
    backgroundColor: '#0F231C',
  },
  viewport: {
    width: '100%',
    backgroundColor: Colors.deepGreen,
    position: 'relative',
    overflow: 'hidden',
  },
  viewportFullscreen: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#0F231C',
  },
  viewportDesktop: {
    height: 512,
  },
  viewportTablet: {
    height: 440,
  },
  viewportMobile: {
    height: 400,
  },
  cameraView: {
    width: '100%',
    height: '100%',
  },
  nonLiveSurface: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: Colors.deepGreen,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  stateIconCircle: {
    width: 60,
    height: 60,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(213, 183, 122, 0.30)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 20,
    lineHeight: 26,
    color: Colors.white,
    textAlign: 'center',
  },
  stateDescription: {
    ...DashboardTypography.bodyCompact,
    color: 'rgba(247, 242, 234, 0.84)',
    textAlign: 'center',
    maxWidth: 420,
  },
  stateActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    marginTop: 4,
  },
  allowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.goldSoft,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    minHeight: 44,
    marginTop: 4,
  },
  allowButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.deepGreen,
  },
  secondaryStateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.25)',
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 42,
    marginTop: 4,
  },
  secondaryStateButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.warmAlabaster,
  },
  topOverlay: {
    position: 'absolute',
    top: Spacing.base,
    left: Spacing.base,
    right: Spacing.base,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    zIndex: 15,
  },
  topLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  topRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: Spacing.xs + 2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(15, 35, 28, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.22)',
  },
  aiStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(15, 35, 28, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(213, 183, 122, 0.34)',
  },
  aiStatusPillText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.warmAlabaster,
  },
  floatingTopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    minHeight: 36,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(15, 35, 28, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.28)',
  },
  floatingTopButtonActive: {
    backgroundColor: Colors.warmAlabaster,
    borderColor: Colors.warmAlabaster,
  },
  floatingTopButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.warmAlabaster,
  },
  floatingTopButtonTextActive: {
    color: Colors.deepGreen,
    fontFamily: FontFamilies.bodySemiBold,
  },
  exitFullscreenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md + 2,
    minHeight: 36,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  exitFullscreenText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.deepGreen,
  },
  floatingDockWrapper: {
    position: 'absolute',
    left: Spacing.base,
    right: Spacing.base,
    alignItems: 'center',
    zIndex: 15,
  },
  floatingDock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radii.hero,
    backgroundColor: 'rgba(15, 35, 28, 0.84)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.22)',
  },
  floatingControlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  floatingControlBtnActive: {
    backgroundColor: Colors.goldSoft,
  },
  floatingControlBtnDisabled: {
    opacity: 0.5,
  },
  floatingControlLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.warmAlabaster,
  },
  floatingControlLabelActive: {
    color: Colors.deepGreen,
    fontFamily: FontFamilies.bodySemiBold,
  },
  floatingControlLabelDisabled: {
    color: Colors.textMuted,
  },
  fullscreenEnterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.base,
    minHeight: 38,
    borderRadius: Radii.button,
    backgroundColor: Colors.forestGreen,
  },
  fullscreenEnterLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.white,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
  },
  statusPillText: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.warmAlabaster,
  },
  targetChip: {
    maxWidth: 180,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(247, 242, 234, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.24)',
  },
  targetChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.warmAlabaster,
  },
  guideFrameLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'space-between',
    paddingTop: 58,
    paddingBottom: Spacing.base,
    paddingHorizontal: Spacing.base + 4,
  },
  bracketBox: {
    flex: 1,
    position: 'relative',
    marginHorizontal: Spacing.sm,
    marginVertical: Spacing.sm,
  },
  corner: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderColor: 'rgba(246, 238, 219, 0.62)',
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: 6,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 6,
  },
  framingPill: {
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(25, 55, 45, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(247, 242, 234, 0.16)',
  },
  framingPillText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.warmAlabaster,
    textAlign: 'center',
  },
  controlsBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.base + 2,
    paddingVertical: Spacing.md + 2,
    backgroundColor: Colors.creamSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
  },
  controlsBarMobile: {
    paddingHorizontal: Spacing.md + 2,
  },
  controlsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    minHeight: 38,
    borderRadius: Radii.button,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  controlButtonActive: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  controlButtonDisabled: {
    backgroundColor: Colors.warmAlabaster,
    opacity: 0.72,
  },
  controlLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.forestGreen,
  },
  controlLabelActive: {
    color: Colors.white,
  },
  controlLabelDisabled: {
    color: Colors.textMuted,
  },
  pressed: {
    opacity: 0.86,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
