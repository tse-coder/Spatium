import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Text } from '../nativewindui/Text';
import { Button } from '../nativewindui/Button';
import { Icon } from '../nativewindui/Icon';

type SignupSectionProps = {
  colors: {
    grey: string;
    primary: string;
  };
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
  onSwitchToLogin: () => void;
};

export default function SignupSection({
  colors,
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
    <View className="mt-10 rounded-[28px] border border-orange-100 bg-orange-50/40 px-5 py-6 shadow-md shadow-orange-100/40 dark:border-orange-900/20 dark:bg-orange-950/10">
      <View className="gap-5">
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
              backgroundColor: '#fffaf5',
              borderWidth: 1,
              borderColor: '#fde68a',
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
              backgroundColor: '#fffaf5',
              borderWidth: 1,
              borderColor: '#fde68a',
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
              backgroundColor: '#fffaf5',
              borderWidth: 1,
              borderColor: '#fde68a',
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
                rememberMe ? 'border-orange-400 bg-orange-400' : 'border-orange-200 bg-orange-50'
              }`}>
              {rememberMe ? <Icon name="checkmark" size={12} color="white" /> : null}
            </View>

            <Text color="tertiary" variant="subhead">
              Remember me
            </Text>
          </Pressable>

          <Text variant="subhead" className="text-orange-400">
            Forgot password?
          </Text>
        </View>

        {/* BUTTON */}
        <Button
          size="lg"
          variant="primary"
          className="mt-2 w-full rounded-2xl bg-orange-400 shadow-md shadow-orange-200"
          disabled={isSubmitting}
          onPress={onSubmit}>
          <Text className="font-semibold text-white">Sign up</Text>
        </Button>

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
