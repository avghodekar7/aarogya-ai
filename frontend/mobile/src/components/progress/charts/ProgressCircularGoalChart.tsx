import { Target } from 'lucide-react-native';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

interface ProgressCircularGoalChartProps {
  eyebrow: string;
  title: string;
  targetValue: number | null;
  recordedValue: number | null;
  unit: string;
  accentColor?: string;
  trackColor?: string;
  surfaceColor?: string;
  emptyTitle: string;
  emptyDescription: string;
}

export function ProgressCircularGoalChart({
  eyebrow,
  title,
  targetValue,
  recordedValue,
  unit,
  accentColor = Colors.forestGreen,
  trackColor = Colors.sageSoft,
  surfaceColor = Colors.white,
  emptyTitle,
  emptyDescription,
}: ProgressCircularGoalChartProps) {
  const hasValidGoalData =
    targetValue !== null && targetValue > 0 && recordedValue !== null && recordedValue >= 0;

  const size = 128;
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const pct = hasValidGoalData
    ? Math.min(100, Math.round((recordedValue / targetValue) * 100))
    : null;
  const dashOffset =
    pct !== null ? circumference * (1 - pct / 100) : circumference;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: surfaceColor },
        Platform.OS === 'web' ? Shadows.subtle : null,
      ]}>
      <View style={styles.header}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: accentColor }]}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.bodyRow}>
        <View style={styles.ringWrap}>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={trackColor}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {hasValidGoalData && pct !== null ? (
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={accentColor}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            ) : null}
          </Svg>

          <View style={styles.ringCenter}>
            {hasValidGoalData && pct !== null ? (
              <>
                <Text style={styles.pctValue}>{pct}%</Text>
                <Text style={styles.pctSub}>
                  {recordedValue}/{targetValue} {unit}
                </Text>
              </>
            ) : (
              <>
                <Target size={20} color={accentColor} strokeWidth={1.9} />
                <Text style={styles.awaitingText}>No target</Text>
              </>
            )}
          </View>
        </View>

        <View style={styles.copyCol}>
          {hasValidGoalData ? (
            <>
              <Text style={styles.statusTitle}>Active Goal Progress</Text>
              <Text style={styles.statusBody}>
                Recorded {recordedValue} of {targetValue} {unit} toward your configured goal target.
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.statusTitle}>{emptyTitle}</Text>
              <Text style={styles.statusBody}>{emptyDescription}</Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  header: {
    gap: 2,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
  },
  title: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 23,
    color: Colors.deepCharcoal,
  },
  bodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  ringWrap: {
    width: 128,
    height: 128,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: 10,
  },
  pctValue: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 26,
    color: Colors.deepGreen,
  },
  pctSub: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  awaitingText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textSecondary,
  },
  copyCol: {
    flex: 1,
    minWidth: 180,
    gap: 4,
  },
  statusTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.deepCharcoal,
  },
  statusBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
});
