export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

export interface SignupFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface SignupValidationErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}

export interface ForgotPasswordValidationErrors {
  email?: string;
}

export interface AuthActionResult {
  status: 'unintegrated' | 'error';
  message: string;
}
