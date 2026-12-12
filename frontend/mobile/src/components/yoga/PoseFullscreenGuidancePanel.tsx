import { Check, ShieldCheck, X } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CAMERA_PRIVACY_NOTE,
  PRACTICE_SETUP_STEPS,
  SAFETY_REMINDER_NOTE,
} from '@/components/yoga/PosePracticeGuidanceCard';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';

interface PoseFullscreenGuidancePanelProps {
  visible: boolean;
  selectedPose: YogaPoseCatalogItem;
  onClose: () => void;
}

export function PoseFullscreenGuidancePanel({
  visible,
  selectedPose,
  onClose,
}: PoseFullscreenGuidancePanelProps) {
  const { isDesktop } = useResponsiveLayout();
  const insets = useSafeAreaInsets();

  if (!visible) {
    return null;
  }

  const content = (
    <View
      style={[
        isDesktop
          ? styles.desktopPanel
          : [styles.mobileSheet, { paddingBottom: Math.max(insets.bottom, Spacing.base) }],
        Shadows.button,
      ]}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={styles.eyebrow}>PRACTICE GUIDANCE</Text>
          <Text style={styles.title}>{selectedPose.englishName}</Text>
        </View>

        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close practice guidance"
          style={({ pressed }) => [
            styles.closeButton,
            pressed ? styles.pressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <X size={16} color={Colors.forestGreen} strokeWidth={2.2} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollBody}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionLabel}>Pose Alignment Focus</Text>
          <View style={styles.cuesList}>
            {selectedPose.alignmentCues.map((cue) => (
              <View key={cue} style={styles.cueItem}>
                <Check size={13} color={Colors.forestGreen} strokeWidth={2.4} style={styles.cueIcon} />
                <Text style={styles.cueText}>{cue}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionLabel}>Camera &amp; Space Setup</Text>
          <View style={styles.stepsList}>
            {PRACTICE_SETUP_STEPS.map((step, index) => (
              <View key={step.title} style={styles.stepRow}>
                <View style={styles.stepIndex}>
                  <Text style={styles.stepIndexText}>{index + 1}</Text>
                </View>
                <View style={styles.stepCopy}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDetail}>{step.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.safetyBox}>
          <View style={styles.safetyHeader}>
            <ShieldCheck size={15} color={Colors.forestGreen} strokeWidth={2} />
            <Text style={styles.safetyHeading}>Privacy &amp; Safety</Text>
          </View>
          <Text style={styles.safetyCopy}>{CAMERA_PRIVACY_NOTE}</Text>
          <Text style={styles.safetyCopy}>{SAFETY_REMINDER_NOTE}</Text>
        </View>
      </ScrollView>
    </View>
  );

  if (isDesktop) {
    return (
      <View
        style={styles.desktopOverlayAnchor}
        pointerEvents="box-none"
        accessibilityLabel="Fullscreen practice guidance panel">
        {content}
      </View>
    );
  }

  return (
    <View
      style={styles.mobileBackdrop}
      accessibilityLabel="Fullscreen practice guidance sheet">
      <Pressable
        style={styles.backdropDismissArea}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Dismiss practice guidance"
      />
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  desktopOverlayAnchor: {
    position: 'absolute',
    top: 76,
    right: Spacing.lg,
    bottom: 92,
    width: 348,
    maxWidth: '90%',
    zIndex: 20,
  },
  desktopPanel: {
    flex: 1,
    maxHeight: '100%',
    borderRadius: Radii.card,
    backgroundColor: 'rgba(247, 242, 234, 0.96)',
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.base + 2,
    gap: Spacing.md,
  },
  mobileBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 35, 28, 0.56)',
    justifyContent: 'flex-end',
    zIndex: 30,
  },
  backdropDismissArea: {
    flex: 1,
  },
  mobileSheet: {
    width: '100%',
    maxHeight: '72%',
    borderTopLeftRadius: Radii.hero,
    borderTopRightRadius: Radii.hero,
    backgroundColor: Colors.warmAlabaster,
    borderTopWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingBottom: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  title: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    flex: 1,
    minWidth: 0,
  },
  scrollContent: {
    gap: Spacing.md + 2,
    paddingBottom: Spacing.xs,
  },
  sectionBlock: {
    gap: Spacing.sm,
  },
  sectionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  cuesList: {
    gap: 6,
  },
  cueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },
  cueIcon: {
    marginTop: 3,
  },
  cueText: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.dividerHairline,
  },
  stepsList: {
    gap: Spacing.sm + 2,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
  },
  stepIndex: {
    width: 22,
    height: 22,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepIndexText: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 11.5,
    lineHeight: 14,
    color: Colors.forestGreen,
  },
  stepCopy: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  stepTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  stepDetail: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  safetyBox: {
    borderRadius: Radii.input,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: 5,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  safetyHeading: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.forestGreen,
  },
  safetyCopy: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
