import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Colors, FontFamilies, Spacing } from '@/theme/tokens';

interface AarogyaWordmarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  compact?: boolean;
}

export function AarogyaWordmark({
  variant = 'dark',
  size = 'md',
  compact = false,
}: AarogyaWordmarkProps) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? Colors.white : Colors.forestGreen;
  const dotAccentColor = isLight ? Colors.mutedGold : Colors.terracotta;
  const suffixColor = isLight ? Colors.mutedGold : Colors.forestGreen;
  const markSize = size === 'sm' ? 28 : 34;

  return (
    <View style={styles.container} accessible accessibilityLabel="Aarogya AI">
      <View style={[styles.markBox, { width: markSize, height: markSize }]}>
        <Svg width={markSize} height={markSize} viewBox="0 0 36 36" fill="none">
          <Circle
            cx={18}
            cy={18}
            r={16.25}
            stroke={primaryColor}
            strokeOpacity={isLight ? 0.35 : 0.2}
            strokeWidth={1.2}
          />
          <Path
            d="M18 8.5C15.2 12.2 14.3 15.8 18 22.8C21.7 15.8 20.8 12.2 18 8.5Z"
            stroke={primaryColor}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M18 22.8C13.6 22.1 10.6 19.4 9.5 14.8C13.1 15.3 15.7 17.6 18 22.8Z"
            stroke={primaryColor}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M18 22.8C22.4 22.1 25.4 19.4 26.5 14.8C22.9 15.3 20.3 17.6 18 22.8Z"
            stroke={primaryColor}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle cx={18} cy={26.2} r={1.6} fill={dotAccentColor} />
        </Svg>
      </View>

      {!compact ? (
        <View style={styles.titleRow}>
          <Text
            style={[
              styles.brandName,
              size === 'sm' ? styles.brandNameSm : styles.brandNameMd,
              { color: primaryColor },
            ]}>
            Aarogya
          </Text>
          <Text
            style={[
              styles.brandSuffix,
              size === 'sm' ? styles.brandNameSm : styles.brandNameMd,
              { color: suffixColor },
            ]}>
            AI
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  markBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  brandName: {
    fontFamily: FontFamilies.headingBold,
    letterSpacing: -0.5,
  },
  brandSuffix: {
    fontFamily: FontFamilies.headingMedium,
    letterSpacing: 0.2,
  },
  brandNameSm: {
    fontSize: 19,
    lineHeight: 23,
  },
  brandNameMd: {
    fontSize: 22,
    lineHeight: 27,
  },
});
