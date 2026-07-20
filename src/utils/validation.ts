import { CreateUserInput, Role } from '@/types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isBlank(value: string | undefined | null): boolean {
  return !value || value.trim().length === 0;
}

export type UserFormValues = {
  fullName: string;
  accountNumber: string;
  emailAddress: string;
  registrationNumber: string;
  role: Role;
};

export type UserFormErrors = Partial<Record<keyof UserFormValues, string>>;

export function validateUserForm(values: UserFormValues): UserFormErrors {
  const errors: UserFormErrors = {};
  if (isBlank(values.fullName)) errors.fullName = 'Full name is required';
  if (isBlank(values.accountNumber)) errors.accountNumber = 'Account number is required';
  if (isBlank(values.emailAddress)) errors.emailAddress = 'Email is required';
  else if (!isEmail(values.emailAddress)) errors.emailAddress = 'Enter a valid email';
  if (isBlank(values.registrationNumber)) errors.registrationNumber = 'Registration number is required';
  if (values.role !== 'admin' && values.role !== 'user') errors.role = 'Choose a role';
  return errors;
}

export function hasErrors(errors: UserFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export type CredentialValues = { userName: string; password: string };
export type CredentialErrors = Partial<Record<keyof CredentialValues, string>>;

export function validateCredentials(values: CredentialValues): CredentialErrors {
  const errors: CredentialErrors = {};
  if (isBlank(values.userName)) errors.userName = 'Username is required';
  if (isBlank(values.password)) errors.password = 'Password is required';
  else if (values.password.length < 6) errors.password = 'At least 6 characters';
  return errors;
}

export function toCreateInput(values: UserFormValues): CreateUserInput {
  return {
    fullName: values.fullName.trim(),
    accountNumber: values.accountNumber.trim(),
    emailAddress: values.emailAddress.trim(),
    registrationNumber: values.registrationNumber.trim(),
    role: values.role,
  };
}
