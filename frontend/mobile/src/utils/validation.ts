import type {
  LoginFormValues,
  LoginValidationErrors,
  SignupFormValues,
  SignupValidationErrors,
} from '@/types/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(rawEmail: string): string | undefined {
  const email = rawEmail.trim();
  if (!email) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address.';
  }
  return undefined;
}

export function validateLoginPassword(password: string): string | undefined {
  if (!password) {
    return 'Please enter your password.';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters.';
  }
  return undefined;
}

export function validateLoginForm(values: LoginFormValues): LoginValidationErrors {
  const errors: LoginValidationErrors = {};
  const emailError = validateEmail(values.email);
  const passwordError = validateLoginPassword(values.password);

  if (emailError) {
    errors.email = emailError;
  }
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

export function validateFullName(rawName: string): string | undefined {
  const name = rawName.trim();
  if (!name) {
    return 'Please enter your full name.';
  }
  if (name.length < 2) {
    return 'Full name must be at least 2 characters.';
  }
  if (name.length > 80) {
    return 'Full name must be 80 characters or fewer.';
  }
  return undefined;
}

export function validateSignupPassword(password: string): string | undefined {
  if (!password) {
    return 'Please create a password.';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters.';
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Include at least one letter and one number.';
  }
  return undefined;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | undefined {
  if (!confirmPassword) {
    return 'Please confirm your password.';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  return undefined;
}

export function validateTermsAcceptance(acceptedTerms: boolean): string | undefined {
  if (!acceptedTerms) {
    return 'Please accept the Terms and Conditions to continue.';
  }
  return undefined;
}

export function validateSignupForm(values: SignupFormValues): SignupValidationErrors {
  const errors: SignupValidationErrors = {};

  const fullNameError = validateFullName(values.fullName);
  const emailError = validateEmail(values.email);
  const passwordError = validateSignupPassword(values.password);
  const confirmPasswordError = validateConfirmPassword(values.password, values.confirmPassword);
  const termsError = validateTermsAcceptance(values.acceptedTerms);

  if (fullNameError) {
    errors.fullName = fullNameError;
  }
  if (emailError) {
    errors.email = emailError;
  }
  if (passwordError) {
    errors.password = passwordError;
  }
  if (confirmPasswordError) {
    errors.confirmPassword = confirmPasswordError;
  }
  if (termsError) {
    errors.acceptedTerms = termsError;
  }

  return errors;
}
