import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PRIMARY_NAV_ITEMS, renderDashboardNavIcon } from '@/components/dashboard/navigation';
import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';
import type { DashboardNavItem, DashboardNavKey } from '@/types/dashboard';

export const BOTTOM_NAV_BASE_HEIGHT = 68;

interface DashboardBottomNavProps {
  activeKey: DashboardNavKey;
  isTablet: boolean;
  onSelectItem: (item: DashboardNavItem) => void;
}

export function DashboardBottomNav({
  activeKey,
  isTablet,
  onSelectItem,
}: DashboardBottomNavProps) {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, Spacing.sm);

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: bottomInset },
        Platform.OS === 'web' ? (styles.webShadow as object) : styles.nativeShadow,
      ]}
      accessibilityRole="tablist"
      accessibilityLabel="Main navigation">
      <View style={[styles.tabRow, isTablet ? styles.tabletRow : null]}>
        {PRIMARY_NAV_ITEMS.map((item) => {
          const isActive = activeKey === item.key;
          const iconColor = isActive ? Colors.forestGreen : Colors.textMuted;

          return (
            <Pressable
              key={item.key}
              onPress={() => onSelectItem(item)}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.tabButton,
                pressed ? styles.tabPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={[styles.iconPill, isActive ? styles.iconPillActive : null]}>
                {renderDashboardNavIcon(item.key, iconColor, 20)}
              </View>
              <Text
                numberOfLines={1}
                style={[styles.tabLabel, isActive ? styles.tabLabelActive : styles.tabLabelInactive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.warmAlabaster,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    paddingTop: Spacing.xs + 2,
    paddingHorizontal: Spacing.sm,
    zIndex: 40,
  },
  nativeShadow: {
    elevation: 8,
  },
  webShadow: {
    boxShadow: '0px -6px 20px rgba(25, 55, 45, 0.06)',
  },
  tabRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: BOTTOM_NAV_BASE_HEIGHT - Spacing.sm,
  },
  tabletRow: {
    maxWidth: 600,
    alignSelf: 'center',
  },
  tabButton: {
    flex: 1,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
  },
  tabPressed: {
    opacity: 0.78,
  },
  iconPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: Colors.peachSoft,
  },
  tabLabel: {
    fontSize: 11.5,
    lineHeight: 15,
  },
  tabLabelActive: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.forestGreen,
  },
  tabLabelInactive: {
    fontFamily: FontFamilies.bodyMedium,
    color: Colors.textMuted,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
