import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

export default function TeacherPasswordScreen({
  accountData = {},
  onBack,
  onContinue,
  onLogin,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // Form states pre-filled or from previous steps
  const [fullName, setFullName] = useState(
    accountData.fullName || 'Meera Sharma'
  );
  const [email, setEmail] = useState(
    accountData.email || accountData.contactInfo || 'meera@example.com'
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const schoolName = accountData.schoolName || 'Amman Academy';
  const roleName = accountData.teacherRole || 'School teacher';

  const isFormValid =
    password.length > 0 &&
    password === confirmPassword;

  const handleContinue = () => {
    if (onContinue) {
      onContinue({
        ...accountData,
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });
    } else {
      alert('Password set successfully!');
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric sky gradient at the top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      {/* Faint orb watermark in the bottom-right background */}
      <Image
        source={require('../../assets/Logo.png')}
        style={styles.watermarkOrb}
        resizeMode="contain"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back Button & 3-Step Progress (All 3 segments active/complete) */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />
          <ProgressBar step={3} style={styles.progressContainer} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Main Title */}
            <Text style={styles.title}>Create Account</Text>

            {/* Teacher Role Summary Card */}
            <View style={styles.summaryCardRow}>
              {/* Teacher Avatar Badge */}
              <View style={styles.profileBadge}>
                <Image
                  source={require('../../assets/teacher.png')}
                  style={styles.avatarImage}
                  resizeMode="contain"
                />
                <Text style={styles.profileRoleBadgeText}>Teacher</Text>
              </View>

              {/* Summary Details */}
              <View style={styles.summaryDetails}>
                <Text style={styles.summaryLabel}>1. Teaching at:</Text>
                <Text
                  style={styles.summaryValue}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {schoolName}
                </Text>

                <View style={{ height: 10 }} />

                <Text style={styles.summaryLabel}>2. Current role:</Text>
                <Text
                  style={styles.summaryValue}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {roleName}
                </Text>
              </View>
            </View>

            {/* Form Fields */}
            <View style={styles.formContainer}>
              {/* Field 1: Full Name* with dropdown chevron */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Full Name<Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[styles.textInput, { flex: 1 }]}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="enter your full name"
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="words"
                  />
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M6 9l6 6 6-6"
                      stroke="#1e293b"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
              </View>

              {/* Field 2: Email address * */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Email address <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[styles.textInput, { flex: 1 }]}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="enter email address"
                    placeholderTextColor="#9ca3af"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Field 3: Create Password * */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Create Password <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[styles.textInput, { flex: 1 }]}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••••"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  >
                    {showPassword ? (
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Path
                          d="M1 1l22 22"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    ) : (
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Circle cx="12" cy="12" r="3" stroke="#64748b" strokeWidth={1.8} />
                      </Svg>
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Field 4: Re-write password * */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Re-write password <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[styles.textInput, { flex: 1 }]}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="••••••••"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  >
                    {showConfirmPassword ? (
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Circle cx="12" cy="12" r="3" stroke="#64748b" strokeWidth={1.8} />
                      </Svg>
                    ) : (
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Path
                          d="M1 1l22 22"
                          stroke="#64748b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Already have an account? Login */}
              <View style={styles.loginRow}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onLogin || (() => alert('Redirecting to Login'))}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.loginLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Section: Continue Button */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Continue"
            disabled={!isFormValid}
            onPress={handleContinue}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  watermarkOrb: {
    position: 'absolute',
    bottom: -30,
    right: -40,
    width: 250,
    height: 250,
    opacity: 0.05,
    transform: [{ rotate: '15deg' }],
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 8,
  },
  progressContainer: {
    flex: 1,
    marginLeft: 16,
    marginRight: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 20,
  },
  summaryCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileBadge: {
    width: 82,
    height: 98,
    borderRadius: 14,
    borderWidth: 1.8,
    borderColor: '#10b981',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  avatarImage: {
    width: 58,
    height: 58,
    marginBottom: 3,
  },
  profileRoleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10b981',
  },
  summaryDetails: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  summaryLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#64748b',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.1,
  },
  formContainer: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#334155',
    marginBottom: 8,
  },
  requiredAsterisk: {
    color: '#ef4444',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  textInput: {
    fontSize: 14.5,
    color: '#1e293b',
    includeFontPadding: false,
    paddingVertical: 8,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  loginText: {
    fontSize: 14,
    color: '#64748b',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#059669',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 10 : 18,
    backgroundColor: '#ffffff',
  },
});

