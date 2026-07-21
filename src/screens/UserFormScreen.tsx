import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuroraBackground } from '@/components/AuroraBackground';
import { GradientHeader } from '@/components/GradientHeader';
import { TextField } from '@/components/TextField';
import { Button } from '@/components/Button';
import { colors, gradients, radii, spacing, typography } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createUserRequest, resetMutation, updateUserRequest } from '@/features/users/usersSlice';
import { selectUsersMutation } from '@/features/users/selectors';
import { selectIsAdmin } from '@/features/auth/selectors';
import { Role } from '@/types';
import {
  CredentialErrors,
  CredentialValues,
  toCreateInput,
  UserFormErrors,
  UserFormValues,
  validateCredentials,
  validateUserForm,
} from '@/utils/validation';
import { AppScreenProps } from '@/navigation/types';

const ROLES: Role[] = ['user', 'admin'];

export function UserFormScreen({ route, navigation }: AppScreenProps<'UserForm'>) {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const editing = route.params?.user;
  const mutation = useAppSelector(selectUsersMutation);
  const isAdmin = useAppSelector(selectIsAdmin);

  const [values, setValues] = useState<UserFormValues>({
    fullName: editing?.fullName ?? '',
    accountNumber: editing?.accountNumber ?? '',
    emailAddress: editing?.emailAddress ?? '',
    registrationNumber: editing?.registrationNumber ?? '',
    role: editing?.role ?? 'user',
  });
  const [errors, setErrors] = useState<UserFormErrors>({});
  const [credentials, setCredentials] = useState<CredentialValues>({ userName: '', password: '' });
  const [credErrors, setCredErrors] = useState<CredentialErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(resetMutation());
  }, [dispatch]);

  useEffect(() => {
    if (!submitting) return;
    if (mutation.status === 'succeeded') {
      setSubmitting(false);
      navigation.goBack();
    } else if (mutation.status === 'failed') {
      setSubmitting(false);
    }
  }, [mutation.status, submitting, navigation]);

  const setField = (key: keyof UserFormValues) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const setCredField = (key: keyof CredentialValues) => (value: string) => {
    setCredentials((prev) => ({ ...prev, [key]: value }));
    if (credErrors[key]) setCredErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = () => {
    const validation = validateUserForm(values);
    const credValidation = editing ? {} : validateCredentials(credentials);
    if (Object.keys(validation).length > 0 || Object.keys(credValidation).length > 0) {
      setErrors(validation);
      setCredErrors(credValidation);
      return;
    }
    setSubmitting(true);
    const input = toCreateInput(values);
    if (editing) {
      dispatch(updateUserRequest({ userId: editing.userId, input }));
    } else {
      dispatch(createUserRequest({ user: input, credentials }));
    }
  };

  const submitLabel = useMemo(() => (editing ? 'Save changes' : 'Create user'), [editing]);

  return (
    <View style={styles.root}>
      <AuroraBackground />
      <GradientHeader compact onBack={() => navigation.goBack()} title={editing ? 'Edit user' : 'Add user'} />

      <KeyboardAvoidingView style={styles.flex} behavior="padding">

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <TextField
              label="Full name"
              value={values.fullName}
              onChangeText={setField('fullName')}
              placeholder="Jane Cooper"
              leftIcon="user"
              autoCapitalize="words"
              error={errors.fullName}
              autoFocus={!editing}
            />
            <TextField
              label="Email address"
              value={values.emailAddress}
              onChangeText={setField('emailAddress')}
              placeholder="jane@example.com"
              leftIcon="mail"
              keyboardType="email-address"
              error={errors.emailAddress}
            />
            <TextField
              label="Account number"
              value={values.accountNumber}
              onChangeText={setField('accountNumber')}
              placeholder="ACC-0001"
              leftIcon="hash"
              autoCapitalize="characters"
              error={errors.accountNumber}
            />
            <TextField
              label="Registration number"
              value={values.registrationNumber}
              onChangeText={setField('registrationNumber')}
              placeholder="REG-0001"
              leftIcon="file-text"
              autoCapitalize="characters"
              error={errors.registrationNumber}
            />

            {isAdmin ? (
              <>
            <Text style={styles.roleLabel}>Role</Text>
            <View style={styles.roleRow}>
              {ROLES.map((role) => {
                const active = values.role === role;
                return (
                  <Pressable
                    key={role}
                    onPress={() => setValues((prev) => ({ ...prev, role }))}
                    style={[styles.roleOption, active && styles.roleOptionActive]}
                  >
                    {active ? (
                      <LinearGradient
                        colors={gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[StyleSheet.absoluteFill, styles.roleGradient]}
                      />
                    ) : null}
                    <Text style={[styles.roleText, active && styles.roleTextActive]}>{role}</Text>
                  </Pressable>
                );
              })}
            </View>
              </>
            ) : null}

            {!editing ? (
              <>
                <View style={styles.sectionDivider} />
                <Text style={styles.sectionTitle}>Login credentials</Text>
                <Text style={styles.sectionHint}>The new user signs in with these.</Text>
                <TextField
                  label="Username"
                  value={credentials.userName}
                  onChangeText={setCredField('userName')}
                  placeholder="jane"
                  leftIcon="at-sign"
                  error={credErrors.userName}
                />
                <TextField
                  label="Password"
                  value={credentials.password}
                  onChangeText={setCredField('password')}
                  placeholder="At least 6 characters"
                  leftIcon="lock"
                  secureTextEntry
                  error={credErrors.password}
                />
              </>
            ) : null}

            {mutation.status === 'failed' && mutation.error ? (
              <Text style={styles.error}>{mutation.error}</Text>
            ) : null}
          </View>
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          <Button label={submitLabel} onPress={onSubmit} loading={submitting} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xxl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    paddingBottom: spacing.sm,
  },
  roleLabel: { ...typography.label, color: colors.textSecondary, marginBottom: spacing.sm },
  sectionDivider: { height: 1, backgroundColor: colors.border, marginTop: spacing.sm, marginBottom: spacing.lg },
  sectionTitle: { ...typography.heading, color: colors.textPrimary },
  sectionHint: { ...typography.caption, color: colors.textSecondary, marginTop: 2, marginBottom: spacing.lg },
  roleRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  roleOption: {
    flex: 1,
    height: 50,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceInput,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  roleOptionActive: { borderColor: colors.transparent },
  roleGradient: { borderRadius: radii.md },
  roleText: { ...typography.bodyMedium, color: colors.textSecondary },
  roleTextActive: { color: colors.onPrimary },
  error: { ...typography.label, color: colors.danger, marginTop: spacing.sm, textAlign: 'center' },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.md },
});
