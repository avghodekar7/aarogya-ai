import { BarChart3 } from 'lucide-react-native';
import React, { useState } from 'react';
import { type LayoutChangeEvent, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { ProgressBarDatum, ProgressTimeframe } from '@/types/progress';

interface ProgressBarChartProps {
  eyebrow: string;
  title: string;
  unitLabel: string;
  bars: readonly ProgressBarDatum[];
  primaryColor?: string;
  secondaryColor?: string;
  surfaceColor?: string;
  legendItems: readonly { label: string; color: string }[];
  emptyTitle: string;
  emptyDescription: string;
}

const TIMEFRAMES: readonly { id: ProgressTimeframe; label: string }[] = [
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: '90d', label: '90D' },
];

export function ProgressBarChart({
  eyebrow,
  title,
  unitLabel,
  bars,
  primaryColor = Colors.forestGreen,
  secondaryColor = Colors.mutedGold,
  surfaceColor = Colors.white,
  legendItems,
  emptyTitle,
  emptyDescription,
}: ProgressBarChartProps) {
  const [timeframe, setTimeframe] = useState<ProgressTimeframe>('7d');
  const [chartWidth, setChartWidth] = useState(320);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = Math.floor(e.nativeEvent.layout.width);
    if (w > 120) setChartWidth(w);
  };

  const hasData = bars.length > 0;
  const chartHeight = 160;
  const padX = 14;
  const padY = 14;
  const innerW = Math.max(120, chartWidth - padX * 2);
  const innerH = chartHeight - padY * 2;
  const maxVal = hasData
    ? Math.max(...bars.flatMap((b) => [b.value, b.secondaryValue ?? 0]), 1)
    : 1;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: surfaceColor },
        Platform.OS === 'web' ? Shadows.subtle : null,
      ]}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          {eyebrow ? <Text style={[styles.eyebrow, { color: primaryColor }]}>{eyebrow}</Text> : null}
          <Text style={styles.title}>{title}</Text>
        </View>

        <View style={styles.tfGroup}>
          {TIMEFRAMES.map((tf) => {
            const active = timeframe === tf.id;
            return (
              <Pressable
                key={tf.id}
                onPress={() => {
                  setTimeframe(tf.id);
                  setSelectedIdx(null);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.tfPill,
                  active ? { backgroundColor: primaryColor, borderColor: primaryColor } : null,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={[styles.tfText, active ? styles.tfTextActive : null]}>
                  {tf.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.legendRow}>
        {legendItems.map((item) => (
          <View key={item.label} style={styles.legendItem}>
            <View style={[styles.legendSwatch, { backgroundColor: item.color }]} />
            <Text style={styles.legendLabel}>{item.label}</Text>
          </View>
        ))}
        <Text style={styles.unitTag}>{unitLabel}</Text>
      </View>

      <View onLayout={handleLayout} style={styles.stageWrap}>
        {hasData ? (
          <View style={styles.canvasWrap}>
            {selectedIdx !== null && bars[selectedIdx] ? (
              <View style={styles.tooltipBanner}>
                <Text style={styles.tooltipText}>
                  {bars[selectedIdx].label}: {bars[selectedIdx].value} {unitLabel}
                  {bars[selectedIdx].secondaryValue !== undefined
                    ? ` · ${bars[selectedIdx].secondaryValue}`
                    : ''}
                  {bars[selectedIdx].detail ? ` (${bars[selectedIdx].detail})` : ''}
                </Text>
              </View>
            ) : null}

            <Svg width={chartWidth} height={chartHeight}>
              {[0.33, 0.66, 1].map((ratio) => {
                const y = padY + innerH * (1 - ratio);
                return (
                  <Line
                    key={ratio}
                    x1={padX}
                    y1={y}
                    x2={chartWidth - padX}
                    y2={y}
                    stroke={Colors.borderSubtle}
                    strokeDasharray="4 4"
                    strokeWidth={1}
                  />
                );
              })}

              {bars.map((bar, idx) => {
                const slotW = innerW / bars.length;
                const hasPair = bar.secondaryValue !== undefined;
                const barW = Math.min(hasPair ? 14 : 24, slotW * (hasPair ? 0.32 : 0.5));
                const centerX = padX + slotW * idx + slotW / 2;
                const h1 = Math.max(4, (bar.value / maxVal) * innerH);
                const y1 = padY + innerH - h1;

                return (
                  <React.Fragment key={`${bar.label}-${idx}`}>
                    <Rect
                      x={hasPair ? centerX - barW - 2 : centerX - barW / 2}
                      y={y1}
                      width={barW}
                      height={h1}
                      rx={5}
                      fill={primaryColor}
                      opacity={selectedIdx === null || selectedIdx === idx ? 1 : 0.45}
                      onPress={() => setSelectedIdx(idx)}
                    />
                    {hasPair ? (
                      <Rect
                        x={centerX + 2}
                        y={
                          padY +
                          innerH -
                          Math.max(4, ((bar.secondaryValue ?? 0) / maxVal) * innerH)
                        }
                        width={barW}
                        height={Math.max(4, ((bar.secondaryValue ?? 0) / maxVal) * innerH)}
                        rx={5}
                        fill={secondaryColor}
                        opacity={selectedIdx === null || selectedIdx === idx ? 1 : 0.45}
                        onPress={() => setSelectedIdx(idx)}
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </Svg>

            <View style={styles.xAxisRow}>
              {bars.map((b, idx) => (
                <Pressable key={`${b.label}-${idx}`} onPress={() => setSelectedIdx(idx)}>
                  <Text style={styles.xAxisLabel}>{b.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.emptyStage}>
            <View style={styles.emptyCopyRow}>
              <View style={styles.emptyBadge}>
                <BarChart3 size={16} color={primaryColor} strokeWidth={1.9} />
              </View>
              <View style={styles.emptyTextCol}>
                <Text style={styles.emptyTitle}>
                  {emptyTitle} ({timeframe.toUpperCase()})
                </Text>
                {emptyDescription ? (
                  <Text style={styles.emptyDescription}>{emptyDescription}</Text>
                ) : null}
              </View>
            </View>
          </View>
        )}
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
    gap: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  titleBlock: {
    flex: 1,
    minWidth: 160,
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
  tfGroup: {
    flexDirection: 'row',
    gap: 5,
  },
  tfPill: {
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  tfText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textSecondary,
  },
  tfTextActive: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendSwatch: {
    width: 10,
    height: 10,
    borderRadius: 3,
  },
  legendLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  unitTag: {
    marginLeft: 'auto',
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textMuted,
  },
  stageWrap: {
    width: '100%',
  },
  canvasWrap: {
    gap: Spacing.xs,
  },
  tooltipBanner: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.deepGreen,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 4,
  },
  tooltipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.white,
  },
  xAxisRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  xAxisLabel: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textMuted,
  },
  emptyStage: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md + 2,
    gap: Spacing.sm + 2,
  },
  emptyCopyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
  },
  emptyBadge: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTextCol: {
    flex: 1,
    gap: 3,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  emptyDescription: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
