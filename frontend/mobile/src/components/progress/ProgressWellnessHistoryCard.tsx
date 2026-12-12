import { Activity, ArrowRight, Droplets, Leaf, Moon, Utensils, Wind } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { BackendWellnessSummary } from '@/types/wellness';

interface ProgressWellnessHistoryCardProps {
  wellnessSummary: BackendWellnessSummary;
  onOpenWellness: () => void;
}

export function ProgressWellnessHistoryCard({
  wellnessSummary,
  onOpenWellness,
}: ProgressWellnessHistoryCardProps) {
  const rows = [
    {
      key: 'hydration',
      title: 'Hydration',
      value:
        wellnessSummary.todayHydrationMl !== null
          ? `${wellnessSummary.todayHydrationMl} ml recorded`
          : 'No hydration logs yet',
      icon: <Droplets size={16} color={Colors.aquaAccessible} strokeWidth={1.9} />,
      iconBg: Colors.aquaSoft,
    },
    {
      key: 'sleep',
      title: 'Sleep',
      value:
        wellnessSummary.lastSleepDurationMinutes !== null
          ? `${Math.floor(wellnessSummary.lastSleepDurationMinutes / 60)}h ${
              wellnessSummary.lastSleepDurationMinutes % 60
            }m recorded`
          : 'No sleep logs yet',
      icon: <Moon size={16} color={Colors.lavenderAccessible} strokeWidth={1.9} />,
      iconBg: Colors.lavenderSoft,
    },
    {
      key: 'activity',
      title: 'Physical Activity',
      value:
        wellnessSummary.todayActivityMinutes !== null
          ? `${wellnessSummary.todayActivityMinutes} min recorded`
          : 'No activity logs yet',
      icon: <Activity size={16} color={Colors.terracottaAccessible} strokeWidth={1.9} />,
      iconBg: Colors.peachSoft,
    },
    {
      key: 'nutrition',
      title: 'Nutrition',
      value: wellnessSummary.nutritionTargetsConfigured
        ? 'Connected to nutrition targets'
        : 'Awaiting diet sync',
      icon: <Utensils size={16} color={Colors.forestGreen} strokeWidth={1.9} />,
      iconBg: Colors.goldSoft,
    },
    {
      key: 'mindfulness',
      title: 'Mindfulness',
      value:
        wellnessSummary.mindfulnessMinutesThisWeek !== null
          ? `${wellnessSummary.mindfulnessMinutesThisWeek} min this week`
          : 'No mindfulness logs yet',
      icon: <Wind size={16} color={Colors.forestGreen} strokeWidth={1.9} />,
      iconBg: Colors.sageSoft,
    },
  ] as const;

  return (
    <View style={[styles.card, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.headerRow}>
        <View style={styles.titleCluster}>
          <View style={styles.headerIconBox}>
            <Leaf size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
          </View>
          <View style={styles.titleCopy}>
            <Text style={styles.heading}>Daily Wellness History</Text>
          </View>
        </View>
      </View>

      <View style={styles.rowsList}>
        {rows.map((row) => (
          <View key={row.key} style={styles.rowItem}>
            <View style={[styles.rowIcon, { backgroundColor: row.iconBg }]}>{row.icon}</View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowValue}>{row.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <Pressable
        onPress={onOpenWellness}
        accessibilityRole="button"
        accessibilityLabel="Open Wellness module"
        style={({ pressed }) => [
          styles.linkButton,
          pressed ? styles.pressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Text style={styles.linkButtonLabel}>Open Wellness Workspace</Text>
        <ArrowRight size={15} color={Colors.forestGreen} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FCF6F1',
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(159, 92, 61, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 4,
  },
  headerIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCopy: {
    gap: 2,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    color: Colors.terracottaAccessible,
  },
  heading: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  subtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  rowsList: {
    gap: Spacing.sm,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.dividerHairline,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  rowValue: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  linkButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.button,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 3,
  },
  linkButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
