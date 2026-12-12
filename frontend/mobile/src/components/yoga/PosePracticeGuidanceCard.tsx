import { ShieldCheck } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';

export const PRACTICE_SETUP_STEPS = [
  {
    title: 'Select your target pose',
    detail: 'Pick an asana above before stepping onto your mat.',
  },
  {
    title: 'Position your device steadily',
    detail: 'Rest your phone or laptop at roughly waist height, 6–8 ft back.',
  },
  {
    title: 'Keep your full body visible',
    detail: 'Frame yourself from crown to feet inside the corner brackets.',
  },
  {
    title: 'Prepare a safe space',
    detail: 'Practise on a non-slip surface with clear room around your limbs.',
  },
] as const;

export const CAMERA_PRIVACY_NOTE =
  'Your camera feed renders locally for framing only. No images or video are currently recorded, stored, or uploaded by Aarogya AI.';

export const SAFETY_REMINDER_NOTE =
  'Move gently within a comfortable range and stop immediately if you feel pain or dizziness. Aarogya AI is not a medical diagnostic or treatment service.';

export function PosePracticeGuidanceCard() {
  return (
    <View style={styles.stack}>
      <View style={[styles.guidanceCard, Shadows.subtle]} accessibilityLabel="Practice setup guidance">
        <View style={styles.header}>
          <Text style={styles.eyebrow}>BEFORE YOU BEGIN</Text>
          <Text style={styles.heading}>Practice Guidance</Text>
        </View>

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

      <View style={[styles.privacyCard, Shadows.subtle]} accessibilityLabel="Privacy and safety notice">
        <View style={styles.privacyHeader}>
          <View style={styles.privacyIconBox}>
            <ShieldCheck size={18} color={Colors.forestGreen} strokeWidth={2} />
          </View>
          <View style={styles.privacyHeaderText}>
            <Text style={styles.eyebrow}>PRIVACY &amp; SAFETY</Text>
            <Text style={styles.privacyTitle}>Local Preview &amp; Mindful Practice</Text>
          </View>
        </View>

        <View style={styles.noticeLines}>
          <Text style={styles.noticeText}>
            <Text style={styles.noticeStrong}>Camera privacy: </Text>
            {CAMERA_PRIVACY_NOTE}
          </Text>
          <Text style={styles.noticeText}>
            <Text style={styles.noticeStrong}>Safety reminder: </Text>
            {SAFETY_REMINDER_NOTE}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    width: '100%',
    gap: Spacing.lg,
  },
  guidanceCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.base,
  },
  header: {
    gap: 3,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  heading: {
    ...DashboardTypography.sectionHeadingMobile,
    color: Colors.textPrimary,
  },
  stepsList: {
    gap: Spacing.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  stepIndex: {
    width: 26,
    height: 26,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepIndexText: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  stepCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  stepTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
  },
  stepDetail: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  privacyCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.md,
  },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  privacyIconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm + 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyHeaderText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  privacyTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 17,
    lineHeight: 23,
    color: Colors.textPrimary,
  },
  noticeLines: {
    gap: Spacing.sm + 2,
  },
  noticeText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  noticeStrong: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.textPrimary,
  },
});
