import {
  hasErrors,
  isEmail,
  toCreateInput,
  validateCredentials,
  validateUserForm,
} from './validation';

describe('validation', () => {
  it('accepts valid emails and rejects invalid ones', () => {
    expect(isEmail('jane@example.com')).toBe(true);
    expect(isEmail('bad-email')).toBe(false);
    expect(isEmail('a@b')).toBe(false);
  });

  it('flags every missing required field', () => {
    const errors = validateUserForm({
      fullName: '',
      accountNumber: '',
      emailAddress: '',
      registrationNumber: '',
      role: 'user',
    });
    expect(errors.fullName).toBeDefined();
    expect(errors.accountNumber).toBeDefined();
    expect(errors.emailAddress).toBeDefined();
    expect(errors.registrationNumber).toBeDefined();
    expect(hasErrors(errors)).toBe(true);
  });

  it('passes a fully valid form and trims values', () => {
    const values = {
      fullName: '  Jane Cooper ',
      accountNumber: ' ACC-1 ',
      emailAddress: ' jane@example.com ',
      registrationNumber: ' REG-1 ',
      role: 'admin' as const,
    };
    expect(hasErrors(validateUserForm(values))).toBe(false);
    expect(toCreateInput(values)).toEqual({
      fullName: 'Jane Cooper',
      accountNumber: 'ACC-1',
      emailAddress: 'jane@example.com',
      registrationNumber: 'REG-1',
      role: 'admin',
    });
  });

  it('requires a username and a password of at least 6 chars', () => {
    expect(validateCredentials({ userName: '', password: '' })).toEqual({
      userName: 'Username is required',
      password: 'Password is required',
    });
    expect(validateCredentials({ userName: 'jane', password: '123' }).password).toBe(
      'At least 6 characters',
    );
    expect(validateCredentials({ userName: 'jane', password: 'secret123' })).toEqual({});
  });
});
