import { Bell, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { AarogyaWordmark } from '@/components/brand/AarogyaWordmark';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

interface DashboardHeaderProps {
  isDesktop: boolean;
  greetingPrefix: string;
  currentDate: string;
  onNotificationsPress: () => void;
  onAvatarPress: () => void;
}

export function DashboardHeader({
  isDesktop,
  greetingPrefix,
  currentDate,
  onNotificationsPress,
  onAvatarPress,
}: DashboardHeaderProps) {
  const [hoveredBtn, setHoveredBtn] = useState<'bell' | 'avatar' | null>(null);

  return (
    <View style={styles.header}>
      <View style={[styles.innerRow, isDesktop ? styles.innerRowDesktop : styles.innerRowMobile]}>
        {/* Left cluster */}
        {isDesktop ? (
          <View style={styles.desktopLeftCluster}>
            <View style={styles.headerContext}>
              <Text style={styles.headerGreeting}>{greetingPrefix}</Text>
              <View style={styles.accentDivider} />
              <Text style={styles.headerDate} numberOfLines={1}>
                {currentDate}
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.mobileLeftCluster}>
            <AarogyaWordmark size="sm" />
          </View>
        )}

        {/* Right cluster */}
        <View style={styles.rightCluster}>
          <Pressable
            onPress={onNotificationsPress}
            onHoverIn={() => setHoveredBtn('bell')}
            onHoverOut={() => setHoveredBtn((cur) => (cur === 'bell' ? null : cur))}
            hitSlop={isDesktop ? undefined : 4}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            style={({ pressed }) => [
              styles.iconButton,
              !isDesktop ? styles.compactActionSize : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
              hoveredBtn === 'bell' ? styles.iconButtonHover : null,
              pressed ? styles.buttonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Bell size={isDesktop ? 18 : 17} color={Colors.forestGreen} strokeWidth={1.9} />
          </Pressable>

          <Pressable
            onPress={onAvatarPress}
            onHoverIn={() => setHoveredBtn('avatar')}
            onHoverOut={() => setHoveredBtn((cur) => (cur === 'avatar' ? null : cur))}
            hitSlop={isDesktop ? undefined : 4}
            accessibilityRole="button"
            accessibilityLabel="User profile"
            style={({ pressed }) => [
              styles.avatarButton,
              !isDesktop ? styles.compactActionSize : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
              hoveredBtn === 'avatar' ? styles.avatarButtonHover : null,
              pressed ? styles.buttonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <User size={isDesktop ? 18 : 17} color={Colors.forestGreen} strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    backgroundColor: Colors.warmAlabaster,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  innerRow: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  innerRowDesktop: {
    minHeight: 74,
    paddingHorizontal: Spacing.xxl,
  },
  innerRowMobile: {
    minHeight: 54,
    paddingHorizontal: Spacing.lg,
  },
  desktopLeftCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base + 2,
    flex: 1,
    minWidth: 0,
  },
  mobileLeftCluster: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerContext: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flexShrink: 1,
  },
  headerGreeting: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  accentDivider: {
    width: 4,
    height: 4,
    borderRadius: Radii.pill,
    backgroundColor: Colors.terracotta,
  },
  headerDate: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
    flexShrink: 1,
  },
  rightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: Radii.input,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonHover: {
    backgroundColor: Colors.peachSoft,
    borderColor: Colors.apricotPeach,
  },
  avatarButton: {
    width: 42,
    height: 42,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
    borderWidth: 1.5,
    borderColor: Colors.apricotPeach,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  compactActionSize: {
    width: 38,
    height: 38,
  },
  avatarButtonHover: {
    borderColor: Colors.terracottaAccessible,
    backgroundColor: Colors.peachHover,
  },
  buttonPressed: {
    opacity: 0.78,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
