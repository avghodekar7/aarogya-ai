import type {
  AuthActionResult,
  ForgotPasswordFormValues,
  LoginFormValues,
  SignupFormValues,
} from '@/types/auth';

/**
 * Auth API boundary for Aarogya AI.
 *
 * Backend authentication and email endpoints (FastAPI) are not yet connected.
 * These functions intentionally avoid simulating logged-in sessions,
 * sending fake emails, storing credentials, or generating mock tokens.
 */
export async function submitLoginRequest(values: LoginFormValues): Promise<AuthActionResult> {
  const normalizedEmail = values.email.trim().toLowerCase();

  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    status: 'unintegrated',
    message: `Validation passed for ${normalizedEmail}. Backend authentication is not connected yet and will be integrated with FastAPI.`,
  };
}

export async function submitSignupRequest(
  values: Pick<SignupFormValues, 'fullName' | 'email'>
): Promise<AuthActionResult> {
  const normalizedEmail = values.email.trim().toLowerCase();

  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    status: 'unintegrated',
    message: `Registration details validated for ${normalizedEmail}. Account creation will be available once backend authentication is integrated with FastAPI.`,
  };
}

export async function submitForgotPasswordRequest(
  _values: ForgotPasswordFormValues
): Promise<AuthActionResult> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    status: 'unintegrated',
    message:
      'Password recovery will be available once backend authentication and email services are integrated.',
  };
}
