import { Activity, Droplets, Moon, Wind } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { DailyWellnessRecord, WellnessMetricKey } from '@/types/dashboard';

export interface WellnessMetricSpec {
  key: WellnessMetricKey;
  label: string;
  emptyLabel: string;
  pendingMessage: string;
}

const WELLNESS_METRICS: readonly WellnessMetricSpec[] = [
  {
    key: 'activity',
    label: 'Activity',
    emptyLabel: 'Not recorded',
    pendingMessage:
      'Physical activity summaries will display real session data once backend tracking is integrated.',
  },
  {
    key: 'hydration',
    label: 'Hydration',
    emptyLabel: 'Not recorded',
    pendingMessage:
      'Daily water intake logs will appear here once the backend Hydration module is connected.',
  },
  {
    key: 'sleep',
    label: 'Sleep',
    emptyLabel: 'Not recorded',
    pendingMessage:
      'Sleep duration and recovery records will load once backend Sleep tracking is connected.',
  },
  {
    key: 'mindfulness',
    label: 'Mindfulness',
    emptyLabel: 'Not recorded',
    pendingMessage:
      'Breathwork and meditation minutes will sync here once mindfulness session logs are active.',
  },
];

function getMetricVisualTokens(key: WellnessMetricKey) {
  switch (key) {
    case 'activity':
      return { backgroundColor: Colors.sageSoft, iconColor: Colors.forestGreen };
    case 'hydration':
      return { backgroundColor: Colors.peachSoft, iconColor: Colors.terracottaAccessible };
    case 'sleep':
      return { backgroundColor: Colors.roseSoft, iconColor: Colors.roseAccessible };
    case 'mindfulness':
      return { backgroundColor: Colors.lavenderSoft, iconColor: Colors.lavenderAccessible };
  }
}

function renderWellnessIcon(key: WellnessMetricKey, color: string) {
  switch (key) {
    case 'activity':
      return <Activity size={18} color={color} strokeWidth={1.9} />;
    case 'hydration':
      return <Droplets size={18} color={color} strokeWidth={1.9} />;
    case 'sleep':
      return <Moon size={18} color={color} strokeWidth={1.9} />;
    case 'mindfulness':
      return <Wind size={18} color={color} strokeWidth={1.9} />;
  }
}

function formatMetricValue(key: WellnessMetricKey, record?: DailyWellnessRecord | null): string | null {
  if (!record) return null;
  switch (key) {
    case 'activity':
      return record.activityMinutes !== null ? `${record.activityMinutes} min` : null;
    case 'hydration':
      return record.hydrationMl !== null ? `${record.hydrationMl} ml` : null;
    case 'sleep':
      return record.sleepHours !== null ? `${record.sleepHours} hrs` : null;
    case 'mindfulness':
      return record.mindfulnessMinutes !== null ? `${record.mindfulnessMinutes} min` : null;
  }
}

interface DashboardDailyWellnessProps {
  record?: DailyWellnessRecord | null;
  onSelectMetric: (metric: WellnessMetricSpec) => void;
}

export function DashboardDailyWellness({
  record = null,
  onSelectMetric,
}: DashboardDailyWellnessProps) {
  const { isDesktop } = useResponsiveLayout();

  return (
    <View
      style={[styles.sheet, !isDesktop ? styles.sheetMobile : null, Shadows.subtle]}
      accessibilityLabel="Daily wellness">
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.heading}>Today&apos;s Balance</Text>
        </View>
        <Text style={styles.syncStatus}>Awaiting logs</Text>
      </View>

      <View style={[styles.grid, isDesktop ? styles.gridDesktop : styles.gridMobile]}>
        {WELLNESS_METRICS.map((item, idx) => {
          const recordedValue = formatMetricValue(item.key, record);
          const isLastDesktop = idx === WELLNESS_METRICS.length - 1;
          const isLeftColMobile = idx % 2 === 0;
          const isTopRowMobile = idx < 2;
          const badgeTokens = getMetricVisualTokens(item.key);

          return (
            <Pressable
              key={item.key}
              onPress={() => onSelectMetric(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.label}: ${recordedValue ?? item.emptyLabel}`}
              style={({ pressed }) => [
                styles.cell,
                isDesktop ? styles.cellDesktop : styles.cellMobile,
                isDesktop && !isLastDesktop ? styles.dividerRight : null,
                !isDesktop && isLeftColMobile ? styles.dividerRight : null,
                !isDesktop && isTopRowMobile ? styles.dividerBottom : null,
                pressed ? styles.cellPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={[styles.cellTopRow, !isDesktop ? styles.cellTopColumnMobile : null]}>
                <View
                  style={[
                    styles.iconBadge,
                    isDesktop ? styles.iconBadgeDesktop : null,
                    { backgroundColor: badgeTokens.backgroundColor },
                  ]}>
                  {renderWellnessIcon(item.key, badgeTokens.iconColor)}
                </View>
                <Text
                  numberOfLines={1}
                  style={[styles.cellLabel, !isDesktop ? styles.cellLabelMobile : null]}>
                  {item.label}
                </Text>
              </View>

              <Text style={recordedValue ? styles.recordedValue : styles.emptyDash}>
                {recordedValue ?? '—'}
              </Text>
              <Text style={styles.emptyCaption}>
                {recordedValue ? 'Recorded today' : item.emptyLabel}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.lg + 2,
    gap: Spacing.base,
  },
  sheetMobile: {
    paddingHorizontal: Spacing.base + 2,
    paddingVertical: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  titleBlock: {
    gap: 3,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.terracottaAccessible,
  },
  heading: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  syncStatus: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textMuted,
  },
  grid: {
    width: '100%',
  },
  gridDesktop: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  gridMobile: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    gap: 4,
    paddingVertical: Spacing.md,
  },
  cellDesktop: {
    flex: 1,
    paddingHorizontal: Spacing.sm + 2,
  },
  cellMobile: {
    width: '50%',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.base,
    minHeight: 118,
    justifyContent: 'space-between',
  },
  dividerRight: {
    borderRightWidth: 1,
    borderRightColor: Colors.dividerHairline,
  },
  dividerBottom: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.dividerHairline,
  },
  cellPressed: {
    backgroundColor: Colors.warmAlabaster,
  },
  cellTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  cellTopColumnMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeDesktop: {
    width: 30,
    height: 30,
  },
  cellLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  cellLabelMobile: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    flexShrink: 0,
  },
  recordedValue: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.forestGreen,
  },
  emptyDash: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.textMuted,
  },
  emptyCaption: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textMuted,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
