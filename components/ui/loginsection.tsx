import React from 'react';
import { View } from 'react-native';
import { Text } from '../nativewindui/Text';
import { Button } from '../nativewindui/Button';
import { Icon } from '../nativewindui/Icon';
import { Pressable, TextInput } from 'react-native-gesture-handler';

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
  onSwitchToSignup,
}: LoginSectionProps) {
  return (
    <View className="mt-10 rounded-[28px] border border-border bg-card px-5 py-6 shadow-sm shadow-black/10 dark:shadow-none">
      <View className="gap-5">
        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Email
          </Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            className="border-border/80 rounded-2xl border bg-background px-4 py-3.5 text-base text-foreground"
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor={colors.grey}
            selectionColor={colors.primary}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View>
          <Text variant="footnote" color="tertiary" className="mb-1.5 uppercase tracking-widest">
            Password
          </Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="password"
            autoCorrect={false}
            className="border-border/80 rounded-2xl border bg-background px-4 py-3.5 text-base text-foreground"
            placeholder="Enter your password"
            placeholderTextColor={colors.grey}
            selectionColor={colors.primary}
            secureTextEntry
            textContentType="password"
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <View className="flex-row items-center justify-between pt-1">
          <Pressable
            className="flex-row items-center gap-3"
            onPress={() => setRememberMe((current) => !current)}>
            <View
              className={`h-5 w-5 items-center justify-center rounded-md border ${rememberMe ? 'border-primary bg-primary' : 'border-border bg-background'}`}>
              {rememberMe ? <Icon name="checkmark" size={12} color="white" /> : null}
            </View>
            <Text color="tertiary" variant="subhead">
              Remember me
            </Text>
          </Pressable>

          <Text variant="subhead" className="text-primary">
            Forgot password?
          </Text>
        </View>

        <Button size="lg" className="mt-2 w-full rounded-2xl">
          <Text>Log in</Text>
        </Button>

        <View className="flex-row items-center justify-center gap-1 pt-2">
          <Text color="tertiary" variant="subhead">
            Don&apos;t have an account?
          </Text>
          <Pressable onPress={onSwitchToSignup}>
            <Text variant="subhead" className="text-primary">
              Sign up
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
