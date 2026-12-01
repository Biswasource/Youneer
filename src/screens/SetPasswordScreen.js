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
import Svg, { Path, Rect, Polygon, Circle } from 'react-native-svg';
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

// Vector Jordan Flag
function JordanFlag({ width = 22, height = 14 }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 60 30"
      style={{ borderRadius: 2, overflow: 'hidden' }}
    >
      <Rect width="60" height="10" y="0" fill="#000000" />
      <Rect width="60" height="10" y="10" fill="#ffffff" />
      <Rect width="60" height="10" y="20" fill="#007a3d" />
      <Polygon points="0,0 26,15 0,30" fill="#ce1126" />
      <Circle cx="8.5" cy="15" r="2.2" fill="#ffffff" />
    </Svg>
  );
}

export default function SetPasswordScreen({
  accountData = {},
  onBack,
  onContinue,
  onLogin,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // Empty default inputs showing placeholders
  const [fullName, setFullName] = useState(accountData.fullName || '');
  const [mobileNumber, setMobileNumber] = useState(
    accountData.rawNumber || accountData.mobileNumber || ''
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Summary labels from previous steps
  const schoolSummary = accountData.schoolName
    ? `${accountData.class ? accountData.class + ' Class, ' : ''}${accountData.schoolName}`
    : 'Select Class and School';
  const boardSummary = accountData.country
    ? `${accountData.country}${accountData.board ? ' - ' + accountData.board.replace(' Board', '') : ''}`
    : 'Select Country and Board';

  const isFormValid =
    password.length > 0 &&
    password === confirmPassword;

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
        {/* Top Navigation Bar: Back Button & 3-Step Progress (Step 3 Active) */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Bar: Steps 1 & 2 Complete, Step 3 Active */}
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
            {/* Title */}
            <Text style={styles.title}>Create Account</Text>

            {/* Profile & Education Summary Row */}
            <View style={styles.summaryCardRow}>
              {/* Profile Avatar Badge */}
              <View style={styles.profileBadge}>
                <Image
                  source={
                    accountData.profileType === 'teacher'
                      ? require('../../assets/teacher.png')
                      : accountData.studentGender === 'girl' || accountData.studentAvatarIndex === 1
                        ? require('../../assets/girl.png')
                        : require('../../assets/avatar_student_hd.png')
                  }
                  style={styles.avatarImage}
                  resizeMode="contain"
                />
                <Text style={styles.profileRoleBadgeText}>
                  {accountData.profileType === 'teacher' ? 'Teacher' : 'Student'}
                </Text>
              </View>

              {/* Summary Details */}
              <View style={styles.summaryDetails}>
                <Text style={styles.summaryLabel}>1. Class and School:</Text>
                <Text
                  style={styles.summaryValue}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {schoolSummary}
                </Text>

                <View style={{ height: 10 }} />

                <Text style={styles.summaryLabel}>2. Country and Board name:</Text>
                <Text
                  style={styles.summaryValue}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {boardSummary}
                </Text>
              </View>
            </View>

            {/* Form Fields Section */}
            <View style={styles.formSection}>
              {/* Field 1: Full Name */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Full Name<Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.textInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Enter your name"
                    placeholderTextColor="#9ca3af"
                  />
                </View>
              </View>

              {/* Field 2: Mobile Number */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Mobile Number <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.splitPhoneContainer}>
                  <View style={styles.flagPrefix}>
                    <JordanFlag width={22} height={14} />
                    <Text style={styles.dialCodeText}>+962</Text>
                    <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M6 9l6 6 6-6"
                        stroke="#1E293B"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>

                  <View style={styles.phoneDivider} />

                  <TextInput
                    style={styles.phoneInput}
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                    placeholder="00000 00000"
                    placeholderTextColor="#9ca3af"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Field 3: Create Password */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Create Password <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.passwordInputContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Create a password"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    activeOpacity={0.7}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      /* Eye Open */
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          stroke="#18181b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="#18181b"
                          strokeWidth={1.8}
                        />
                      </Svg>
                    ) : (
                      /* Eye Slashed / Closed */
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"
                          stroke="#18181b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Field 4: Re-write Password */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Re-write password <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.passwordInputContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Re-write password"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry={!showConfirmPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    activeOpacity={0.7}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      /* Eye Open */
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          stroke="#18181b"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="#18181b"
                          strokeWidth={1.8}
                        />
                      </Svg>
                    ) : (
                      /* Eye Slashed / Closed */
                      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"
                          stroke="#18181b"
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
                <Text style={styles.loginQuestionText}>Already have an account? </Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    if (onLogin) {
                      onLogin();
                    } else {
                      alert('Navigating to Login');
                    }
                  }}
                >
                  <Text style={styles.loginLinkText}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Section: Continue Button (always at the bottom of the screen) */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Continue"
            disabled={!isFormValid}
            onPress={() => {
              const finalFullName =
                fullName.trim() || accountData.fullName || 'Sheikh Ayaan Ali Khan Pathaan';
              const finalMobileNumber =
                mobileNumber.trim() ||
                accountData.rawNumber ||
                accountData.mobileNumber ||
                '+91 78789 08989';

              if (onContinue) {
                onContinue({
                  fullName: finalFullName,
                  mobileNumber: finalMobileNumber,
                  password,
                });
              } else {
                alert(
                  `Congratulations, ${finalFullName}!\nYour Youneer Account has been successfully registered and secured!`
                );
              }
            }}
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
    height: '38%',
  },
  watermarkOrb: {
    position: 'absolute',
    bottom: -40,
    right: -40,
    width: 280,
    height: 280,
    opacity: 0.05,
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 10,
  },
  progressContainer: {
    marginLeft: 14,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 18,
    letterSpacing: -0.3,
  },
  summaryCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  profileBadge: {
    width: 76,
    height: 94,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    ...Platform.select({
      ios: {
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  avatarImage: {
    width: 54,
    height: 54,
    marginBottom: 4,
  },
  profileRoleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#18181b',
  },
  summaryDetails: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12.5,
    color: '#71717a',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#18181b',
  },
  formSection: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#52525b',
  },
  requiredAsterisk: {
    color: '#ef4444',
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#64748b',
    borderRadius: 10,
    minHeight: 46,
    paddingVertical: 2,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  textInput: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#18181b',
    includeFontPadding: false,
  },
  splitPhoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#64748b',
    borderRadius: 10,
    minHeight: 46,
    paddingVertical: 2,
    paddingHorizontal: 10,
  },
  flagPrefix: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 6,
    flexShrink: 0,
  },
  dialCodeText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#18181b',
    includeFontPadding: false,
  },
  phoneDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#cbd5e1',
    marginRight: 10,
  },
  phoneInput: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#18181b',
    includeFontPadding: false,
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#64748b',
    borderRadius: 10,
    minHeight: 46,
    paddingVertical: 2,
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#18181b',
    includeFontPadding: false,
  },
  eyeButton: {
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  loginQuestionText: {
    fontSize: 13.5,
    color: '#71717a',
  },
  loginLinkText: {
    fontSize: 13.5,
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

