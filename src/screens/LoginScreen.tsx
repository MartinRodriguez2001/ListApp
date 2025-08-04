import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

interface LoginScreenProps {
  navigation?: any;
}

export default function LoginScreen({ navigation: navProp }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();
  const { login } = useAuth();

  const handleLogin = async () => {
  try {
    await login(email , password);
  } catch (error: any) {
    console.error(error)
    Alert.alert("Error al iniciar sesión", error.message || "Credenciales incorrectas")
  }
};

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  const handleForgotPassword = () => {
    console.log('Forgot password pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fcf7f7" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Shopping List App</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        
        {/* Email Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#994d52"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#994d52"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Forgot Password */}
        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Register Button */}
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Decorative Area */}
      <View style={styles.bottomDecoration} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcf7f7',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 16,
    paddingBottom: 8,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1c0d0d',
    textAlign: 'center',
    lineHeight: 23,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  inputContainer: {
    marginVertical: 12,
  },
  input: {
    backgroundColor: '#f2e8e8',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#994d52',
    height: 56,
  },
  forgotPasswordText: {
    color: '#994d52',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 4,
    marginBottom: 12,
  },
  loginButton: {
    backgroundColor: '#eb2933',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    marginVertical: 12,
  },
  loginButtonText: {
    color: '#fcf7f7',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  registerButton: {
    backgroundColor: '#f2e8e8',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    marginVertical: 12,
  },
  registerButtonText: {
    color: '#1c0d0d',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  bottomDecoration: {
    flex: 1,
    backgroundColor: '#fcf7f7',
  },
})

