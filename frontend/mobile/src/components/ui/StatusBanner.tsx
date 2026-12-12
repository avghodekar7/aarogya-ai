import { AlertCircle, Info } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontFamilies, Radii, Spacing } from '@/theme/tokens';

interface StatusBannerProps {
  variant: 'info' | 'error';
  message: string;
}

export function StatusBanner({ variant, message }: StatusBannerProps) {
  const isError = variant === 'error';

  return (
    <View
      style={[
        styles.container,
        isError ? styles.errorContainer : styles.infoContainer,
      ]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite">
      <View style={styles.icon}>
        {isError ? (
          <AlertCircle size={18} color={Colors.error} strokeWidth={2} />
        ) : (
          <Info size={18} color={Colors.forestGreen} strokeWidth={2} />
        )}
      </View>
      <Text
        style={[
          styles.message,
          { color: isError ? Colors.error : Colors.deepGreen },
        ]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: Radii.input,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    gap: Spacing.sm + 2,
  },
  infoContainer: {
    backgroundColor: Colors.infoSurface,
    borderColor: Colors.infoBorder,
  },
  errorContainer: {
    backgroundColor: Colors.errorSurface,
    borderColor: Colors.errorBorder,
  },
  icon: {
    marginTop: 1,
  },
  message: {
    flex: 1,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
  },
});
