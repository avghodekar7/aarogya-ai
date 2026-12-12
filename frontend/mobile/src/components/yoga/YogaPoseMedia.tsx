import { Image, type ImageSource } from 'expo-image';
import { Flower2 } from 'lucide-react-native';
import React from 'react';
import { type ImageSourcePropType, type ImageStyle, type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { Colors, FontFamilies } from '@/theme/tokens';

interface YogaPoseMediaProps {
  image: ImageSourcePropType | null;
  imagePosition?: 'top' | 'center' | 'bottom';
  accessibilityLabel: string;
  imageStyle?: StyleProp<ImageStyle>;
  placeholderStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

/**
 * Renders a verified yoga pose photograph or a restrained brand-aligned placeholder
 * when a pose image is flagged for replacement rather than showing an inaccurate asana.
 */
export function YogaPoseMedia({
  image,
  imagePosition = 'top',
  accessibilityLabel,
  imageStyle,
  placeholderStyle,
  compact = false,
}: YogaPoseMediaProps) {
  if (image) {
    return (
      <Image
        source={image as ImageSource}
        contentFit="cover"
        contentPosition={imagePosition}
        style={[styles.image, imageStyle]}
        accessibilityLabel={accessibilityLabel}
      />
    );
  }

  return (
    <View
      style={[styles.placeholder, compact ? styles.placeholderCompact : null, placeholderStyle]}
      accessibilityLabel={accessibilityLabel}
    >
      <View style={[styles.iconBadge, compact ? styles.iconBadgeCompact : null]}>
        <Flower2
          size={compact ? 16 : 22}
          color={Colors.forestGreen}
          strokeWidth={1.8}
        />
      </View>
      {!compact ? (
        <Text style={styles.placeholderLabel}>Pose photo pending</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
  },
  placeholderCompact: {
    padding: 4,
    gap: 0,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeCompact: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  placeholderLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.forestGreen,
    textAlign: 'center',
  },
});
