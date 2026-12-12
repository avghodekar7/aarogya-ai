import { Check } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

interface SelectableOptionCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  selected: boolean;
  onPress: () => void;
  variant?: 'tile' | 'row' | 'compact';
  selectionMode?: 'single' | 'multiple';
  style?: ViewStyle;
}

export function SelectableOptionCard({
  title,
  description,
  icon,
  selected,
  onPress,
  variant = 'row',
  selectionMode = 'single',
  style,
}: SelectableOptionCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isTile = variant === 'tile';
  const isCompact = variant === 'compact';
  const isMultiple = selectionMode === 'multiple';

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withTiming(0.985, { duration: 100 });
        }}
        onPressOut={() => {
          scale.value = withTiming(1, { duration: 130 });
        }}
        accessibilityRole={isMultiple ? 'checkbox' : 'radio'}
        accessibilityState={{ checked: selected }}
        accessibilityLabel={description ? `${title}. ${description}` : title}
        style={({ pressed }) => [
          styles.card,
          isTile ? styles.tileCard : isCompact ? styles.compactCard : styles.rowCard,
          selected ? [styles.cardSelected, Shadows.subtle] : styles.cardUnselected,
          pressed ? styles.cardPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        {isTile ? (
          <>
            <View style={styles.tileTopRow}>
              {icon ? (
                <View style={[styles.iconBadge, selected ? styles.iconBadgeSelected : null]}>
                  {icon}
                </View>
              ) : null}
              <View
                style={[
                  styles.checkIndicator,
                  isMultiple ? styles.checkSquare : styles.checkCircle,
                  selected ? styles.checkIndicatorSelected : null,
                ]}>
                {selected ? <Check size={12} color={Colors.white} strokeWidth={2.8} /> : null}
              </View>
            </View>

            <View style={styles.tileTextBlock}>
              <Text style={[styles.tileTitle, selected ? styles.titleSelected : null]}>{title}</Text>
              {description ? <Text style={styles.description}>{description}</Text> : null}
            </View>
          </>
        ) : (
          <View style={styles.rowInner}>
            <View style={styles.rowLeft}>
              {icon ? (
                <View
                  style={[
                    isCompact ? styles.iconBadgeCompact : styles.iconBadgeSmall,
                    selected ? styles.iconBadgeSelected : null,
                  ]}>
                  {icon}
                </View>
              ) : null}

              <View style={styles.rowTextBlock}>
                <Text
                  style={[
                    isCompact ? styles.compactTitle : styles.rowTitle,
                    selected ? styles.titleSelected : null,
                  ]}>
                  {title}
                </Text>
                {description ? <Text style={styles.description}>{description}</Text> : null}
              </View>
            </View>

            <View
              style={[
                styles.checkIndicator,
                isMultiple ? styles.checkSquare : styles.checkCircle,
                selected ? styles.checkIndicatorSelected : null,
              ]}>
              {selected ? <Check size={12} color={Colors.white} strokeWidth={2.8} /> : null}
            </View>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.card - 2,
    borderWidth: 1.5,
  },
  cardUnselected: {
    backgroundColor: Colors.white,
    borderColor: Colors.borderSubtle,
  },
  cardSelected: {
    backgroundColor: Colors.paleSage,
    borderColor: Colors.forestGreen,
  },
  cardPressed: {
    opacity: 0.88,
  },
  tileCard: {
    padding: Spacing.base,
    gap: Spacing.md,
    minHeight: 118,
    justifyContent: 'space-between',
  },
  rowCard: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md + 1,
  },
  compactCard: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
  },
  tileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tileTextBlock: {
    gap: 3,
  },
  tileTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 15.5,
    lineHeight: 21,
    letterSpacing: -0.2,
    color: Colors.textPrimary,
  },
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
    minWidth: 0,
  },
  rowTextBlock: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  rowTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.textPrimary,
  },
  compactTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  titleSelected: {
    color: Colors.deepGreen,
  },
  description: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeSmall: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeCompact: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: Colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeSelected: {
    backgroundColor: Colors.forestGreen,
  },
  checkIndicator: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: Colors.borderHover,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    borderRadius: Radii.pill,
  },
  checkSquare: {
    borderRadius: 7,
  },
  checkIndicatorSelected: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
