import { View, Text, Button, StyleSheet, ActivityIndicator, Pressable, TextInput, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/auth.slice';
import { setToken } from "../../../shared/hooks/storage";
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = async () => {
     if (!isFormValid) {
      setError('Email dan password wajib diisi');
      return;
    }
    try {
      const fakeToken = 'dummy-token-123';
      await setToken(fakeToken);
      dispatch(loginSuccess(fakeToken));
    } catch (error) {
      setError('Login gagal, silakan coba lagi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Login to your account</Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TextInput
            style={[
              styles.input,
              error && !email ? styles.inputError : null,
            ]}
            placeholder="Email"
            autoCapitalize='none'
            keyboardType='email-address'
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError('');
            }}
          />

          <View
            style={[
              styles.passwordWrapper,
              error && !password ? styles.inputError : null,
            ]}
          >
            <TextInput
              style={styles.passwordInput}
              placeholder="Password"
              value={password}
              secureTextEntry={!showPassword}
              onChangeText={text => {
                setPassword(text);
                setError('');
              }}
            />
            <Pressable onPress={() => setShowPassword(prev => !prev)}>
              <Ionicons
                name={showPassword ? 'eye-off' : 'eye'}
                size={22}
                color="#666"
              />
            </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              !isFormValid && styles.buttonDisabled,
              pressed && isFormValid && { opacity: 0.8 },
            ]}
            onPress={handleLogin}
            disabled={!isFormValid || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  button: {
    backgroundColor: '#2e7d32',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    color: '#d32f2f',
    marginBottom: 12,
    fontSize: 13,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
    marginBottom: 16,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 0,
    marginBottom: 0,
    backgroundColor: 'transparent',
  },
  inputError: {
    borderColor: '#d32f2f',
  },
  buttonDisabled: {
    backgroundColor: '#9e9e9e',
  },
});
