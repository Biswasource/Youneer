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
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

export default function TeacherContactScreen({
  accountData = {},
  onBack,
  onContinue,
  onLogin,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const schoolName = accountData.schoolName || 'Amman Academy';
  const roleName = accountData.teacherRole || 'School teacher';

  const isFormValid =
    contactInfo.trim().length > 0 &&
    (contactInfo.includes('@') || contactInfo.replace(/\D/g, '').length >= 7);

  const handleContinue = () => {
    if (onContinue) {
      const isEmail = contactInfo.includes('@');
      onContinue({
        ...accountData,
        fullName: fullName.trim(),
        contactInfo: contactInfo.trim(),
        email: isEmail ? contactInfo.trim() : null,
        mobileNumber: !isEmail ? contactInfo.trim() : null,
      });
    } else {
      alert(`Teacher Contact Saved: ${contactInfo}`);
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

            {/* Teacher Profile Summary Card Row */}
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

            {/* Instruction Subtext */}
            <Text style={styles.instructionText}>
              Choose either email or phone to receive a code.
            </Text>

            {/* Form Fields */}
            <View style={styles.formContainer}>
              {/* Field 1: Full Name */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Full Name</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.textInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="enter your name"
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="words"
                  />
                </View>
              </View>

              {/* Field 2: Email or phone number */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>
                  Email or phone number <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.textInput}
                    value={contactInfo}
                    onChangeText={setContactInfo}
                    placeholder="enter email or phone number"
                    placeholderTextColor="#9ca3af"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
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
  instructionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
    marginBottom: 18,
    lineHeight: 20,
  },
  formContainer: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 18,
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
    backgroundColor: '#f8fafc',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 2,
    justifyContent: 'center',
  },
  textInput: {
    fontSize: 14.5,
    color: '#1e293b',
    includeFontPadding: false,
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

