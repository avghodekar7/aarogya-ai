import { ArrowRight } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { YogaPoseMedia } from '@/components/yoga/YogaPoseMedia';

import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';
import { formatYogaDifficultyLabel, getYogaDifficultySurface } from '@/utils/yogaHelpers';

interface YogaPoseCardProps {
  pose: YogaPoseCatalogItem;
  cardStyle?: ViewStyle;
  imageHeight?: number;
  onPress: (pose: YogaPoseCatalogItem) => void;
}

export function YogaPoseCard({
  pose,
  cardStyle,
  imageHeight = 196,
  onPress,
}: YogaPoseCardProps) {
  const difficultyLabel = formatYogaDifficultyLabel(pose.level);
  const badgeSurface = getYogaDifficultySurface(pose.level);

  return (
    <Pressable
      onPress={() => onPress(pose)}
      accessibilityRole="button"
      accessibilityLabel={`${pose.englishName}, ${pose.sanskritName}, ${difficultyLabel}`}
      style={({ pressed }) => [
        styles.card,
        Shadows.subtle,
        cardStyle,
        pressed ? styles.cardPressed : null,
        Platform.OS === 'web' ? (styles.webPointer as object) : null,
      ]}>
      <View style={[styles.mediaFrame, { height: imageHeight }]}>
        <YogaPoseMedia
          image={pose.image}
          imagePosition={pose.imagePosition}
          accessibilityLabel={pose.accessibilityLabel}
          imageStyle={styles.mediaImage}
        />
      </View>

      <View style={styles.body}>
        <View style={styles.titleBlock}>
          <Text style={styles.englishName} numberOfLines={1}>
            {pose.englishName}
          </Text>
          <Text style={styles.sanskritName} numberOfLines={1}>
            {pose.sanskritName}
          </Text>
        </View>

        <View style={styles.footerRow}>
          <View style={[styles.levelBadge, { backgroundColor: badgeSurface }]}>
            <Text style={styles.levelBadgeText}>{difficultyLabel}</Text>
          </View>
          <View style={styles.arrowCircle}>
            <ArrowRight size={14} color={Colors.forestGreen} strokeWidth={2} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.card,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.88,
  },
  mediaFrame: {
    width: '100%',
    backgroundColor: Colors.warmSand,
    overflow: 'hidden',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  body: {
    paddingHorizontal: Spacing.base + 2,
    paddingVertical: Spacing.base,
    gap: Spacing.sm + 4,
    justifyContent: 'space-between',
  },
  titleBlock: {
    gap: 2,
  },
  englishName: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  sanskritName: {
    fontFamily: FontFamilies.editorialItalic,
    fontSize: 18,
    lineHeight: 23,
    color: Colors.forestGreen,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  levelBadge: {
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  levelBadgeText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.forestGreen,
  },
  arrowCircle: {
    width: 28,
    height: 28,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webPointer: {
    cursor: 'pointer',
  },
});
