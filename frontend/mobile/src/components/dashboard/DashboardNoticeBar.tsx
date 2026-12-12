import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { StatusBanner } from '@/components/ui/StatusBanner';
import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';
import type { DashboardFeedbackNotice } from '@/types/dashboard';

interface DashboardNoticeBarProps {
  notice: DashboardFeedbackNotice | null;
  onDismiss: () => void;
  onPreviewLogin?: () => void;
}

export function DashboardNoticeBar({
  notice,
  onDismiss,
  onPreviewLogin,
}: DashboardNoticeBarProps) {
  if (!notice) {
    return null;
  }

  return (
    <View style={styles.noticeWrapper}>
      <StatusBanner variant={notice.variant} message={notice.message} />
      <View style={styles.noticeActionsRow}>
        {notice.showLoginAction && onPreviewLogin ? (
          <Pressable
            onPress={onPreviewLogin}
            accessibilityRole="button"
            accessibilityLabel="Go to Login screen"
            style={({ pressed }) => [
              styles.secondaryActionButton,
              pressed ? styles.actionPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.secondaryActionLabel}>Preview Login screen</Text>
          </Pressable>
        ) : null}

        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Dismiss notice"
          style={({ pressed }) => [
            styles.dismissButton,
            pressed ? styles.actionPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <Text style={styles.dismissLabel}>Dismiss</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  noticeWrapper: {
    gap: Spacing.sm + 2,
  },
  noticeActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  secondaryActionButton: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.sm,
    backgroundColor: Colors.forestGreen,
  },
  secondaryActionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.white,
  },
  dismissButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  dismissLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  actionPressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
