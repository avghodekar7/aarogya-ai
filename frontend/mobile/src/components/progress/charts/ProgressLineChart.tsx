import { TrendingUp } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { type LayoutChangeEvent, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient as SvgLinearGradient,
  Path,
  Polyline,
  Stop,
} from 'react-native-svg';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { ProgressSeries, ProgressTimeframe } from '@/types/progress';

interface ProgressLineChartProps {
  eyebrow: string;
  title: string;
  unitLabel: string;
  series: readonly ProgressSeries[];
  surfaceColor?: string;
  accentColor?: string;
  emptyTitle: string;
  emptyDescription: string;
  showTimeframe?: boolean;
}

const TIMEFRAMES: readonly { id: ProgressTimeframe; label: string }[] = [
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: '90d', label: '90D' },
];

export function ProgressLineChart({
  eyebrow,
  title,
  unitLabel,
  series,
  surfaceColor = Colors.white,
  accentColor = Colors.forestGreen,
  emptyTitle,
  emptyDescription,
  showTimeframe = true,
}: ProgressLineChartProps) {
  const [timeframe, setTimeframe] = useState<ProgressTimeframe>('7d');
  const [chartWidth, setChartWidth] = useState(320);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const hasData = useMemo(() => series.some((s) => s.points.length > 0), [series]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = Math.floor(e.nativeEvent.layout.width);
    if (w > 120) setChartWidth(w);
  };

  const chartHeight = 168;
  const padX = 16;
  const padY = 18;
  const innerW = Math.max(120, chartWidth - padX * 2);
  const innerH = chartHeight - padY * 2;

  const allValues = series.flatMap((s) => s.points.map((p) => p.value));
  const maxVal = allValues.length > 0 ? Math.max(...allValues, 1) : 1;
  const primaryPoints = series[0]?.points ?? [];

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: surfaceColor },
        Platform.OS === 'web' ? Shadows.subtle : null,
      ]}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          {eyebrow ? <Text style={[styles.eyebrow, { color: accentColor }]}>{eyebrow}</Text> : null}
          <Text style={styles.title}>{title}</Text>
        </View>

        {showTimeframe ? (
          <View style={styles.tfGroup}>
            {TIMEFRAMES.map((tf) => {
              const active = timeframe === tf.id;
              return (
                <Pressable
                  key={tf.id}
                  onPress={() => {
                    setTimeframe(tf.id);
                    setSelectedIndex(null);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={({ pressed }) => [
                    styles.tfPill,
                    active ? { backgroundColor: accentColor, borderColor: accentColor } : null,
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
        ) : null}
      </View>

      {/* Legend */}
      <View style={styles.legendRow}>
        {series.map((s) => (
          <View key={s.id} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: s.color }]} />
            <Text style={styles.legendLabel}>{s.label}</Text>
          </View>
        ))}
        <Text style={styles.unitTag}>{unitLabel}</Text>
      </View>

      {/* Chart Area */}
      <View onLayout={handleLayout} style={styles.stageWrap}>
        {hasData ? (
          <View style={styles.chartCanvasWrap}>
            {selectedIndex !== null && primaryPoints[selectedIndex] ? (
              <View style={styles.tooltipBanner}>
                <Text style={styles.tooltipText}>
                  {primaryPoints[selectedIndex].label}:{' '}
                  {series
                    .map((s) =>
                      s.points[selectedIndex]
                        ? `${s.label} ${s.points[selectedIndex].value}`
                        : null
                    )
                    .filter(Boolean)
                    .join(' · ')}{' '}
                  {unitLabel}
                </Text>
              </View>
            ) : null}

            <Svg width={chartWidth} height={chartHeight}>
              <Defs>
                <SvgLinearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor={accentColor} stopOpacity="0.22" />
                  <Stop offset="100%" stopColor={accentColor} stopOpacity="0.02" />
                </SvgLinearGradient>
              </Defs>

              {[0.25, 0.5, 0.75, 1].map((ratio) => {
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

              {series.map((s, sIdx) => {
                if (s.points.length === 0) return null;
                const coords = s.points.map((pt, idx) => {
                  const x =
                    s.points.length === 1
                      ? padX + innerW / 2
                      : padX + (idx / (s.points.length - 1)) * innerW;
                  const y = padY + innerH - (pt.value / maxVal) * innerH;
                  return { x, y };
                });

                const polyPoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
                const areaPath =
                  sIdx === 0 && coords.length > 1
                    ? `M ${coords[0].x} ${padY + innerH} L ${coords
                        .map((c) => `${c.x} ${c.y}`)
                        .join(' L ')} L ${coords[coords.length - 1].x} ${padY + innerH} Z`
                    : null;

                return (
                  <React.Fragment key={s.id}>
                    {areaPath ? <Path d={areaPath} fill={`url(#grad-${title})`} /> : null}
                    <Polyline
                      points={polyPoints}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {coords.map((c, idx) => (
                      <Circle
                        key={`${s.id}-${idx}`}
                        cx={c.x}
                        cy={c.y}
                        r={selectedIndex === idx ? 5.5 : 3.8}
                        fill={Colors.white}
                        stroke={s.color}
                        strokeWidth={2.2}
                        onPress={() => setSelectedIndex(idx)}
                      />
                    ))}
                  </React.Fragment>
                );
              })}
            </Svg>

            <View style={styles.xAxisRow}>
              {primaryPoints.map((pt, idx) => (
                <Pressable key={`${pt.label}-${idx}`} onPress={() => setSelectedIndex(idx)}>
                  <Text
                    style={[
                      styles.xAxisLabel,
                      selectedIndex === idx ? { color: accentColor, fontFamily: FontFamilies.bodySemiBold } : null,
                    ]}>
                    {pt.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.emptyStage}>
            <View style={styles.emptyCopyRow}>
              <View style={[styles.emptyBadge, { backgroundColor: Colors.white }]}>
                <TrendingUp size={16} color={accentColor} strokeWidth={1.9} />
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
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: Radii.pill,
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
  chartCanvasWrap: {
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
    justifyContent: 'space-between',
    paddingHorizontal: 10,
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
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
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
