import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLogin } from '../hooks/useLogin';

const DEMO_ACCOUNTS = [
  { email: 'user@example.com', label: 'Success' },
  { email: 'mfa@example.com', label: 'MFA required' },
  { email: 'reset@example.com', label: 'Password reset' },
  { email: 'verify@example.com', label: 'Email verification' },
  { email: 'locked@example.com', label: 'Account locked' },
] as const;

const STATUS_LABELS: Record<string, string> = {
  success: 'Authenticated → Home flow',
  requires_mfa: 'MFA challenge flow',
  requires_password_reset: 'Force password reset flow',
  pending_email_verification: 'Email verification flow',
  account_locked: 'Account locked flow',
  invalid_credentials: 'Invalid credentials error',
};

export function LoginScreen() {
  const { flowState, lastResponse, login, reset } = useLogin();
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password');

  const isLoading = flowState.phase === 'loading';

  const handleSubmit = () => {
    login({ email, password });
  };

  const fillDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password');
    reset();
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center p-6"
          keyboardShouldPersistTaps="handled"
        >
          <View className="mb-8">
            <Text className="mb-2 text-[32px] font-bold text-slate-900">Test MA</Text>
            <Text className="text-base text-slate-500">Sign in to your account</Text>
          </View>

          <View className="gap-2 rounded-2xl bg-white p-5 shadow-sm">
            <Text className="mt-2 text-sm font-semibold text-slate-700">Email</Text>
            <TextInput
              className="rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 py-3 text-base text-slate-900"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              placeholder="you@example.com"
              placeholderTextColor="#94a3b8"
              editable={!isLoading}
            />

            <Text className="mt-2 text-sm font-semibold text-slate-700">Password</Text>
            <TextInput
              className="rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 py-3 text-base text-slate-900"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor="#94a3b8"
              editable={!isLoading}
            />

            <Pressable
              className={`mt-4 items-center rounded-[10px] bg-blue-600 py-3.5 active:opacity-90 ${
                isLoading ? 'opacity-70' : ''
              }`}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-white">Sign in</Text>
              )}
            </Pressable>
          </View>

          <View className="mt-7 gap-2">
            <Text className="mb-1 text-[13px] font-semibold text-slate-500">
              Demo accounts (password: password)
            </Text>
            {DEMO_ACCOUNTS.map((account) => (
              <Pressable
                key={account.email}
                className="rounded-[10px] border border-slate-200 bg-white p-3 active:opacity-80"
                onPress={() => fillDemoAccount(account.email)}
              >
                <Text className="text-sm font-semibold text-slate-900">{account.label}</Text>
                <Text className="mt-0.5 text-xs text-slate-500">{account.email}</Text>
              </Pressable>
            ))}
          </View>

          {flowState.phase === 'loading' && (
            <Text className="mt-4 text-center text-[13px] text-slate-500">
              Calling mock login endpoint…
            </Text>
          )}

          {lastResponse && (
            <View className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <Text className="mb-2 text-[13px] font-bold text-blue-800">
                Mock endpoint response
              </Text>
              <Text className="font-mono text-sm font-semibold text-slate-900">
                Status: {lastResponse.status}
              </Text>
              <Text className="mt-1.5 text-[13px] text-slate-700">
                Expected flow: {STATUS_LABELS[lastResponse.status]}
              </Text>
              <Text className="mt-2 text-xs italic text-slate-500">
                Flow routing is not wired yet — see TODO in useLogin.ts
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
