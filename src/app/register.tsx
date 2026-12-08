import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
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
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../database/firebaseConfig';
import { getFirebaseAuthErrorMessage } from '../database/firebaseAuthErrors';

const PLACEHOLDER_COLOR = '#706E68';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleBackToLogin() {
    router.replace('/');
  }

  async function handleRegister() {
    if (isLoading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setMessage('Enter your email and password to continue.');
      return;
    }

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      await createUserWithEmailAndPassword(auth, trimmedEmail, password);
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
      <StatusBar style="dark" />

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
            {'Create your\nnew account.'}
          </Text>
        </View>

        {/* Input Form Container */}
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

          <View className="flex-row justify-between">
            <Text className="mb-2 text-label-md font-sans text-ink">
              Password
            </Text>
          </View>

          <View className="h-14 flex-row items-center rounded-xl border border-border-subtle bg-surface-lowest">
            <TextInput
              accessibilityLabel="Password"
              autoCapitalize="none"
              autoComplete="new-password"
              editable={!isLoading}
              secureTextEntry
              onChangeText={(value) => {
                setPassword(value);
                setMessage('');
              }}
              onSubmitEditing={handleRegister}
              placeholder="Enter your password"
              placeholderTextColor={PLACEHOLDER_COLOR}
              returnKeyType="done"
              textContentType="newPassword"
              className="h-full flex-1 px-4 text-body-md font-sans text-ink"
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
        </View>

        {/* Action Buttons */}
        <View className="w-full mt-1">
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={handleRegister}
            className="h-14 flex-row items-center justify-center rounded-xl bg-primary active:opacity-85 disabled:opacity-60"
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-label-lg font-bold font-sans text-ink-on-dark">
                Register →
              </Text>
            )}
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={handleBackToLogin}
            className="mt-3 h-14 flex-row items-center justify-center rounded-xl border border-border-subtle bg-surface-lowest active:bg-surface-low"
          >
            <Text className="text-label-lg font-bold font-sans text-ink">
              Back to Log in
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
