import { type Href, useRouter } from 'expo-router';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormInput } from '@/components/ui/FormInput';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { submitLoginRequest } from '@/services/authService';
import { Colors, FontFamilies, Spacing, Typography } from '@/theme/tokens';
import type { LoginValidationErrors } from '@/types/auth';
import { validateEmail, validateLoginForm, validateLoginPassword } from '@/utils/validation';

const HERO_IMAGE = require('@/assets/images/login-yoga-hero.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

export function LoginScreen() {
  const router = useRouter();
  const { isDesktop } = useResponsiveLayout();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginValidationErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const passwordInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.password) {
      setErrors((prev) => ({ ...prev, password: validateLoginPassword(value) }));
    }
  };

  const handleLoginSubmit = async () => {
    setHasAttemptedSubmit(true);
    setNotice(null);

    const validationErrors = validateLoginForm({ email, password });
    setErrors(validationErrors);

    if (validationErrors.email || validationErrors.password) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitLoginRequest({ email, password });
      setNotice({
        variant: result.status === 'error' ? 'error' : 'info',
        message: result.message,
      });
    } catch {
      setNotice({
        variant: 'error',
        message: 'Unable to reach the authentication service right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      imageSource={HERO_IMAGE}
      imageAccessibilityLabel="Practitioner holding a calm yoga pose in an indoor studio with natural window light"
      heroTitle="Grounded posture, calm breath, everyday balance."
      heroDescription="Intelligent yoga alignment and daily wellness."
      mobileHeroRatio={0.35}
      mobileHeroMinHeight={240}
      mobileHeroMaxHeight={320}>
      <View style={styles.formStack}>
        <View style={styles.headerBlock}>
          <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
            Welcome back
          </Text>
          <Text style={styles.subtitle}>Sign in to continue your practice.</Text>
        </View>

        <View style={styles.fieldsBlock}>
          <FormInput
            label="Email address"
            placeholder="you@example.com"
            value={email}
            onChangeText={handleEmailChange}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
            onSubmitEditing={() => passwordInputRef.current?.focus()}
            leftIcon={<Mail size={18} color={Colors.textMuted} strokeWidth={1.8} />}
          />

          <View style={styles.passwordGroup}>
            <FormInput
              inputRef={passwordInputRef}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={handlePasswordChange}
              error={errors.password}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              textContentType="password"
              returnKeyType="done"
              onSubmitEditing={handleLoginSubmit}
              leftIcon={<Lock size={18} color={Colors.textMuted} strokeWidth={1.8} />}
              rightAccessory={
                showPassword ? (
                  <EyeOff size={18} color={Colors.textSecondary} strokeWidth={1.8} />
                ) : (
                  <Eye size={18} color={Colors.textSecondary} strokeWidth={1.8} />
                )
              }
              onRightAccessoryPress={() => setShowPassword((prev) => !prev)}
              rightAccessoryLabel={showPassword ? 'Hide password' : 'Show password'}
            />

            <View style={styles.forgotRow}>
              <Pressable
                onPress={() => router.push('/forgot-password' as Href)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Forgot password"
                style={({ pressed }) => [
                  styles.inlineLinkButton,
                  pressed ? styles.linkPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

        <PrimaryButton
          label="Sign in"
          onPress={handleLoginSubmit}
          loading={isSubmitting}
          accessibilityHint="Validates your credentials and checks sign-in availability"
        />

        <View style={styles.dividerLine} />

        <View style={styles.signUpRow}>
          <Text style={styles.signUpPrompt}>New to Aarogya AI?</Text>
          <Pressable
            onPress={() => router.push('/signup' as Href)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Create an account"
            style={({ pressed }) => [
              pressed ? styles.linkPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.signUpLink}>Create an account</Text>
          </Pressable>
        </View>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  formStack: {
    gap: Spacing.lg + 2,
  },
  headerBlock: {
    gap: Spacing.sm,
  },
  heading: {
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  fieldsBlock: {
    gap: Spacing.lg - 2,
  },
  passwordGroup: {
    gap: Spacing.sm,
  },
  forgotRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  inlineLinkButton: {
    paddingVertical: 2,
  },
  forgotText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  dividerLine: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: Spacing.xs,
  },
  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  signUpPrompt: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  signUpLink: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.forestGreen,
  },
  linkPressed: {
    opacity: 0.65,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
