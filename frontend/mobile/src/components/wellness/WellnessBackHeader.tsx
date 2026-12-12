import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';

interface WellnessBackHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  isDesktop: boolean;
  onBackToWellness: () => void;
}

export function WellnessBackHeader({
  eyebrow,
  title,
  subtitle,
  accentColor = Colors.terracottaAccessible,
  isDesktop,
  onBackToWellness,
}: WellnessBackHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onBackToWellness}
        accessibilityRole="button"
        accessibilityLabel="Back to Wellness Home"
        style={({ pressed }) => [
          styles.backButton,
          pressed ? styles.pressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <ArrowLeft size={15} color={Colors.forestGreen} strokeWidth={2} />
        <Text style={styles.backLabel}>Back to Wellness Home</Text>
      </Pressable>

      <View style={styles.titleBlock}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: accentColor }]}>{eyebrow}</Text> : null}
        <Text style={isDesktop ? styles.titleDesktop : styles.titleMobile}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 3,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  backLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.forestGreen,
  },
  titleBlock: {
    gap: 6,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    letterSpacing: 1.2,
  },
  titleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.deepGreen,
  },
  titleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 24,
    lineHeight: 30,
    color: Colors.deepGreen,
  },
  subtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textSecondary,
    maxWidth: 680,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
