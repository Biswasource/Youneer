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
  Modal,
  FlatList,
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

// Dial codes
const COUNTRY_CODES = [
  { name: 'Jordan', dialCode: '+962', flag: '🇯🇴', code: 'JO' },
  { name: 'UAE', dialCode: '+971', flag: '🇦🇪', code: 'AE' },
  { name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦', code: 'SA' },
  { name: 'Qatar', dialCode: '+974', flag: '🇶🇦', code: 'QA' },
  { name: 'Kuwait', dialCode: '+965', flag: '🇰🇼', code: 'KW' },
  { name: 'Egypt', dialCode: '+20', flag: '🇪🇬', code: 'EG' },
  { name: 'USA', dialCode: '+1', flag: '🇺🇸', code: 'US' },
  { name: 'India', dialCode: '+91', flag: '🇮🇳', code: 'IN' },
  { name: 'UK', dialCode: '+44', flag: '🇬🇧', code: 'GB' },
];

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

export default function AccountDetailsScreen({
  accountData = {},
  onBack,
  onContinue,
  onLogin,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  // Tab: 'email' | 'phone'
  const [authMethod, setAuthMethod] = useState('phone');

  // Form fields
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState(COUNTRY_CODES[0]); // Jordan +962

  // Country code modal
  const [modalVisible, setModalVisible] = useState(false);

  // Summary labels from previous step
  const isTeacher = accountData.profileType === 'teacher';
  const schoolSummary = accountData.schoolName
    ? `${isTeacher ? (accountData.teacherRole || 'Teacher') + ' - ' : accountData.class ? accountData.class + ' Class, ' : ''}${accountData.schoolName}`
    : 'Select Class and School';
  const boardSummary = isTeacher
    ? (accountData.teacherLocation || accountData.country || 'Amman, Jordan')
    : (accountData.country
        ? `${accountData.country}${accountData.board ? ' - ' + accountData.board.replace(' Board', '') : ''}`
        : 'Select Country and Board');

  const isFormValid =
    fullName.trim().length > 0 &&
    (authMethod === 'phone' ? mobileNumber.trim().length >= 7 : email.includes('@'));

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

            {/* Profile Summary Card Row */}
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

            {/* Tab Switcher: Email ID vs Phone number */}
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={[
                  styles.tabButton,
                  authMethod === 'email' && styles.tabButtonActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setAuthMethod('email')}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    authMethod === 'email' && styles.tabButtonTextActive,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                >
                  Email ID
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.tabButton,
                  authMethod === 'phone' && styles.tabButtonActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setAuthMethod('phone')}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    authMethod === 'phone' && styles.tabButtonTextActive,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                >
                  Phone number
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.tabDividerLine} />

            {/* Form Fields */}
            <View style={styles.formContainer}>
              {/* Full Name Input */}
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Full Name</Text>
                <View style={styles.nameInputContainer}>
                  <TextInput
                    style={styles.nameInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="enter your name"
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="words"
                  />
                </View>
              </View>

              {/* Conditional Auth Field: Phone vs Email */}
              {authMethod === 'phone' ? (
                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>
                    Mobile Number <Text style={styles.requiredAsterisk}>*</Text>
                  </Text>

                  <View style={styles.phoneInputContainer}>
                    {/* Country Code Picker */}
                    <TouchableOpacity
                      style={styles.countryCodeButton}
                      activeOpacity={0.7}
                      onPress={() => setModalVisible(true)}
                    >
                      {selectedCountryCode.code === 'JO' ? (
                        <JordanFlag width={22} height={14} />
                      ) : (
                        <Text style={{ fontSize: 16 }}>{selectedCountryCode.flag}</Text>
                      )}
                      <Text style={styles.countryCodeText}>
                        {selectedCountryCode.dialCode}
                      </Text>
                      <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M6 9l6 6 6-6"
                          stroke="#1E293B"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>

                    <View style={styles.phoneDivider} />

                    {/* Phone Number TextInput */}
                    <TextInput
                      style={styles.phoneInput}
                      value={mobileNumber}
                      onChangeText={setMobileNumber}
                      placeholder="000 000 0000"
                      placeholderTextColor="#9ca3af"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
              ) : (
                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>
                    Email Address <Text style={styles.requiredAsterisk}>*</Text>
                  </Text>
                  <View style={styles.nameInputContainer}>
                    <TextInput
                      style={styles.nameInput}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="enter your email"
                      placeholderTextColor="#9ca3af"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                </View>
              )}

              {/* Already have an account? Login */}
              <View style={styles.loginRow}>
                <Text style={styles.loginQuestionText}>Already have an account? </Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    if (onLogin) {
                      onLogin();
                    } else {
                      alert('Navigate to Login Screen');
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
              if (onContinue) {
                onContinue({
                  ...accountData,
                  fullName,
                  authMethod,
                  mobileNumber:
                    authMethod === 'phone'
                      ? `${selectedCountryCode.dialCode} ${mobileNumber}`
                      : null,
                  email: authMethod === 'email' ? email : null,
                });
              } else {
                alert(
                  `Registration Submitted!\n` +
                    `Name: ${fullName}\n` +
                    `Contact: ${
                      authMethod === 'phone'
                        ? `${selectedCountryCode.dialCode} ${mobileNumber}`
                        : email
                    }`
                );
              }
            }}
          />
        </View>
      </SafeAreaView>

      {/* Country Code Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Country Code</Text>
            <FlatList
              data={COUNTRY_CODES}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => {
                const isSelected = selectedCountryCode.code === item.code;
                return (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => {
                      setSelectedCountryCode(item);
                      setModalVisible(false);
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Text style={{ fontSize: 20 }}>{item.flag}</Text>
                      <Text style={styles.modalItemCountryName}>{item.name}</Text>
                    </View>
                    <Text
                      style={[
                        styles.modalItemDialCode,
                        isSelected && styles.modalItemDialCodeSelected,
                      ]}
                    >
                      {item.dialCode}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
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
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  summaryCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f3f5',
    borderRadius: 12,
    padding: 3,
    marginBottom: 12,
  },
  tabButton: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#d1d5db',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9ca3af',
  },
  tabButtonTextActive: {
    color: '#18181b',
    fontWeight: '600',
  },
  tabDividerLine: {
    height: 1,
    backgroundColor: '#f1f3f5',
    marginBottom: 18,
  },
  formContainer: {
    gap: 16,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#52525b',
  },
  requiredAsterisk: {
    color: '#ef4444',
  },
  nameInputContainer: {
    backgroundColor: '#f3f4f6',
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    minHeight: 46,
    paddingHorizontal: 14,
    paddingVertical: 2,
    justifyContent: 'center',
  },
  nameInput: {
    fontSize: 14.5,
    color: '#1e293b',
    includeFontPadding: false,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#52525b',
    borderRadius: 10,
    minHeight: 46,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  countryCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 8,
    flexShrink: 0,
  },
  countryCodeText: {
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
    color: '#18181b',
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
    textAlign: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalItemCountryName: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
  },
  modalItemDialCode: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  modalItemDialCodeSelected: {
    color: '#10b981',
    fontWeight: '700',
  },
});

