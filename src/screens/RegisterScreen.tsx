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
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();

  const {register} = useAuth();

  const isFormComplete =
    fullName.trim() !== '' && email.trim() !== '' && password.trim() !== '';

  const handleRegister = async () => {
    try {
      await register(fullName, email, password);
    } catch (error: any) {
      Alert.alert(error.message);
    }
  };

  const handleBackToLogin = () => {
    navigation.goBack();
  };

  const handleLoginLink = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#f9f9f9" barStyle="dark-content" />

      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackToLogin} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Register</Text>
        </View>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* Full Name Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#8c5c5c"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#8c5c5c"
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
            placeholderTextColor="#8c5c5c"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Register Button */}
        <TouchableOpacity
          style={[
            styles.registerButton,
            isFormComplete && styles.registerButtonActive,
            !isFormComplete && styles.registerButtonDisabled,
          ]}
          onPress={handleRegister}
          disabled={!isFormComplete}
        >
          <Text
            style={[
              styles.registerButtonText,
              isFormComplete && styles.registerButtonTextActive,
            ]}
          >
            Register
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity onPress={handleLoginLink}>
          <Text style={styles.loginLinkText}>
            Already have an account? Log in
          </Text>
        </TouchableOpacity>
        <View style={styles.bottomSpacing} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    fontSize: 24,
    color: '#1a0f0f',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingRight: 48,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a0f0f',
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
    backgroundColor: '#f2e8eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#8c5c5c',
    height: 56,
  },
  registerButton: {
    backgroundColor: '#e8b8ba',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    marginVertical: 12,
  },
  registerButtonActive: {
    backgroundColor: '#EB2933',
  },
  registerButtonDisabled: {
    backgroundColor: '#e8b8ba',
    opacity: 0.6,
  },
  registerButtonText: {
    color: '#1a0f0f',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  registerButtonTextActive: {
    color: '#FFFFFF',
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  loginLinkText: {
    color: '#8c5c5c',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
    backgroundColor: '#f9f9f9',
  },
});
