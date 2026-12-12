import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  type TextStyle,
  View,
} from 'react-native';

import { Colors, FontFamilies, Radii, Spacing, Typography } from '@/theme/tokens';

interface FormInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  inputRef?: React.Ref<React.ComponentRef<typeof TextInput>>;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightAccessory?: React.ReactNode;
  onRightAccessoryPress?: () => void;
  rightAccessoryLabel?: string;
}

export function FormInput({
  label,
  inputRef,
  error,
  helperText,
  leftIcon,
  rightAccessory,
  onRightAccessoryPress,
  rightAccessoryLabel,
  onFocus,
  onBlur,
  ...inputProps
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const hasError = Boolean(error);
  const borderColor = hasError
    ? Colors.error
    : isFocused
      ? Colors.borderFocus
      : Colors.borderSubtle;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputContainer,
          { borderColor },
          isFocused && !hasError ? styles.inputFocused : null,
          hasError ? styles.inputError : null,
        ]}>
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}

        <TextInput
          ref={inputRef}
          {...inputProps}
          placeholderTextColor={Colors.textMuted}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            Platform.OS === 'web' ? webInputReset : null,
          ]}
          accessibilityLabel={label}
        />

        {rightAccessory ? (
          onRightAccessoryPress ? (
            <Pressable
              onPress={onRightAccessoryPress}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={rightAccessoryLabel}
              style={({ pressed }) => [
                styles.rightButton,
                pressed ? styles.rightButtonPressed : null,
              ]}>
              {rightAccessory}
            </Pressable>
          ) : (
            <View style={styles.rightButton}>{rightAccessory}</View>
          )
        ) : null}
      </View>

      {hasError ? (
        <Text style={styles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.xs + 2,
  },
  label: {
    ...Typography.label,
    color: Colors.textPrimary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1.25,
    borderRadius: Radii.input,
    minHeight: 52,
    paddingHorizontal: Spacing.md + 2,
  },
  inputFocused: {
    borderWidth: 1.5,
    backgroundColor: Colors.white,
  },
  inputError: {
    backgroundColor: Colors.surfaceInput,
  },
  leftIcon: {
    marginRight: Spacing.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    ...Typography.input,
    flex: 1,
    minWidth: 0,
    color: Colors.textPrimary,
    paddingVertical: Spacing.md,
  },
  rightButton: {
    marginLeft: Spacing.sm,
    padding: Spacing.xs,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightButtonPressed: {
    opacity: 0.65,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
    marginTop: 1,
  },
  helperText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textSecondary,
    marginTop: 1,
  },
});
