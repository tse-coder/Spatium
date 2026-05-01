import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Text } from '../nativewindui/Text';
import { Button } from '../nativewindui/Button';
import { Icon } from '../nativewindui/Icon';

type LoginSectionProps = {
  colors: {
    grey: string;
    primary: string;
  };
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  rememberMe: boolean;
  setRememberMe: React.Dispatch<React.SetStateAction<boolean>>;
  isSubmitting: boolean;
  onSubmit: () => void;
  onGoogleSubmit: () => void;
  onSwitchToSignup: () => void;
};

export default function LoginSection({
  colors,
  email,
  setEmail,
  password,
  setPassword,
  rememberMe,
  setRememberMe,
  isSubmitting,
  onSubmit,
  onGoogleSubmit,
  onSwitchToSignup,
}: LoginSectionProps) {
  return (
    <View className="mt-10 rounded-[28px] border border-orange-100 bg-orange-50/60 px-5 py-6 shadow-lg shadow-orange-100/50 dark:border-orange-900/30 dark:bg-orange-950/20">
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
            placeholderTextColor={colors.grey}
            selectionColor={colors.primary}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
            style={{
              backgroundColor: '#fffaf5',
              borderWidth: 1,
              borderColor: '#f3e8ff',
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
            placeholderTextColor={colors.grey}
            selectionColor={colors.primary}
            secureTextEntry
            textContentType="password"
            value={password}
            onChangeText={setPassword}
            style={{
              backgroundColor: '#fffaf5',
              borderWidth: 1,
              borderColor: '#f3e8ff',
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
                rememberMe ? 'border-orange-500 bg-orange-500' : 'border-orange-200 bg-orange-50'
              }`}>
              {rememberMe ? <Icon name="checkmark" size={12} color="white" /> : null}
            </View>

            <Text color="tertiary" variant="subhead">
              Remember me
            </Text>
          </Pressable>

          <Text variant="subhead" className="text-orange-500">
            Forgot password?
          </Text>
        </View>

        {/* BUTTON */}
        <Button
          size="lg"
          variant="primary"
          className="mt-2 w-full rounded-2xl bg-orange-500 shadow-lg shadow-orange-200"
          disabled={isSubmitting}
          onPress={onSubmit}>
          <Text className="font-semibold text-white">Log in</Text>
        </Button>

        <View className="flex-row items-center gap-3 py-1">
          <View className="h-px flex-1 bg-orange-200" />
          <Text variant="caption1" color="tertiary" className="uppercase tracking-[0.35em]">
            or
          </Text>
          <View className="h-px flex-1 bg-orange-200" />
        </View>

        <Button
          size="lg"
          variant="secondary"
          className="w-full rounded-2xl bg-white"
          disabled={isSubmitting}
          onPress={onGoogleSubmit}>
          <View className="h-4 w-4 rounded-full border border-orange-300 bg-white" />
          <Text className="font-semibold">Continue with Google</Text>
        </Button>

        {/* FOOTER */}
        <View className="flex-row items-center justify-center gap-1 pt-2">
          <Text color="tertiary" variant="subhead">
            Don&apos;t have an account?
          </Text>

          <Pressable onPress={onSwitchToSignup}>
            <Text variant="subhead" className="font-medium text-orange-500">
              Sign up
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
