import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Text } from '../nativewindui/Text';
import { Button } from '../nativewindui/Button';
import { Icon } from '../nativewindui/Icon';
import GoogleIcon from './GoogleIcon';

type SignupSectionProps = {
  colors: {
    grey: string;
    primary: string;
  };
  username: string;
  setUsername: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  rememberMe: boolean;
  setRememberMe: React.Dispatch<React.SetStateAction<boolean>>;
  isSubmitting: boolean;
  onSubmit: () => void;
  onGoogleSubmit: () => void;
  onSwitchToLogin: () => void;
};

export default function SignupSection({
  colors,
  username,
  setUsername,
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  rememberMe,
  setRememberMe,
  isSubmitting,
  onSubmit,
  onGoogleSubmit,
  onSwitchToLogin,
}: SignupSectionProps) {
  const inputStyle = {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0f172a',
    minHeight: 56,
  };

  return (
    <View className="mt-10 rounded-[28px] border border-slate-200 bg-white px-5 py-6 shadow-sm">
      <View className="gap-5">
        {/* USERNAME */}
        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Username
          </Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="yourname"
            placeholderTextColor="#9ca3af"
            selectionColor={colors.primary}
            value={username}
            onChangeText={setUsername}
            style={{
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 16,
              color: '#0f172a',
              minHeight: 56,
            }}
          />
        </View>

        {/* EMAIL */}
        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Email
          </Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor="#9ca3af"
            selectionColor={colors.primary}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
            style={{
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 16,
              color: '#0f172a',
              minHeight: 56,
            }}
          />
        </View>

        {/* PASSWORD */}
        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Password
          </Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="password"
            autoCorrect={false}
            placeholder="Enter your password"
            placeholderTextColor="#9ca3af"
            selectionColor={colors.primary}
            secureTextEntry
            textContentType="password"
            value={password}
            onChangeText={setPassword}
            style={{
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 16,
              color: '#0f172a',
              minHeight: 56,
            }}
          />
        </View>

        {/* CONFIRM PASSWORD */}
        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Confirm Password
          </Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="password"
            autoCorrect={false}
            placeholder="Confirm your password"
            placeholderTextColor="#9ca3af"
            selectionColor={colors.primary}
            secureTextEntry
            textContentType="password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={{
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderColor: '#e5e7eb',
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 16,
              color: '#0f172a',
              minHeight: 56,
            }}
          />
        </View>

        {/* REMEMBER ME */}
        <View className="flex-row items-center justify-between pt-1">
          <Pressable
            className="flex-row items-center gap-3"
            onPress={() => setRememberMe((current) => !current)}>
            <View
              className={`h-5 w-5 items-center justify-center rounded-md border ${
                rememberMe ? 'border-slate-900 bg-slate-900' : 'border-slate-300 bg-white'
              }`}>
              {rememberMe ? <Icon name="checkmark" size={12} color="white" /> : null}
            </View>

            <Text color="tertiary" variant="subhead">
              Remember me
            </Text>
          </Pressable>

          <Text variant="subhead" className="text-slate-600">
            Forgot password?
          </Text>
        </View>

        {/* BUTTON */}
        <Button
          size="lg"
          variant="primary"
          className="mt-2 w-full rounded-2xl bg-slate-900 shadow-md shadow-black/10"
          disabled={isSubmitting}
          onPress={onSubmit}>
          <Text className="font-semibold text-white">Sign up</Text>
        </Button>

        <View className="flex-row items-center gap-3 py-1">
          <View className="h-px flex-1 bg-slate-200" />
          <Text variant="caption1" color="tertiary" className="uppercase tracking-[0.35em]">
            or
          </Text>
          <View className="h-px flex-1 bg-slate-200" />
        </View>

        <View className="items-center">
          <Pressable
            onPress={onGoogleSubmit}
            disabled={isSubmitting}
            className="h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm"
            accessibilityLabel="Continue with Google">
            <GoogleIcon size={20} />
          </Pressable>
        </View>

        {/* FOOTER */}
        <View className="flex-row items-center justify-center gap-1 pt-2">
          <Text color="tertiary" variant="subhead">
            Already have an account?
          </Text>

          <Pressable onPress={onSwitchToLogin}>
            <Text variant="subhead" className="font-medium text-orange-400">
              Log in
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
