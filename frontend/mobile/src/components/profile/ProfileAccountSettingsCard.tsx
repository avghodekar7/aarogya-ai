import {
  Bell,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Info,
  Lock,
  LogOut,
  UserCog,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  BRAND_TAGLINE,
  Colors,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { AccountSettingsKey } from '@/types/profile';

interface ProfileAccountSettingsCardProps {
  onOpenPersonalInfo: () => void;
  onOpenOnboarding: () => void;
  onLogoutPress: () => void;
}

type ExpandableSettingsKey = Exclude<AccountSettingsKey, 'personal_information' | 'logout'>;

interface SettingsRowSpec {
  key: AccountSettingsKey;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  badgeText?: string;
}

export function ProfileAccountSettingsCard({
  onOpenPersonalInfo,
  onOpenOnboarding,
  onLogoutPress,
}: ProfileAccountSettingsCardProps) {
  const [expandedKey, setExpandedKey] = useState<ExpandableSettingsKey | null>(null);

  const toggleExpand = (key: ExpandableSettingsKey) => {
    setExpandedKey((cur) => (cur === key ? null : key));
  };

  const rows: readonly SettingsRowSpec[] = [
    {
      key: 'personal_information',
      title: 'Personal Information',
      subtitle: 'Edit session name, date of birth, and body metrics',
      icon: <UserCog size={18} color={Colors.forestGreen} strokeWidth={1.9} />,
    },
    {
      key: 'privacy',
      title: 'Privacy',
      subtitle: 'Camera handling and backend data controls',
      icon: <Lock size={18} color={Colors.forestGreen} strokeWidth={1.9} />,
      badgeText: 'Backend pending',
    },
    {
      key: 'notifications',
      title: 'Notifications',
      subtitle: 'Practice reminders and wellness alerts',
      icon: <Bell size={18} color={Colors.forestGreen} strokeWidth={1.9} />,
      badgeText: 'Unavailable',
    },
    {
      key: 'help_support',
      title: 'Help and Support',
      subtitle: 'Guidance and onboarding setup access',
      icon: <CircleHelp size={18} color={Colors.forestGreen} strokeWidth={1.9} />,
    },
    {
      key: 'about',
      title: 'About Aarogya AI',
      subtitle: 'Platform philosophy and current build status',
      icon: <Info size={18} color={Colors.forestGreen} strokeWidth={1.9} />,
    },
  ];

  const renderExpandedContent = (key: ExpandableSettingsKey) => {
    switch (key) {
      case 'privacy':
        return (
          <View style={styles.expandedPanel}>
            <Text style={styles.expandedText}>
              Live camera feeds in AI Pose Correction are used strictly for on-screen posture
              guidance in this frontend build. Account data export, consent persistence, and
              deletion requests will connect when the FastAPI privacy endpoints are integrated.
            </Text>
          </View>
        );
      case 'notifications':
        return (
          <View style={styles.expandedPanel}>
            <Text style={styles.expandedText}>
              Push and email reminders are currently unavailable because backend notification
              scheduling is not connected yet. Preference toggles will activate once backend
              services are integrated.
            </Text>
          </View>
        );
      case 'help_support':
        return (
          <View style={styles.expandedPanel}>
            <Text style={styles.expandedText}>
              You can review or update your guided onboarding setup at any time. Direct support
              messaging and help-desk sync will be connected prior to backend release.
            </Text>
            <Pressable
              onPress={onOpenOnboarding}
              accessibilityRole="button"
              accessibilityLabel="Open onboarding setup"
              style={({ pressed }) => [
                styles.inlineActionButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <Text style={styles.inlineActionLabel}>Open Onboarding Setup</Text>
            </Pressable>
          </View>
        );
      case 'about':
        return (
          <View style={styles.expandedPanel}>
            <Text style={styles.aboutBrand}>Aarogya AI</Text>
            <Text style={styles.aboutTagline}>{BRAND_TAGLINE}</Text>
            <Text style={styles.expandedText}>
              Intelligent yoga alignment and holistic daily wellness built around your personal
              rhythm. This frontend build is prepared for backend integration without fabricated user
              records.
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={[styles.card, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.header}>
        <Text style={styles.heading}>Preferences & Account</Text>
      </View>

      <View style={styles.rowsList}>
        {rows.map((row) => {
          const isExpandable = row.key !== 'personal_information' && row.key !== 'logout';
          const isExpanded = isExpandable && expandedKey === row.key;

          return (
            <View key={row.key} style={styles.rowWrapper}>
              <Pressable
                onPress={() => {
                  if (row.key === 'personal_information') {
                    onOpenPersonalInfo();
                  } else if (isExpandable) {
                    toggleExpand(row.key as ExpandableSettingsKey);
                  }
                }}
                accessibilityRole="button"
                accessibilityLabel={row.title}
                style={({ pressed }) => [
                  styles.rowButton,
                  pressed ? styles.rowPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <View style={styles.rowIconBox}>{row.icon}</View>
                <View style={styles.rowCopy}>
                  <View style={styles.rowTitleLine}>
                    <Text style={styles.rowTitle}>{row.title}</Text>
                    {row.badgeText ? (
                      <View style={styles.pendingPill}>
                        <Text style={styles.pendingPillText}>{row.badgeText}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.rowSubtitle}>{row.subtitle}</Text>
                </View>
                {isExpanded ? (
                  <ChevronDown size={17} color={Colors.textMuted} strokeWidth={1.9} />
                ) : (
                  <ChevronRight size={17} color={Colors.textMuted} strokeWidth={1.9} />
                )}
              </Pressable>

              {isExpanded ? renderExpandedContent(row.key as ExpandableSettingsKey) : null}
            </View>
          );
        })}

        <Pressable
          onPress={onLogoutPress}
          accessibilityRole="button"
          accessibilityLabel="Logout"
          style={({ pressed }) => [
            styles.logoutRow,
            pressed ? styles.rowPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          <View style={styles.logoutIconBox}>
            <LogOut size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
          </View>
          <View style={styles.rowCopy}>
            <Text style={styles.logoutTitle}>Logout</Text>
            <Text style={styles.rowSubtitle}>
              Session sign-out activates once backend authentication is connected
            </Text>
          </View>
          <ChevronRight size={17} color={Colors.terracottaAccessible} strokeWidth={1.9} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  header: {
    gap: 4,
    paddingBottom: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    color: Colors.sage,
  },
  heading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 19,
    lineHeight: 25,
    color: Colors.deepCharcoal,
  },
  rowsList: {
    gap: Spacing.sm,
  },
  rowWrapper: {
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.dividerHairline,
    backgroundColor: Colors.creamSurface,
    overflow: 'hidden',
  },
  rowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  rowPressed: {
    opacity: 0.8,
  },
  rowIconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  rowTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.deepCharcoal,
  },
  pendingPill: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  pendingPillText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    color: Colors.textSecondary,
  },
  rowSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  expandedPanel: {
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    backgroundColor: Colors.warmAlabaster,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.sm + 2,
  },
  expandedText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  aboutBrand: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  aboutTagline: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.forestGreen,
  },
  inlineActionButton: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  inlineActionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.white,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(196, 125, 90, 0.25)',
    backgroundColor: Colors.logoutHoverSurface,
    marginTop: Spacing.xs,
  },
  logoutIconBox: {
    width: 36,
    height: 36,
    borderRadius: Radii.sm,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.terracottaAccessible,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
