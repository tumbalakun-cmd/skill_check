import { StatusBar } from 'expo-status-bar';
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
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../database/firebaseConfig';
import { getFirebaseAuthErrorMessage } from '../database/firebaseAuthErrors';

const PLACEHOLDER_COLOR = '#706E68';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {
    if (isLoading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setMessage('Enter your email and password to continue.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      await signInWithEmailAndPassword(auth, trimmedEmail, password);
      router.replace('/home');
    } catch (error) {
      setMessage(getFirebaseAuthErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-background"
    >

      <ScrollView
        contentContainerClassName="flex-grow w-full max-w-lg self-center px-7 pt-6 pb-7"
        contentContainerStyle={{
          flexGrow: 1,
          width: '100%',
          maxWidth: 520,
          alignSelf: 'center',
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Intro */}
        <View className="mt-20 mb-8">
          <Text className="text-display font-bold font-sans text-ink">
            {'Good to\nsee you again.'}
          </Text>
        </View>

        {/* Login Form */}
        <View className="w-full">
          <Text className="mb-2 text-label-md font-sans text-ink">
            Email
          </Text>

          <TextInput
            accessibilityLabel="Email"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            editable={!isLoading}
            keyboardType="email-address"
            onChangeText={(value) => {
              setEmail(value);
              setMessage('');
            }}
            placeholder="Enter your email"
            placeholderTextColor={PLACEHOLDER_COLOR}
            returnKeyType="next"
            textContentType="emailAddress"
            className="mb-5 h-14 rounded-xl border border-border-subtle bg-surface-lowest px-4 text-body-md font-sans text-ink"
            value={email}
          />

          <View className="w-full">
            <Text className="mb-2 text-label-md font-sans text-ink">
              Password
            </Text>

            <TextInput
              accessibilityLabel="Password"
              autoCapitalize="none"
              autoComplete="password"
              editable={!isLoading}
              secureTextEntry
              onChangeText={(value) => {
                setPassword(value);
                setMessage('');
              }}
              onSubmitEditing={handleLogin}
              placeholder="Enter your password"
              placeholderTextColor={PLACEHOLDER_COLOR}
              returnKeyType="done"
              textContentType="password"
              className="mb-5 h-14 rounded-xl border border-border-subtle bg-surface-lowest px-4 text-body-md font-sans text-ink"
              value={password}
            />
          </View>

          {/* Validation Message */}
          <Text
            accessibilityLiveRegion="polite"
            className="min-h-9 pt-2 text-body-sm font-sans text-error"
          >
            {message}
          </Text>

          {/* Login Button */}
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={handleLogin}
            className="h-14 flex-row items-center justify-center rounded-xl bg-primary active:opacity-85 disabled:opacity-60"
          >
            {isLoading ? (
              <ActivityIndicator surface-lowest />
            ) : (
              <>
                <Text className="text-label-lg font-bold font-sans text-ink-on-dark">
                  Log in
                </Text>

                <Text className="absolute right-5 text-xl font-sans text-ink-on-dark">
                  →
                </Text>
              </>
            )}
          </Pressable>

          {/* Register Button */}
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={() => router.push('/register')}
            className="mt-3 h-14 flex-row items-center justify-center rounded-xl border border-border-subtle bg-surface-lowest active:bg-surface-low"
          >
            <Text className="text-label-lg font-bold font-sans text-ink">
              Register account
            </Text>
          </Pressable>
        </View>

        {/* Footer */}
        <Text className="mt-auto pt-10 text-center text-body-sm font-sans text-slate">
          A little progress, when in mood.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}