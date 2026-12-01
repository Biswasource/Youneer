import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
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
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import BackButton from '../components/BackButton';
import ProgressBar from '../components/ProgressBar';
import ContinueButton from '../components/ContinueButton';

const EDUCATION_TYPES = [
  'Full-time',
  'Part-time',
  'Open',
  'Diploma',
  'Internship',
];

const BOARD_OPTIONS = [
  'IGCSE',
  'American Board',
  'French Bac',
  'CBSE',
  'IB',
];

const COUNTRY_OPTIONS = [
  'Jordan',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Kuwait',
  'Egypt',
  'United States',
  'India',
  'United Kingdom',
];

export default function EducationScreen({
  userProfile = {},
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // Form State
  const [dob, setDob] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [country, setCountry] = useState(userProfile.country || 'Jordan');
  const [selectedEducationType, setSelectedEducationType] = useState('Full-time');
  const [schoolName, setSchoolName] = useState(userProfile.schoolName || '');
  const [boardName, setBoardName] = useState(userProfile.board || '');
  const [subject, setSubject] = useState('');
  const [academicScore, setAcademicScore] = useState('');

  // Dropdown Picker Modals
  const [modalType, setModalType] = useState(null); // 'board' | 'country' | 'dob'
  const [tempDay, setTempDay] = useState('15');
  const [tempMonth, setTempMonth] = useState('Aug');
  const [tempYear, setTempYear] = useState('2008');

  const handleSelectOption = (value) => {
    if (modalType === 'board') {
      setBoardName(value);
    } else if (modalType === 'country') {
      setCountry(value);
    }
    setModalType(null);
  };

  const handleConfirmDob = () => {
    setDob(`${tempDay} ${tempMonth} ${tempYear}`);
    setModalType(null);
  };

  const handleContinue = () => {
    if (onContinue) {
      onContinue({
        dob,
        pinCode,
        country,
        selectedEducationType,
        schoolName,
        boardName,
        subject,
        academicScore,
      });
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric Sky Gradient at Top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Header: Back Button & 3-Step Progress Bar */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Indicator (Step 1 Active) */}
          <ProgressBar step={1} style={styles.progressContainer} />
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
            {/* Screen Main Title */}
            <Text style={styles.screenTitle}>Completing Profile</Text>

            {/* Section 1: Education */}
            <Text style={styles.sectionHeader}>Education</Text>

            {/* Field: Date of Birth */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Date of Birth</Text>
              <TouchableOpacity
                style={styles.inputBox}
                activeOpacity={0.75}
                onPress={() => setModalType('dob')}
              >
                <Text
                  style={[
                    styles.inputText,
                    !dob && styles.placeholderText,
                  ]}
                >
                  {dob || 'click to add your dob'}
                </Text>
                {/* Calendar Icon */}
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Rect
                    x="3"
                    y="4"
                    width="18"
                    height="18"
                    rx="3"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                  />
                  <Path
                    d="M16 2v4M8 2v4M3 10h18"
                    stroke="#1e293b"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <Circle cx="8" cy="14" r="1" fill="#1e293b" />
                  <Circle cx="12" cy="14" r="1" fill="#1e293b" />
                  <Circle cx="16" cy="14" r="1" fill="#1e293b" />
                  <Circle cx="8" cy="18" r="1" fill="#1e293b" />
                  <Circle cx="12" cy="18" r="1" fill="#1e293b" />
                </Svg>
              </TouchableOpacity>
            </View>

            {/* Row: Pin Code & Country */}
            <View style={styles.rowTwoCols}>
              {/* Pin Code */}
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Pin Code</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    style={styles.textInput}
                    value={pinCode}
                    onChangeText={setPinCode}
                    placeholder=""
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              {/* Country */}
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Country</Text>
                <TouchableOpacity
                  style={styles.inputBox}
                  activeOpacity={0.75}
                  onPress={() => setModalType('country')}
                >
                  <Text style={styles.inputText} numberOfLines={1}>
                    {country || 'Country'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Section 2: Education Details */}
            <Text style={styles.sectionHeader}>Education Details</Text>

            {/* Field: Education Types */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Education Types <Text style={styles.asterisk}>*</Text>
              </Text>

              {/* Tag / Chip Filter Pills */}
              <View style={styles.chipsContainer}>
                {EDUCATION_TYPES.map((type) => {
                  const isSelected = selectedEducationType === type;
                  return (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.chipPill,
                        isSelected && styles.chipPillSelected,
                      ]}
                      activeOpacity={0.75}
                      onPress={() => setSelectedEducationType(type)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {type}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Field: School Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>School Name</Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={[styles.textInput, styles.italicInput]}
                  value={schoolName}
                  onChangeText={setSchoolName}
                  placeholder="add school name"
                  placeholderTextColor="#9ca3af"
                />
                {/* Search Magnifying Glass Icon */}
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <Circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <Path
                    d="M16.5 16.5L21 21"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </Svg>
              </View>
            </View>

            {/* Field: Board Name (Dropdown) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Board Name</Text>
              <TouchableOpacity
                style={styles.inputBox}
                activeOpacity={0.75}
                onPress={() => setModalType('board')}
              >
                <Text
                  style={[
                    styles.inputText,
                    !boardName && styles.placeholderText,
                  ]}
                  numberOfLines={1}
                >
                  {boardName || 'add board name'}
                </Text>
                {/* Chevron Down Icon */}
                <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M6 9l6 6 6-6"
                    stroke="#1e293b"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </TouchableOpacity>
            </View>

            {/* Field: Board Name / Subject */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Board Name</Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={[styles.textInput, styles.italicInput]}
                  value={subject}
                  onChangeText={setSubject}
                  placeholder="add subject"
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            {/* Field: Academic Score */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Academic Score</Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={[styles.textInput, styles.italicInput]}
                  value={academicScore}
                  onChangeText={setAcademicScore}
                  placeholder=""
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            <View style={{ height: 20 }} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Fixed Continue Button (always at the bottom of the screen) */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Continue"
            hasArrow={true}
            onPress={handleContinue}
          />
        </View>

        {/* Board / Country Dropdown Selection Modal */}
        <Modal
          visible={modalType === 'board' || modalType === 'country'}
          transparent
          animationType="slide"
          onRequestClose={() => setModalType(null)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setModalType(null)}
          >
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  Select {modalType === 'board' ? 'Board' : 'Country'}
                </Text>
                <TouchableOpacity onPress={() => setModalType(null)}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="#18181b"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </Svg>
                </TouchableOpacity>
              </View>

              <FlatList
                data={modalType === 'board' ? BOARD_OPTIONS : COUNTRY_OPTIONS}
                keyExtractor={(item) => item}
                renderItem={({ item }) => {
                  const isSelected =
                    modalType === 'board'
                      ? boardName === item
                      : country === item;
                  return (
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => handleSelectOption(item)}
                    >
                      <Text
                        style={[
                          styles.modalItemText,
                          isSelected && styles.modalItemTextSelected,
                        ]}
                      >
                        {item}
                      </Text>
                      {isSelected && (
                        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M20 6L9 17l-5-5"
                            stroke="#10b981"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Date of Birth Picker Modal */}
        <Modal
          visible={modalType === 'dob'}
          transparent
          animationType="fade"
          onRequestClose={() => setModalType(null)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setModalType(null)}
          >
            <View style={styles.dobModalContent}>
              <Text style={styles.modalTitle}>Select Date of Birth</Text>

              <View style={styles.dobPickerRow}>
                {/* Day */}
                <View style={styles.dobColumn}>
                  <Text style={styles.dobColLabel}>Day</Text>
                  <FlatList
                    style={styles.dobColList}
                    data={Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'))}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.dobItem,
                          tempDay === item && styles.dobItemSelected,
                        ]}
                        onPress={() => setTempDay(item)}
                      >
                        <Text
                          style={[
                            styles.dobItemText,
                            tempDay === item && styles.dobItemTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>

                {/* Month */}
                <View style={styles.dobColumn}>
                  <Text style={styles.dobColLabel}>Month</Text>
                  <FlatList
                    style={styles.dobColList}
                    data={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.dobItem,
                          tempMonth === item && styles.dobItemSelected,
                        ]}
                        onPress={() => setTempMonth(item)}
                      >
                        <Text
                          style={[
                            styles.dobItemText,
                            tempMonth === item && styles.dobItemTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>

                {/* Year */}
                <View style={styles.dobColumn}>
                  <Text style={styles.dobColLabel}>Year</Text>
                  <FlatList
                    style={styles.dobColList}
                    data={Array.from({ length: 28 }, (_, i) => String(2015 - i))}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.dobItem,
                          tempYear === item && styles.dobItemSelected,
                        ]}
                        onPress={() => setTempYear(item)}
                      >
                        <Text
                          style={[
                            styles.dobItemText,
                            tempYear === item && styles.dobItemTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.confirmDobButton}
                activeOpacity={0.8}
                onPress={handleConfirmDob}
              >
                <Text style={styles.confirmDobButtonText}>Confirm Date of Birth</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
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
    height: '45%',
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
    paddingTop: 6,
    paddingBottom: 16,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#18181b',
    letterSpacing: -0.3,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#18181b',
    marginTop: 6,
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  asterisk: {
    color: '#ef4444',
  },
  inputBox: {
    minHeight: 48,
    height: 'auto',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#18181b',
    includeFontPadding: false,
  },
  italicInput: {
    fontStyle: 'italic',
  },
  inputText: {
    flex: 1,
    marginRight: 8,
    fontSize: 14,
    color: '#18181b',
    includeFontPadding: false,
  },
  placeholderText: {
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  rowTwoCols: {
    flexDirection: 'row',
    gap: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  chipPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    backgroundColor: '#f4f4f5',
  },
  chipPillSelected: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#6b7280',
  },
  chipTextSelected: {
    color: '#047857',
    fontWeight: '700',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 14 : 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#18181b',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  modalItemText: {
    fontSize: 15,
    color: '#334155',
  },
  modalItemTextSelected: {
    color: '#10b981',
    fontWeight: '700',
  },
  dobModalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    alignItems: 'center',
  },
  dobPickerRow: {
    flexDirection: 'row',
    width: '100%',
    height: 180,
    gap: 12,
    marginVertical: 16,
  },
  dobColumn: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    paddingVertical: 6,
  },
  dobColLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
    marginBottom: 6,
  },
  dobColList: {
    width: '100%',
  },
  dobItem: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  dobItemSelected: {
    backgroundColor: '#ecfdf5',
    borderRadius: 6,
  },
  dobItemText: {
    fontSize: 14,
    color: '#475569',
  },
  dobItemTextSelected: {
    color: '#059669',
    fontWeight: '800',
  },
  confirmDobButton: {
    width: '100%',
    backgroundColor: '#0ec445',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmDobButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});

