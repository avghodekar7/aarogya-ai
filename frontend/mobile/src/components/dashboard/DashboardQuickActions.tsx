import { Compass, Droplets, Flower2, ScanLine } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { QuickActionKey } from '@/types/dashboard';

export interface QuickActionItem {
  key: QuickActionKey;
  title: string;
  subtitle: string;
  pendingMessage: string;
}

const QUICK_ACTIONS: readonly QuickActionItem[] = [
  {
    key: 'start_yoga',
    title: 'Start Yoga Practice',
    subtitle: 'Guided sessions',
    pendingMessage:
      'Guided yoga sessions will launch here once the Yoga Practice module is connected.',
  },
  {
    key: 'pose_correction',
    title: 'Pose Correction',
    subtitle: 'AI alignment check',
    pendingMessage:
      'Camera-based AI posture detection and feedback will activate once the ML service is integrated.',
  },
  {
    key: 'log_hydration',
    title: 'Log Hydration',
    subtitle: 'Daily water intake',
    pendingMessage:
      'Hydration logging will be enabled once backend wellness tracking endpoints are connected.',
  },
  {
    key: 'explore_wellness',
    title: 'Explore Wellness',
    subtitle: 'Diet & recovery',
    pendingMessage:
      'Personalised nourishment, sleep, and activity tools will be connected in upcoming Wellness milestones.',
  },
];

function getActionVisualTokens(key: QuickActionKey) {
  switch (key) {
    case 'start_yoga':
      return {
        badgeBg: Colors.sageSoft,
        iconColor: Colors.forestGreen,
        hoverBg: Colors.forestGreen,
      };
    case 'pose_correction':
      return {
        badgeBg: Colors.peachSoft,
        iconColor: Colors.terracottaAccessible,
        hoverBg: Colors.terracottaAccessible,
      };
    case 'log_hydration':
      return {
        badgeBg: Colors.roseSoft,
        iconColor: Colors.roseAccessible,
        hoverBg: Colors.roseAccessible,
      };
    case 'explore_wellness':
      return {
        badgeBg: Colors.lavenderSoft,
        iconColor: Colors.lavenderAccessible,
        hoverBg: Colors.lavenderAccessible,
      };
  }
}

function renderActionIcon(key: QuickActionKey, color: string) {
  switch (key) {
    case 'start_yoga':
      return <Flower2 size={19} color={color} strokeWidth={1.9} />;
    case 'pose_correction':
      return <ScanLine size={19} color={color} strokeWidth={1.9} />;
    case 'log_hydration':
      return <Droplets size={19} color={color} strokeWidth={1.9} />;
    case 'explore_wellness':
      return <Compass size={19} color={color} strokeWidth={1.9} />;
  }
}

interface DashboardQuickActionsProps {
  onSelectAction: (item: QuickActionItem) => void;
}

export function DashboardQuickActions({ onSelectAction }: DashboardQuickActionsProps) {
  const [hoveredKey, setHoveredKey] = useState<QuickActionKey | null>(null);

  return (
    <View style={[styles.container, Shadows.subtle]} accessibilityLabel="Quick actions">
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {QUICK_ACTIONS.map((item) => {
          const isHovered = hoveredKey === item.key;
          const visual = getActionVisualTokens(item.key);

          return (
            <Pressable
              key={item.key}
              onPress={() => onSelectAction(item)}
              onHoverIn={() => setHoveredKey(item.key)}
              onHoverOut={() => setHoveredKey((cur) => (cur === item.key ? null : cur))}
              accessibilityRole="button"
              accessibilityLabel={item.title}
              accessibilityHint={item.pendingMessage}
              style={({ pressed }) => [
                styles.actionTile,
                isHovered ? styles.actionTileHover : null,
                pressed ? styles.actionTilePressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: isHovered ? visual.hoverBg : visual.badgeBg },
                ]}>
                {renderActionIcon(item.key, isHovered ? Colors.white : visual.iconColor)}
              </View>
              <View style={styles.textBlock}>
                <Text style={styles.actionTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.actionSubtitle} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.lg + 2,
    gap: Spacing.base,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  titleBlock: {
    gap: 3,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.terracottaAccessible,
  },
  sectionTitle: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  actionTile: {
    width: '48%',
    flexGrow: 1,
    minWidth: 138,
    minHeight: 88,
    borderRadius: Radii.input + 2,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md + 2,
    justifyContent: 'space-between',
    gap: Spacing.sm + 2,
  },
  actionTileHover: {
    backgroundColor: Colors.warmSand,
    borderColor: Colors.borderHover,
  },
  actionTilePressed: {
    opacity: 0.84,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    gap: 2,
  },
  actionTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  actionSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
