import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuroraBackground } from '@/components/AuroraBackground';
import { TextField } from '@/components/TextField';
import { Button } from '@/components/Button';
import { Glow } from '@/components/Glow';
import { colors, gradients, radii, spacing, typography } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearAuthError, loginRequest } from '@/features/auth/authSlice';
import { selectAuthError, selectAuthStatus } from '@/features/auth/selectors';

export function LoginScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const error = useAppSelector(selectAuthError);

  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const loading = status === 'loading';

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const onSubmit = () => {
    if (!userName.trim() || !password) return;
    dispatch(loginRequest({ userName: userName.trim(), password }));
  };

  const onChange = (setter: (v: string) => void) => (v: string) => {
    if (error) dispatch(clearAuthError());
    setter(v);
  };

  return (
    <View style={styles.root}>
      <AuroraBackground />
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior="padding">

          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.brandWrap}>
              <Glow size={260} style={styles.brandGlow} />
              <LinearGradient
                colors={gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.brandMark}
              >
                <Feather name="users" size={30} color={colors.onPrimary} />
              </LinearGradient>
            </View>

            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to manage your users</Text>

            <View style={styles.card}>
              <TextField
                label="Username"
                value={userName}
                onChangeText={onChange(setUserName)}
                placeholder="admin"
                leftIcon="user"
                autoCapitalize="none"
              />
              <TextField
                label="Password"
                value={password}
                onChangeText={onChange(setPassword)}
                placeholder="Your password"
                leftIcon="lock"
                secureTextEntry
              />

              {error ? (
                <View style={styles.errorBox}>
                  <Feather name="alert-circle" size={15} color={colors.danger} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <Button
                label="Sign in"
                onPress={onSubmit}
                loading={loading}
                iconName="arrow-right"
                style={styles.submit}
              />
            </View>

            <View style={styles.demo}>
              <Feather name="info" size={13} color={colors.textMuted} />
              <Text style={styles.demoText}>Demo — admin / admin123</Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
  },
  brandWrap: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
  brandGlow: { position: 'absolute', top: -98, left: -98 },
  brandMark: {
    width: 64,
    height: 64,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  title: { ...typography.display, color: colors.textPrimary, marginTop: spacing.xl, textAlign: 'center' },
  subtitle: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs, textAlign: 'center' },
  card: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: radii.xxl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginTop: spacing.xxxl,
  },
  submit: { marginTop: spacing.sm },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.dangerSubtle,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorText: { ...typography.label, color: colors.danger, marginLeft: spacing.sm, flex: 1 },
  demo: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xxl },
  demoText: { ...typography.caption, color: colors.textMuted },
});
