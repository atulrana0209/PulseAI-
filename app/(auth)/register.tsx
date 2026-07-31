import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Controller } from 'react-hook-form';
import { useAuthViewModel } from '../../src/features/auth/presentation/useAuthViewModel';
import { useThemeStore } from '../../src/core/theme/useThemeStore';
import { Input } from '../../src/components/Input';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';

export default function RegisterScreen() {
  const router = useRouter();
  const { isDark } = useThemeStore();
  const { registerForm, handleRegister, isLoading, errorMessage } = useAuthViewModel();

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      className={`px-6 py-12 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}
    >
      <View className="mb-8">
        <Text className="text-4xl font-extrabold text-sky-500 mb-2">PulseAI</Text>
        <Text className={`text-lg font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Join the Performance Telemetry Platform
        </Text>
      </View>

      <Card isDark={isDark} className="p-6 mb-6">
        <Text className={`text-2xl font-bold mb-6 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          Create Account
        </Text>

        {errorMessage ? (
          <View className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30">
            <Text className="text-sm text-rose-400 font-medium">{errorMessage}</Text>
          </View>
        ) : null}

        <Controller
          control={registerForm.control}
          name="fullName"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Full Name"
              placeholder="Alex Vance"
              value={value}
              onChangeText={onChange}
              error={error?.message}
              isDark={isDark}
            />
          )}
        />

        <Controller
          control={registerForm.control}
          name="email"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Email Address"
              placeholder="alex@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
              error={error?.message}
              isDark={isDark}
            />
          )}
        />

        <Controller
          control={registerForm.control}
          name="password"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Password"
              placeholder="••••••••"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              error={error?.message}
              isDark={isDark}
            />
          )}
        />

        <Controller
          control={registerForm.control}
          name="confirmPassword"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="Confirm Password"
              placeholder="••••••••"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              error={error?.message}
              isDark={isDark}
            />
          )}
        />

        <Button
          title="Create Account"
          onPress={handleRegister}
          isLoading={isLoading}
          isDark={isDark}
          style={{ marginTop: 8 }}
        />
      </Card>

      <View className="flex-row justify-center items-center">
        <Text className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Already registered?{' '}
        </Text>
        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
          <Text className="text-sm font-bold text-sky-400">Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
