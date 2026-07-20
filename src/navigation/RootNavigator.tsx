import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { DarkTheme, NavigationContainer, Theme } from '@react-navigation/native';
import { setOnUnauthorized } from '@/api/client';
import { colors } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { restoreSession, sessionEnded } from '@/features/auth/authSlice';
import { selectBootstrapped, selectIsAuthenticated } from '@/features/auth/selectors';
import { AppStack } from './AppStack';
import { AuthStack } from './AuthStack';

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.primary,
    notification: colors.danger,
  },
};

export function RootNavigator() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const bootstrapped = useAppSelector(selectBootstrapped);

  useEffect(() => {
    setOnUnauthorized(() => dispatch(sessionEnded()));
    dispatch(restoreSession());
    return () => setOnUnauthorized(null);
  }, [dispatch]);

  if (!bootstrapped) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      {isAuthenticated ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
});
