import React, { useState, useEffect, useRef } from 'react';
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
import Svg, { Path } from 'react-native-svg';
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

export default function OtpScreen({
  phoneNumber = '+91 784 813 0003',
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const [otp, setOtp] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [agreedTerms, setAgreedTerms] = useState(false);

  const inputRef = useRef(null);

  // Auto-focus native mobile keyboard on mount
  useEffect(() => {
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 250);
    return () => clearTimeout(focusTimer);
  }, []);

  // Countdown timer for OTP
  useEffect(() => {
    if (timerSeconds <= 0) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerSeconds]);

  const handleResendOtp = () => {
    setTimerSeconds(30);
    setOtp('');
    inputRef.current?.focus();
    alert(`A new 6-digit OTP has been sent to ${phoneNumber}`);
  };

  const isFormValid = otp.length === 6 && agreedTerms;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric sky gradient at the top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      {/* Hidden TextInput that triggers the mobile's native number-pad keyboard */}
      <TextInput
        ref={inputRef}
        value={otp}
        onChangeText={(text) => {
          const numeric = text.replace(/[^0-9]/g, '').slice(0, 6);
          setOtp(numeric);
        }}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        maxLength={6}
        autoFocus
        style={styles.hiddenInput}
        caretHidden
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back Button & 3-Step Progress */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Bar: Step 1 Complete, Step 2 Active */}
          <ProgressBar step={2} style={styles.progressContainer} />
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

            {/* Form Content */}
            <View style={styles.contentSection}>
              {/* Phone Number with Quotes */}
              <Text style={styles.phoneDisplay}>“{phoneNumber}”</Text>

              {/* Instruction */}
              <Text style={styles.instructionText}>Enter your 6 - digit code</Text>

              {/* 6 OTP Code Boxes (Tapping brings up mobile keyboard) */}
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current?.focus()}
                style={styles.otpBoxesRow}
              >
                {[0, 1, 2, 3, 4, 5].map((index) => {
                  const digit = otp[index] || '';
                  const isCurrentActive = otp.length === index;

                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        digit !== '' && styles.otpBoxFilled,
                        isCurrentActive && styles.otpBoxActive,
                      ]}
                    >
                      <Text
                        style={styles.otpDigit}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.8}
                      >
                        {digit}
                      </Text>
                    </View>
                  );
                })}
              </TouchableOpacity>

              {/* Expiry Timer */}
              <Text style={styles.expiryTimerText}>
                {timerSeconds > 0
                  ? `Code Expires in ${timerSeconds}s`
                  : 'Code Expired'}
              </Text>

              {/* Didn't receive an OTP? Resend OTP */}
              <View style={styles.resendContainer}>
                <Text style={styles.resendQuestion}>Didn’t receive an OTP?</Text>
                <TouchableOpacity
                  onPress={handleResendOtp}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.resendLink}>Resend OTP</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Continue Button & Terms (always at the bottom of the screen) */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          {/* Terms and Privacy Checkbox */}
          <TouchableOpacity
            style={styles.termsRow}
            activeOpacity={0.8}
            onPress={() => setAgreedTerms(!agreedTerms)}
          >
            <View
              style={[
                styles.checkbox,
                agreedTerms && styles.checkboxActive,
              ]}
            >
              {agreedTerms && (
                <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#ffffff"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              )}
            </View>

            <Text style={styles.termsText}>
              By creating An account, you agree to the{' '}
              <Text style={styles.termsLink}>Term of Services</Text> and{' '}
              <Text style={styles.termsLink}>Privacy Policy.</Text>
            </Text>
          </TouchableOpacity>

          <ContinueButton
            title="Continue"
            disabled={!isFormValid}
            onPress={() => {
              if (onContinue) {
                onContinue({ otp, agreedTerms });
              } else {
                alert('OTP Verified Successfully! Account Created.');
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
  hiddenInput: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: 1,
    height: 1,
    opacity: 0,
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
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  contentSection: {
    alignItems: 'center',
    width: '100%',
  },
  phoneDisplay: {
    fontSize: 18,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 16,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: 14,
    color: '#71717a',
    marginBottom: 16,
    textAlign: 'center',
  },
  otpBoxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
  },
  otpBox: {
    flex: 1,
    maxWidth: 48,
    minWidth: 32,
    aspectRatio: 0.9,
    minHeight: 46,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  otpBoxFilled: {
    borderColor: '#71717a',
  },
  otpBoxActive: {
    borderColor: '#10b981',
    borderWidth: 2,
  },
  otpDigit: {
    fontSize: 20,
    fontWeight: '600',
    color: '#18181b',
    includeFontPadding: false,
    textAlign: 'center',
  },
  expiryTimerText: {
    fontSize: 12.5,
    color: '#71717a',
    marginBottom: 18,
    textAlign: 'center',
  },
  resendContainer: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 24,
  },
  resendQuestion: {
    fontSize: 13.5,
    color: '#71717a',
  },
  resendLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#076d49',
    textDecorationLine: 'underline',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    paddingHorizontal: 4,
    gap: 10,
    width: '100%',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  checkboxActive: {
    backgroundColor: '#059669',
  },
  termsText: {
    fontSize: 12,
    lineHeight: 17,
    color: '#64748b',
    flex: 1,
  },
  termsLink: {
    color: '#059669',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 10 : 18,
    backgroundColor: '#ffffff',
  },
});
