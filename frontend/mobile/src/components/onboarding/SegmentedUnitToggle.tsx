import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

export interface UnitOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedUnitToggleProps<T extends string> {
  options: readonly UnitOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
  accessibilityLabel: string;
}

export function SegmentedUnitToggle<T extends string>({
  options,
  selectedValue,
  onSelect,
  accessibilityLabel,
}: SegmentedUnitToggleProps<T>) {
  return (
    <View
      style={styles.track}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}>
      {options.map((option) => {
        const isActive = option.value === selectedValue;
        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isActive }}
            style={({ pressed }) => [
              styles.option,
              isActive ? [styles.optionActive, Shadows.subtle] : null,
              pressed && !isActive ? styles.optionPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={[styles.optionLabel, isActive ? styles.optionLabelActive : null]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: Colors.paleSage,
    borderRadius: Radii.sm,
    padding: 3,
    gap: 2,
  },
  option: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: Colors.white,
  },
  optionPressed: {
    opacity: 0.75,
  },
  optionLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  optionLabelActive: {
    fontFamily: FontFamilies.bodyBold,
    color: Colors.forestGreen,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
