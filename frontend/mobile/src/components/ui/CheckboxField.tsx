import { Check } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';

interface CheckboxFieldProps {
  checked: boolean;
  onToggle: () => void;
  error?: string;
  onTermsPress?: () => void;
  onPrivacyPress?: () => void;
}

export function CheckboxField({
  checked,
  onToggle,
  error,
  onTermsPress,
  onPrivacyPress,
}: CheckboxFieldProps) {
  const hasError = Boolean(error);

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Pressable
          onPress={onToggle}
          hitSlop={10}
          accessibilityRole="checkbox"
          accessibilityState={{ checked }}
          accessibilityLabel="Accept Terms and Conditions and Privacy Policy"
          style={({ pressed }) => [
            styles.box,
            checked ? styles.boxChecked : null,
            hasError && !checked ? styles.boxError : null,
            pressed ? styles.boxPressed : null,
            Platform.OS === 'web' ? (styles.webPointer as object) : null,
          ]}>
          {checked ? <Check size={14} color={Colors.white} strokeWidth={2.6} /> : null}
        </Pressable>

        <Text style={styles.label}>
          <Text onPress={onToggle}>I agree to the </Text>
          <Text
            style={styles.linkText}
            onPress={onTermsPress ?? onToggle}
            accessibilityRole="link">
            Terms &amp; Conditions
          </Text>
          <Text onPress={onToggle}> and </Text>
          <Text
            style={styles.linkText}
            onPress={onPrivacyPress ?? onToggle}
            accessibilityRole="link">
            Privacy Policy
          </Text>
          <Text onPress={onToggle}>.</Text>
        </Text>
      </View>

      {hasError ? (
        <Text style={styles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.xs + 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.borderHover,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  boxChecked: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  boxError: {
    borderColor: Colors.error,
  },
  boxPressed: {
    opacity: 0.78,
  },
  label: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  linkText: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.forestGreen,
    textDecorationLine: 'underline',
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
