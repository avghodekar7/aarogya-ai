import { Menu } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { AarogyaWordmark } from '@/components/brand/AarogyaWordmark';
import {
  PRIMARY_NAV_ITEMS,
  renderDashboardNavIcon,
  UTILITY_NAV_ITEMS,
} from '@/components/dashboard/navigation';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { DashboardNavItem, DashboardNavKey } from '@/types/dashboard';

export const SIDEBAR_EXPANDED_WIDTH = 248;
export const SIDEBAR_COLLAPSED_WIDTH = 78;

interface DashboardSidebarProps {
  activeKey: DashboardNavKey;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onSelectItem: (item: DashboardNavItem) => void;
}

export function DashboardSidebar({
  activeKey,
  isCollapsed,
  onToggleCollapse,
  onSelectItem,
}: DashboardSidebarProps) {
  const [hoveredKey, setHoveredKey] = useState<DashboardNavKey | 'toggle' | null>(null);
  const animatedWidth = useSharedValue(
    isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_EXPANDED_WIDTH
  );

  useEffect(() => {
    animatedWidth.value = withTiming(
      isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_EXPANDED_WIDTH,
      { duration: 220 }
    );
  }, [isCollapsed, animatedWidth]);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    width: animatedWidth.value,
  }));

  const renderItem = (item: DashboardNavItem) => {
    const isActive = activeKey === item.key;
    const isHovered = hoveredKey === item.key;
    const isLogout = item.key === 'logout';

    const iconColor = isActive
      ? Colors.white
      : isLogout && isHovered
        ? Colors.terracottaAccessible
        : isHovered
          ? Colors.forestGreen
          : Colors.textSecondary;

    return (
      <View key={item.key} style={styles.itemWrapper}>
        <Pressable
          onPress={() => onSelectItem(item)}
          onHoverIn={() => setHoveredKey(item.key)}
          onHoverOut={() => setHoveredKey((current) => (current === item.key ? null : current))}
          accessibilityRole="button"
          accessibilityLabel={item.label}
          accessibilityState={{ selected: isActive }}
          style={({ pressed }) => [
            styles.navButton,
            isCollapsed ? styles.navButtonCollapsed : styles.navButtonExpanded,
            isActive ? [styles.navButtonActive, Shadows.subtle] : null,
            !isActive && isHovered
              ? isLogout
                ? styles.navButtonLogoutHover
                : styles.navButtonHover
              : null,
            pressed ? styles.navButtonPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <View style={styles.iconSlot}>{renderDashboardNavIcon(item.key, iconColor, 19)}</View>

          {!isCollapsed ? (
            <Text
              numberOfLines={1}
              style={[
                styles.navLabel,
                isActive ? styles.navLabelActive : null,
                !isActive && isHovered ? styles.navLabelHover : null,
                !isActive && isLogout && isHovered ? styles.navLabelLogoutHover : null,
              ]}>
              {item.label}
            </Text>
          ) : null}
        </Pressable>

        {Platform.OS === 'web' && isCollapsed && isHovered ? (
          <View
            style={[styles.tooltipPill, Shadows.subtle]}
            pointerEvents="none"
            accessibilityElementsHidden>
            <Text style={styles.tooltipText}>{item.label}</Text>
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <Animated.View
      style={[
        styles.sidebar,
        containerAnimatedStyle,
        Platform.OS === 'web' ? (styles.sidebarWebLayer as object) : null,
      ]}
      accessibilityRole="menu"
      accessibilityLabel="Dashboard navigation">
      {/* Brand header with cohesive sidebar collapse/expand control */}
      <View style={[styles.brandArea, isCollapsed ? styles.brandAreaCollapsed : null]}>
        <AarogyaWordmark size="sm" compact={isCollapsed} />

        <View style={styles.itemWrapper}>
          <Pressable
            onPress={onToggleCollapse}
            onHoverIn={() => setHoveredKey('toggle')}
            onHoverOut={() => setHoveredKey((cur) => (cur === 'toggle' ? null : cur))}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={
              isCollapsed ? 'Expand navigation sidebar' : 'Collapse navigation sidebar'
            }
            style={({ pressed }) => [
              styles.toggleButton,
              hoveredKey === 'toggle' ? styles.toggleButtonHover : null,
              pressed ? styles.navButtonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Menu size={18} color={Colors.forestGreen} strokeWidth={2} />
          </Pressable>

          {Platform.OS === 'web' && isCollapsed && hoveredKey === 'toggle' ? (
            <View
              style={[styles.tooltipPill, styles.toggleTooltipPill, Shadows.subtle]}
              pointerEvents="none"
              accessibilityElementsHidden>
              <Text style={styles.tooltipText}>Expand sidebar</Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Primary navigation */}
      <View style={styles.primaryGroup}>
        {!isCollapsed ? <Text style={styles.groupHeading}>SANCTUARY</Text> : null}
        <View style={styles.navList}>{PRIMARY_NAV_ITEMS.map(renderItem)}</View>
      </View>

      {/* Bottom utility navigation */}
      <View style={styles.utilitySection}>
        <View style={styles.utilityDivider} />
        {!isCollapsed ? <Text style={styles.groupHeading}>ACCOUNT</Text> : null}
        <View style={styles.navList}>{UTILITY_NAV_ITEMS.map(renderItem)}</View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    height: '100%',
    backgroundColor: Colors.sidebarSurface,
    borderRightWidth: 1,
    borderRightColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md + 2,
    paddingTop: Spacing.lg + 2,
    paddingBottom: Spacing.xl,
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  sidebarWebLayer: {
    zIndex: 30,
    overflow: 'visible',
  },
  brandArea: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingLeft: Spacing.sm,
    paddingRight: Spacing.xs,
    paddingBottom: Spacing.base,
    marginBottom: Spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  brandAreaCollapsed: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    paddingLeft: 0,
    paddingRight: 0,
  },
  toggleButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm + 2,
    backgroundColor: Colors.whiteTranslucent,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleButtonHover: {
    backgroundColor: Colors.peachSoft,
    borderColor: Colors.borderHover,
  },
  toggleTooltipPill: {
    left: 52,
    top: 3,
  },
  primaryGroup: {
    flex: 1,
    gap: Spacing.sm,
  },
  groupHeading: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.textMuted,
    paddingHorizontal: Spacing.md,
    marginBottom: 2,
  },
  navList: {
    gap: Spacing.xs + 2,
  },
  utilitySection: {
    gap: Spacing.sm + 2,
    paddingTop: Spacing.sm,
  },
  utilityDivider: {
    height: 1,
    backgroundColor: Colors.dividerStrong,
    marginHorizontal: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  itemWrapper: {
    position: 'relative',
  },
  navButton: {
    minHeight: 46,
    borderRadius: Radii.input,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  navButtonExpanded: {
    paddingHorizontal: Spacing.md + 2,
    gap: Spacing.md,
  },
  navButtonCollapsed: {
    width: 48,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  navButtonActive: {
    backgroundColor: Colors.forestGreen,
  },
  navButtonHover: {
    backgroundColor: Colors.peachSoft,
  },
  navButtonLogoutHover: {
    backgroundColor: Colors.logoutHoverSurface,
  },
  navButtonPressed: {
    opacity: 0.88,
  },
  iconSlot: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    flex: 1,
    ...DashboardTypography.navigation,
    color: Colors.textSecondary,
  },
  navLabelActive: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.white,
  },
  navLabelHover: {
    color: Colors.forestGreen,
  },
  navLabelLogoutHover: {
    color: Colors.terracottaAccessible,
  },
  tooltipPill: {
    position: 'absolute',
    left: SIDEBAR_COLLAPSED_WIDTH - Spacing.md + 2,
    top: 7,
    backgroundColor: Colors.deepGreen,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    zIndex: 60,
  },
  tooltipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.white,
    whiteSpace: 'nowrap',
  } as object,
  webPointer: {
    cursor: 'pointer',
  },
});
