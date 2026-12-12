import { useRouter } from 'expo-router';
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AuthLayout } from '@/components/auth/AuthLayout';
import { CheckboxField } from '@/components/ui/CheckboxField';
import { FormInput } from '@/components/ui/FormInput';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { submitSignupRequest } from '@/services/authService';
import { Colors, FontFamilies, Spacing, Typography } from '@/theme/tokens';
import type { SignupValidationErrors } from '@/types/auth';
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateSignupForm,
  validateSignupPassword,
  validateTermsAcceptance,
} from '@/utils/validation';

const HERO_IMAGE = require('@/assets/images/signup-outdoor-yoga.jpg');

interface NoticeState {
  variant: 'info' | 'error';
  message: string;
}

export function SignupScreen() {
  const router = useRouter();
  const { isDesktop } = useResponsiveLayout();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<SignupValidationErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const emailInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const confirmPasswordInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const navigateToLogin = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: validateFullName(value) }));
    }
  };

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
    if (hasAttemptedSubmit || errors.password || errors.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        password: validateSignupPassword(value),
        confirmPassword:
          confirmPassword || hasAttemptedSubmit
            ? validateConfirmPassword(value, confirmPassword)
            : prev.confirmPassword,
      }));
    }
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(password, value),
      }));
    }
  };

  const handleToggleTerms = () => {
    const nextValue = !acceptedTerms;
    setAcceptedTerms(nextValue);
    if (notice) setNotice(null);
    if (hasAttemptedSubmit || errors.acceptedTerms) {
      setErrors((prev) => ({
        ...prev,
        acceptedTerms: validateTermsAcceptance(nextValue),
      }));
    }
  };

  const handleLegalNotice = (documentName: string) => {
    setNotice({
      variant: 'info',
      message: `${documentName} will be published prior to production release.`,
    });
  };

  const handleSignupSubmit = async () => {
    setHasAttemptedSubmit(true);
    setNotice(null);

    const validationErrors = validateSignupForm({
      fullName,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });
    setErrors(validationErrors);

    if (
      validationErrors.fullName ||
      validationErrors.email ||
      validationErrors.password ||
      validationErrors.confirmPassword ||
      validationErrors.acceptedTerms
    ) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitSignupRequest({ fullName, email });
      setNotice({
        variant: result.status === 'error' ? 'error' : 'info',
        message: result.message,
      });
    } catch {
      setNotice({
        variant: 'error',
        message: 'Unable to reach the registration service right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      imageSource={HERO_IMAGE}
      imageAccessibilityLabel="Practitioners performing outdoor yoga in sunlit forest greenery"
      heroTitle="Start with steady breath, build lasting alignment."
      heroDescription="Yoga posture guidance and holistic daily habits."
      mobileHeroRatio={0.31}
      mobileHeroMinHeight={215}
      mobileHeroMaxHeight={275}
      onMobileBackPress={navigateToLogin}>
      <View style={styles.formStack}>
        <View style={styles.headerBlock}>
          <Text style={[isDesktop ? Typography.display : Typography.h1, styles.heading]}>
            Begin your wellness journey
          </Text>
          <Text style={styles.subtitle}>Create your account for guided practice and wellness.</Text>
        </View>

        <View style={styles.fieldsBlock}>
          <FormInput
            label="Full name"
            placeholder="Your full name"
            value={fullName}
            onChangeText={handleFullNameChange}
            error={errors.fullName}
            autoCapitalize="words"
            autoCorrect={false}
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
            onSubmitEditing={() => emailInputRef.current?.focus()}
            leftIcon={<User size={18} color={Colors.textMuted} strokeWidth={1.8} />}
          />

          <FormInput
            inputRef={emailInputRef}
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

          <FormInput
            inputRef={passwordInputRef}
            label="Password"
            placeholder="Create a password"
            value={password}
            onChangeText={handlePasswordChange}
            error={errors.password}
            helperText="Minimum 8 characters with at least one letter and one number."
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
            onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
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

          <FormInput
            inputRef={confirmPasswordInputRef}
            label="Confirm password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            error={errors.confirmPassword}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={handleSignupSubmit}
            leftIcon={<Lock size={18} color={Colors.textMuted} strokeWidth={1.8} />}
            rightAccessory={
              showConfirmPassword ? (
                <EyeOff size={18} color={Colors.textSecondary} strokeWidth={1.8} />
              ) : (
                <Eye size={18} color={Colors.textSecondary} strokeWidth={1.8} />
              )
            }
            onRightAccessoryPress={() => setShowConfirmPassword((prev) => !prev)}
            rightAccessoryLabel={
              showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
            }
          />

          <View style={styles.termsBlock}>
            <CheckboxField
              checked={acceptedTerms}
              onToggle={handleToggleTerms}
              error={errors.acceptedTerms}
              onTermsPress={() => handleLegalNotice('Terms & Conditions')}
              onPrivacyPress={() => handleLegalNotice('Privacy Policy')}
            />
          </View>
        </View>

        {notice ? <StatusBanner variant={notice.variant} message={notice.message} /> : null}

        <PrimaryButton
          label="Create account"
          onPress={handleSignupSubmit}
          loading={isSubmitting}
          accessibilityHint="Validates registration details and checks account creation availability"
        />

        <View style={styles.dividerLine} />

        <View style={styles.loginRow}>
          <Text style={styles.loginPrompt}>Already have an account?</Text>
          <Pressable
            onPress={navigateToLogin}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Log in to existing account"
            style={({ pressed }) => [
              pressed ? styles.linkPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.loginLink}>Login</Text>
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
  termsBlock: {
    paddingTop: Spacing.xs,
  },
  dividerLine: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginVertical: Spacing.xs,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  loginPrompt: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  loginLink: {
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
