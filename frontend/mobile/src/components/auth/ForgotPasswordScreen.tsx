import { useRouter } from 'expo-router';
import { Info, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormInput } from '@/components/ui/FormInput';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { submitForgotPasswordRequest } from '@/services/authService';
import { Colors, FontFamilies, Radii, Shadows, Spacing, Typography } from '@/theme/tokens';
import { validateEmail } from '@/utils/validation';

const HERO_IMAGE = require('@/assets/images/forgot-meditation-hero.jpg');

interface SubmissionResultState {
  email: string;
  message: string;
}

export function ForgotPasswordScreen() {
  const router = useRouter();
  const { isDesktop } = useResponsiveLayout();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [confirmationState, setConfirmationState] = useState<SubmissionResultState | null>(null);

  const navigateToLogin = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (submissionError) setSubmissionError(null);
    if (hasAttemptedSubmit || emailError) {
      setEmailError(validateEmail(value));
    }
  };

  const handleSubmit = async () => {
    setHasAttemptedSubmit(true);
    setSubmissionError(null);

    const error = validateEmail(email);
    setEmailError(error);

    if (error) {
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const result = await submitForgotPasswordRequest({ email: normalizedEmail });

      if (result.status === 'error') {
        setSubmissionError(result.message);
      } else {
        setConfirmationState({
          email: normalizedEmail,
          message: result.message,
        });
      }
    } catch {
      setSubmissionError('Unable to reach the authentication service right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReturnToForm = () => {
    setConfirmationState(null);
    setSubmissionError(null);
    setEmailError(undefined);
    setHasAttemptedSubmit(false);
  };

  return (
    <AuthLayout
      imageSource={HERO_IMAGE}
      imageAccessibilityLabel="Peaceful indoor meditation with a singing bowl and soft natural lighting"
      heroTitle="Pause, reset, and return gently to your practice."
      heroDescription="Calm account recovery for your wellness routine."
      mobileHeroRatio={0.33}
      mobileHeroMinHeight={225}
      mobileHeroMaxHeight={295}
      onMobileBackPress={navigateToLogin}>
      <View style={styles.formStack}>
        {confirmationState ? (
          <View style={styles.confirmationCard}>
            <View style={styles.confirmationIconBadge}>
              <Info size={22} color={Colors.forestGreen} strokeWidth={2} />
            </View>

            <View style={styles.confirmationTextBlock}>
              <Text style={[Typography.h2, styles.heading]}>Recovery service pending</Text>
              <Text style={styles.subtitle}>{confirmationState.message}</Text>
              <Text style={styles.checkedEmailText}>
                Entered email:{' '}
                <Text style={styles.checkedEmailValue}>{confirmationState.email}</Text>
              </Text>
            </View>

            <View style={styles.confirmationActions}>
              <PrimaryButton label="Back to Login" onPress={navigateToLogin} />

              <Pressable
                onPress={handleReturnToForm}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Use a different email address"
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed ? styles.secondaryButtonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.secondaryButtonText}>Use a different email</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <>
            <View style={styles.headerBlock}>
              <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
                Forgot your password?
              </Text>
              <Text style={styles.subtitle}>
                Don&apos;t worry. Enter the email address associated with your account and we&apos;ll
                help you get back on track.
              </Text>
            </View>

            <FormInput
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChangeText={handleEmailChange}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
              leftIcon={<Mail size={18} color={Colors.textMuted} strokeWidth={1.8} />}
            />

            {submissionError ? <StatusBanner variant="error" message={submissionError} /> : null}

            <PrimaryButton
              label="Send Reset Link"
              onPress={handleSubmit}
              loading={isSubmitting}
              accessibilityHint="Validates your email address and checks password recovery availability"
            />

            <View style={styles.dividerLine} />

            <View style={styles.returnRow}>
              <Text style={styles.returnPrompt}>Remembered your password?</Text>
              <Pressable
                onPress={navigateToLogin}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Back to Login"
                style={({ pressed }) => [
                  pressed ? styles.linkPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.returnLink}>Back to Login</Text>
              </Pressable>
            </View>
          </>
        )}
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
  confirmationCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
    ...Shadows.subtle,
  },
  confirmationIconBadge: {
    width: 46,
    height: 46,
    borderRadius: Radii.input,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmationTextBlock: {
    gap: Spacing.sm,
  },
  checkedEmailText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  checkedEmailValue: {
    fontFamily: FontFamilies.bodyMedium,
    color: Colors.textPrimary,
  },
  confirmationActions: {
    gap: Spacing.md,
  },
  secondaryButton: {
    minHeight: 50,
    borderRadius: Radii.button,
    borderWidth: 1.25,
    borderColor: Colors.borderSubtle,
    backgroundColor: Colors.warmIvory,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  secondaryButtonPressed: {
    backgroundColor: Colors.paleSage,
  },
  secondaryButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  dividerLine: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: Spacing.xs,
  },
  returnRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  returnPrompt: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  returnLink: {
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
